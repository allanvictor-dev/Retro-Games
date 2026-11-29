<div align="center">

# RetroGames

**Loja virtual de jogos retrô usados e administração do acervo**

![.NET](https://img.shields.io/badge/.NET-10-512BD4?logo=dotnet&logoColor=white)
![C%23](https://img.shields.io/badge/C%23-Backend-239120)
![React](https://img.shields.io/badge/React-19-20232A?logo=react)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)

[Sobre](#sobre-o-projeto) • [Funcionalidades](#funcionalidades) • [Arquitetura](#arquitetura) • [Execução](#como-executar) • [Testes](#testes) • [Integrantes](#integrantes-do-grupo)

</div>

## Sobre o projeto

O RetroGames é uma aplicação web full stack desenvolvida como projeto acadêmico de desenvolvimento web. Seu objetivo é disponibilizar um catálogo de jogos retrô usados, permitir que clientes realizem compras e acompanhem seus pedidos e oferecer aos administradores ferramentas para gerenciar o acervo e os pedidos.

O projeto aplica conceitos de APIs REST, programação em camadas, bancos de dados relacionais, autenticação, validação de dados e integração entre frontend e backend.

## Funcionalidades

### Catálogo público e compras

- Listagem de jogos com busca textual, filtros por plataforma e gênero e paginação.
- Página de detalhes de cada jogo.
- Cadastro e login de clientes com sessão em cookie `HttpOnly` (`SameSite=Strict`).
- Carrinho persistido no navegador por usuário autenticado, com alteração de quantidades, remoção de itens e cálculo de subtotais e total.
- Finalização de compra com validação de disponibilidade e estoque, baixa de estoque em transação e limpeza do carrinho após sucesso.
- Histórico de compras em **Meus pedidos**, do mais recente ao mais antigo, e detalhes com situação, data, itens e valores pagos.

### Administração e autenticação

- Cadastro, alteração e exclusão lógica de jogos com associação a gêneros (`N:N`).
- Cadastro, alteração e exclusão de plataformas e gêneros.
- Listagem de pedidos com filtro por situação e atualização de situação (`Pendente`, `Pago`, `Enviado`, `Cancelado`).
- Login, logout, consulta do usuário autenticado e controle de acesso por perfil (`Administrador` e `Cliente`).

### Interface e experiência de uso

- Identidade visual **Acervo de Cartuchos**, com vitrine inspirada em prateleiras de jogos e artes por gênero.
- Menu responsivo com opções específicas para visitantes, clientes e administradores.
- Estados padronizados de carregamento, erro e lista vazia, com atenção à legibilidade e ao foco de teclado.
- Rotas protegidas por autenticação e perfil, com controle de acesso aos pedidos no backend.

## Tecnologias

| Backend | Frontend |
| --- | --- |
| C# e .NET 10 | JavaScript e React 19 |
| ASP.NET Core Web API | Vite 8 |
| ADO.NET e MySqlConnector | Bootstrap 5 |
| MySQL 8 | React Router e Axios |
| FluentValidation | Oxlint |
| xUnit e Moq | |

A documentação interativa da API utiliza OpenAPI e Swagger UI.

## Arquitetura

A aplicação é organizada em camadas, separando a interface, as regras de negócio e a persistência dos dados.

```mermaid
flowchart LR
    A[React] -->|HTTP| B[Web API]
    B --> C[Services]
    C --> D[Repository]
    D --> E[(MySQL)]
```

| Diretório | Responsabilidade |
| --- | --- |
| [RetroGames.Model](RetroGames.Model) | Entidades do domínio |
| [RetroGames.Repository](RetroGames.Repository) | Acesso ao banco e SQL parametrizado |
| [RetroGames.Services](RetroGames.Services) | Regras de negócio e composição de dados |
| [RetroGames.WebApi](RetroGames.WebApi) | Controllers, autenticação e validação |
| [RetroGames.WebApi.ApiModels](RetroGames.WebApi.ApiModels) | Contratos de entrada e saída da API |
| [RetroGames.WebApi.UnitTests](RetroGames.WebApi.UnitTests) | Testes unitários |
| [retrogames.web](retrogames.web) | Interface web |
| [database](database) | Scripts SQL e consultas |

Entre as práticas adotadas estão injeção de dependências, tratamento centralizado de exceções, autenticação por cookies, armazenamento de senhas como hash e separação das configurações sensíveis do código-fonte.

## Como executar

### Pré-requisitos

- .NET SDK 10
- Node.js 22.12+ (ou versão compatível com Vite 8) e npm
- MySQL 8
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/allanvictor-dev/Retro-Games.git
cd Retro-Games
```

### 2. Configurar o banco de dados

No Ubuntu, se necessário, inicie o MySQL com `sudo systemctl start mysql`. Com o MySQL em execução, crie o banco e utilize uma conta local com permissões sobre ele:

```sql
CREATE DATABASE retrogames CHARACTER SET utf8mb4;
```

Execute os scripts da pasta [database/scripts](database/scripts) em ordem numérica, de 001 a 015. Em Bash, a partir da raiz do projeto:

```bash
for arquivo in database/scripts/*.sql; do
    mysql -u SEU_USUARIO -p retrogames < "$arquivo" || break
done
```

Substitua SEU_USUARIO pelo usuário local do MySQL. Os scripts criam as tabelas e inserem os dados iniciais; execute-os em um banco novo.

### 3. Configurar as variáveis de ambiente

```bash
cp .env.example .env
```

Edite o arquivo .env na raiz e configure:

| Variável | Descrição |
| --- | --- |
| `ConnectionStrings__Default` | String de conexão com o MySQL |
| `AdminInicial__Email` | E-mail do administrador inicial |
| `AdminInicial__Senha` | Senha do administrador inicial |

A API cria o administrador inicial durante a inicialização, quando necessário. O arquivo .env não deve ser versionado.

### 4. Iniciar o backend

Na raiz do projeto:

```bash
dotnet restore
dotnet build
dotnet run --project RetroGames.WebApi
```

### 5. Iniciar o frontend

Em outro terminal, a partir da raiz:

```bash
cd retrogames.web
npm ci
npm run dev
```

| Serviço | Endereço local |
| --- | --- |
| Frontend | http://localhost:5173 |
| API | http://localhost:5080 |
| Swagger | http://localhost:5080/swagger |

Mantenha o MySQL e os dois servidores em execução.

## API REST

O cadastro de clientes, a finalização de compras, as consultas de pedidos e a gestão de situações e gêneros estão descritos na [especificação do Módulo de Compras](docs/modulo-compras.md).

Principais recursos disponíveis:

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | `/api/Jogo` e `/api/Jogo/{id}` | Listar e consultar jogos |
| POST / PUT / DELETE | `/api/Jogo` (ou `/{id}`) | Manutenção e desativação lógica de jogos (Administrador) |
| GET | `/api/Plataforma` | Listar plataformas |
| POST / PUT / DELETE | `/api/Plataforma` (ou `/{id}`) | Manutenção de plataformas (Administrador) |
| GET | `/api/Genero` e `/api/Genero/{id}` | Listar e consultar gêneros |
| POST / PUT / DELETE | `/api/Genero` (ou `/{id}`) | Manutenção de gêneros (Administrador) |
| GET | `/api/CondicaoJogo` | Listar condições dos jogos |
| POST | `/api/Autenticacao/cadastrar` | Cadastrar cliente e iniciar sessão |
| POST | `/api/Autenticacao/login` | Autenticar usuário |
| POST | `/api/Autenticacao/logout` | Encerrar sessão |
| GET | `/api/Autenticacao/eu` | Consultar usuário autenticado |
| POST | `/api/Pedido` | Finalizar compra e baixar estoque |
| GET | `/api/Pedido/meus` | Listar pedidos do cliente autenticado |
| GET | `/api/Pedido/{id}` | Detalhar pedido (dono ou Administrador) |
| GET / PUT | `/api/Pedido` e `/api/Pedido/{id}/situacao` | Listar pedidos e alterar situação (Administrador) |
| GET | `/api/SituacaoPedido` | Listar situações de pedido (Administrador) |

As operações de manutenção exigem autorização de administrador. Consulte o Swagger em ambiente de desenvolvimento para os parâmetros e corpos das requisições.

## Testes

Na raiz do repositório, execute os testes unitários do backend:

```bash
dotnet test
```

Para verificar o frontend:

```bash
cd retrogames.web
npm run lint
npm run build
```

### Revisão final

A revisão da [issue #29](https://github.com/allanvictor-dev/Retro-Games/issues/29) contempla a responsividade em 360 px e 1366 px, as heurísticas de Nielsen e o fluxo de cadastro, carrinho, compra, histórico, detalhes e gestão administrativa.

Conforme os resultados registrados no [PR #43](https://github.com/allanvictor-dev/Retro-Games/pull/43):

- Backend: 52 testes aprovados, sem falhas.
- Frontend: lint sem erros e build concluído.
- Auditoria em 360 px e 1366 px com API simulada: sem rolagem horizontal, imagens quebradas ou erros JavaScript.

A validação manual completa com a API e o MySQL reais nas duas resoluções não foi confirmada nesse PR.

## Status do projeto

As funcionalidades previstas nas issues do projeto foram integradas à branch `main`. As entregas de identidade visual (#20), menu por perfil (#21) e revisão final (#29) também foram integradas, pelos PRs #41, #42 e #43, respectivamente. Em 29/11/2026, não havia issues abertas no repositório.

As diretrizes de desenvolvimento estão disponíveis em [AGENTS.md](AGENTS.md).

## Integrantes do Grupo

| Nome Completo | Matrícula / E-mail | GitHub / Usuário | Branch Individual |
| --- | --- | --- | --- |
| **Eurico Santiago Climaco Rodrigues** | san14311982@gmail.com / 2024.1.08.036 | [@Santiago1431](https://github.com/Santiago1431) | `dev-santiago` |
| **Adauclever Pacheco Lino** | adauclever@gmail.com / 2025.1.08.001 | [@Adauclever](https://github.com/Adauclever) | `dev-adauclever` |
| **Allan Victor Pereira da Silva** | allanvictorpdasilva@gmail.com / 2025.2.08.002 | [@allanvictor-dev](https://github.com/allanvictor-dev) | `dev-allan` |
| **Gabriel Henrique Silva Pereira** | gabrielhspereira36@gmail.com / 2025.1.08.036 | [@gabrielhsp-sys](https://github.com/gabrielhsp-sys) | `dev-gabriel` |

---

Projeto acadêmico desenvolvido em equipe.

