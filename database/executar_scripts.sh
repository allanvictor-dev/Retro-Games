#!/usr/bin/env bash
set -euo pipefail

# Executa automaticamente os scripts SQL de database/scripts/ em ordem numérica
# usando a connection string configurada no arquivo .env na raiz do repositório.
#
# Uso:
#   ./database/executar_scripts.sh                # Cria o banco se não existir e executa todos os scripts
#   ./database/executar_scripts.sh --recriar      # Apaga e recria o banco do zero antes de executar os scripts
#   ./database/executar_scripts.sh --a-partir 012 # Executa apenas a partir do script com prefixo >= 012

RAIZ_REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ARQUIVO_ENV="$RAIZ_REPO/.env"
PASTA_SCRIPTS="$RAIZ_REPO/database/scripts"

RECRIAR=false
A_PARTIR=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --recriar)
      RECRIAR=true
      shift
      ;;
    --a-partir)
      if [[ $# -lt 2 ]]; then
        echo "Erro: informe o prefixo numérico após --a-partir (ex.: --a-partir 012)." >&2
        exit 1
      fi
      A_PARTIR="$2"
      shift 2
      ;;
    -h|--help)
      sed -n '4,10p' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *)
      echo "Opção desconhecida: $1" >&2
      echo "Use --help para ver as opções disponíveis." >&2
      exit 1
      ;;
  esac
done

if ! command -v mysql >/dev/null 2>&1; then
  echo "Erro: cliente 'mysql' não encontrado no PATH." >&2
  exit 1
fi

if [[ ! -f "$ARQUIVO_ENV" ]]; then
  echo "Erro: arquivo .env não encontrado em $ARQUIVO_ENV." >&2
  echo "Copie .env.example para .env e preencha ConnectionStrings__Default." >&2
  exit 1
fi

CONN_STR="$(grep -E '^ConnectionStrings__Default=' "$ARQUIVO_ENV" | head -n 1 | cut -d= -f2- | tr -d '\r')"
if [[ -z "$CONN_STR" ]]; then
  echo "Erro: ConnectionStrings__Default não encontrada no .env." >&2
  exit 1
fi

extrair_campo() {
  local padrao="$1"
  echo "$CONN_STR" | tr ';' '\n' | grep -iE "^${padrao}=" | head -n 1 | cut -d= -f2-
}

DB_HOST="$(extrair_campo '(Server|Host)')"
DB_PORT="$(extrair_campo 'Port')"
DB_NAME="$(extrair_campo 'Database')"
DB_USER="$(extrair_campo '(User ID|Uid|User)')"
DB_PASS="$(extrair_campo '(Password|Pwd)')"

DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-3306}"

if [[ -z "$DB_NAME" || -z "$DB_USER" ]]; then
  echo "Erro: não foi possível extrair Database ou User ID de ConnectionStrings__Default." >&2
  exit 1
fi

export MYSQL_PWD="$DB_PASS"

MYSQL_BASE=(mysql --host="$DB_HOST" --port="$DB_PORT" --user="$DB_USER" --default-character-set=utf8mb4)

if [[ "$RECRIAR" == true ]]; then
  echo "Recriando banco '$DB_NAME' em ${DB_HOST}:${DB_PORT}..."
  "${MYSQL_BASE[@]}" -e "DROP DATABASE IF EXISTS \`${DB_NAME}\`; CREATE DATABASE \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
else
  echo "Garantindo existência do banco '$DB_NAME' em ${DB_HOST}:${DB_PORT}..."
  "${MYSQL_BASE[@]}" -e "CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
fi

mapfile -t SCRIPTS < <(find "$PASTA_SCRIPTS" -maxdepth 1 -type f -name '*.sql' | sort)

if [[ ${#SCRIPTS[@]} -eq 0 ]]; then
  echo "Nenhum script .sql encontrado em $PASTA_SCRIPTS." >&2
  exit 1
fi

EXECUTADOS=0
for arquivo in "${SCRIPTS[@]}"; do
  nome="$(basename "$arquivo")"

  if [[ -n "$A_PARTIR" && "$nome" < "$A_PARTIR" ]]; then
    continue
  fi

  echo "Executando $nome..."
  "${MYSQL_BASE[@]}" "$DB_NAME" < "$arquivo"
  EXECUTADOS=$((EXECUTADOS + 1))
done

echo "Concluído! $EXECUTADOS script(s) executado(s) com sucesso no banco '$DB_NAME'."
