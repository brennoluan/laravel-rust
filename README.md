# Laravel for Rust

Aplicação full-stack desenvolvida com Laravel for Rust, Inertia, React, TypeScript e Tailwind CSS.

## Tecnologias

- Rust
- Laravel for Rust
- Inertia
- React
- TypeScript
- Tailwind CSS
- PostgreSQL

## Pré-requisitos

- Rust 1.99 ou superior
- Node.js 22.18 ou superior
- npm
- PostgreSQL

## Instalação

1. Copie o arquivo de exemplo das variáveis de ambiente:

   ```bash
   cp .env.example .env
   ```

2. Configure a conexão com o banco de dados no arquivo `.env`.

3. Instale as dependências do frontend:

   ```bash
   npm install
   ```

4. Execute as migrations:

   ```bash
   laravel migrate
   ```

   Caso o CLI não esteja instalado:

   ```bash
   cargo run -- migrate
   ```

## Executando o projeto

Para iniciar o servidor, a fila e o frontend em modo de desenvolvimento:

```bash
npm run dev
```

Comandos individuais:

```bash
npm run dev:server
npm run dev:queue
npm run dev:vite
```

## Comandos úteis

```bash
cargo test
cargo fmt
cargo clippy --all-targets
npm run types:check
npm run check
npm run build
```

## Estudo na Alura

Projeto criado com base nos estudos do curso [Rust: aprenda sobre tipos](https://cursos.alura.com.br/course/rust-aprenda-sobre-tipos) da Alura.

## Licença

Este projeto utiliza a licença MIT.
