# 🖥️ Terminal Hacker

> Jogo de terminal interativo com puzzles no estilo hacker — desktop app construída com Tauri + Angular.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Angular](https://img.shields.io/badge/Angular-17-red.svg)](https://angular.io/)
[![Tauri](https://img.shields.io/badge/Tauri-2-blue.svg)](https://tauri.app/)

## 📖 Sobre o Projeto

**Terminal Hacker** é um aplicativo desktop que simula um terminal de hacker com um sistema de arquivos fictício e puzzles interativos. O jogador navega por diretórios, lê arquivos, decodifica mensagens secretas e desbloqueia áreas ocultas do sistema.

Ideal para quem quer aprender comandos de terminal de forma gamificada e divertida.

## ✨ Funcionalidades

- Terminal interativo com histórico de comandos (↑ ↓)
- Sistema de arquivos virtual navegável (`ls`, `cd`, `cat`, `pwd`)
- Puzzles com objetivos, dicas e comandos específicos
- Efeito de digitação animada nas respostas
- Desbloqueio de diretórios ocultos ao resolver puzzles
- Interface no estilo hacker (fundo preto, texto verde)

## 🛠️ Tecnologias

| Camada | Tecnologia |
|---|---|
| Frontend | Angular 17 (Standalone Components) |
| Desktop | Tauri 2 |
| Backend | Rust |
| Estilização | Tailwind CSS |
| Linguagem | TypeScript |

## ✅ Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18
- [npm](https://www.npmjs.com/) >= 9
- [Rust](https://www.rust-lang.org/tools/install) (toolchain estável)
- [Tauri CLI prerequisites](https://tauri.app/start/prerequisites/) para seu sistema operacional

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/danielfalcaodf/terminal-hacker.git
cd terminal-hacker

# Instale as dependências do frontend
npm install
```

## ⚙️ Configuração de Ambiente

Este projeto não requer variáveis de ambiente. Nenhum arquivo `.env` é necessário.

## 🚀 Como Executar

### Modo desenvolvimento (com hot-reload)

```bash
npm run tauri dev
```

### Apenas o frontend Angular

```bash
npm start
# Acesse http://localhost:1420
```

## 🔨 Como Fazer Build

```bash
npm run tauri build
```

O instalador e o binário serão gerados em `src-tauri/target/release/bundle/`.

## 🧪 Como Testar

```bash
# Testes unitários do Angular (Karma + Jasmine)
npm test
```

## 🎮 Como Jogar

Ao iniciar o app, você verá um terminal interativo. Use os comandos abaixo:

| Comando | Descrição |
|---|---|
| `help` | Lista os comandos disponíveis |
| `ls` | Lista arquivos e diretórios |
| `cd <dir>` | Navega para um diretório |
| `cat <arquivo>` | Lê o conteúdo de um arquivo |
| `pwd` | Mostra o caminho atual |
| `scan` | Detecta arquivos ocultos |
| `decode <arquivo>` | Tenta decodificar um arquivo |
| `whoami` | Mostra o usuário atual |
| `menu` / `puzzles` | Abre o menu de puzzles |
| `clear` | Limpa o terminal |

## 📁 Estrutura de Pastas

```
terminal-hacker/
├── src/                        # Frontend Angular
│   ├── app/
│   │   ├── terminal/           # Componente principal do terminal
│   │   │   ├── terminal.component.ts
│   │   │   ├── terminal.component.html
│   │   │   ├── terminal.component.scss
│   │   │   └── filesystem.service.ts  # Lógica do FS virtual e puzzles
│   │   ├── app.component.*
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── assets/
│   │   └── filesystem.json     # Sistema de arquivos fictício do jogo
│   ├── index.html
│   └── styles.scss
├── src-tauri/                  # Backend Rust / Tauri
│   ├── src/
│   │   ├── main.rs
│   │   └── lib.rs
│   ├── Cargo.toml
│   ├── tauri.conf.json
│   └── capabilities/
├── angular.json
├── tailwind.config.js
├── package.json
└── tsconfig.json
```

## 🤝 Como Contribuir

Contribuições são muito bem-vindas! Leia o [CONTRIBUTING.md](CONTRIBUTING.md) para saber como começar.

## 📜 Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.

