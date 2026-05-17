# Guia de Contribuição

Obrigado por querer contribuir com o **Terminal Hacker**! 🎉

## Configurando o Ambiente Local

### Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18
- [npm](https://www.npmjs.com/) >= 9
- [Rust](https://www.rust-lang.org/tools/install) (toolchain estável)
- [Dependências do Tauri](https://tauri.app/start/prerequisites/) para seu OS

### Instalação

```bash
git clone https://github.com/danielfalcaodf/terminal-hacker.git
cd terminal-hacker
npm install
```

### Executando o Projeto

```bash
# App completo com Tauri (modo desenvolvimento)
npm run tauri dev

# Apenas o frontend Angular
npm start
```

### Rodando Testes

```bash
npm test
```

## Fluxo de Contribuição

### 1. Criando uma Branch

Use nomes descritivos e em kebab-case:

```bash
git checkout -b feat/novo-puzzle-criptografia
git checkout -b fix/comando-cd-caminho-relativo
git checkout -b docs/melhorar-readme
```

**Prefixos sugeridos:**
- `feat/` — nova funcionalidade
- `fix/` — correção de bug
- `docs/` — documentação
- `refactor/` — refatoração sem mudança de comportamento
- `test/` — adição ou correção de testes
- `chore/` — tarefas de manutenção

### 2. Escrevendo Commits

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: adicionar puzzle de criptografia RSA
fix: corrigir navegação com cd ..
docs: atualizar instruções de instalação
refactor: extrair lógica de puzzles para serviço separado
```

### 3. Abrindo um Pull Request

1. Faça push da sua branch: `git push origin feat/minha-feature`
2. Abra um Pull Request no GitHub apontando para `main`
3. Preencha o template de PR com detalhes da mudança
4. Aguarde a revisão

**Critérios básicos para aprovação:**
- O código compila e o app executa corretamente
- Os testes existentes continuam passando
- Novos comportamentos têm cobertura de teste quando viável
- O PR tem descrição clara do que foi feito e por quê

## Reportando Bugs

Use a [issue de bug report](.github/ISSUE_TEMPLATE/bug_report.md) com o máximo de detalhes possível.

## Sugerindo Melhorias

Use a [issue de feature request](.github/ISSUE_TEMPLATE/feature_request.md) para descrever a ideia.

## Dúvidas

Abra uma [Discussion](https://github.com/danielfalcaodf/terminal-hacker/discussions) ou uma issue com a tag `question`.
