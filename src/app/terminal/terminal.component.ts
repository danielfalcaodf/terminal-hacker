import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilesystemService } from './filesystem.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-terminal',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './terminal.component.html',
  styleUrl: './terminal.component.scss'
})
export class TerminalComponent {
  history: string[] = [];
  command: string = '';
  private commandHistory: string[] = [];
  private historyIndex: number = -1;
  private typing = false;
  private fsReady = false;
  puzzleMenuActive: boolean = false;
  puzzleDetailsId: number | null = null;
  inPuzzle: boolean = false;

  constructor(private fs: FilesystemService) {
    this.fs.load().then(() => {
      this.fsReady = true;
      // Mensagem de boas-vindas e acesso ao sistema
      this.history.push('Iniciando conexão com o sistema...');
      setTimeout(() => {
        this.history.push('Acesso concedido. Bem-vindo ao sistema hacker!');
        this.puzzleMenuActive = true;
        this.puzzleDetailsId = null;
        this.typeResponse(this.fs.getPuzzleMenu());
      }, 800);
    });
  }

  async onCommand() {
    const input = this.command.trim();
    if (input) {
      // Mostra o caminho atual antes do comando
      const path = this.fsReady ? this.fs.pwd() : '/';
      this.history.push(`${path} $ ${input}`);
      this.commandHistory.push(input);
      this.historyIndex = this.commandHistory.length;
      let response = '';
      // Menu de puzzles
      if (this.puzzleMenuActive) {
        if (input === 'sair') {
          this.puzzleMenuActive = false;
          response = 'Saindo do menu de puzzles.';
        } else if (!this.puzzleDetailsId && /^\d+$/.test(input)) {
          const id = parseInt(input, 10);
          if (this.fs['puzzles'].find((p: any) => p.id === id)) {
            this.puzzleDetailsId = id;
            response = this.fs.getPuzzleDetails(id);
          } else {
            response = 'Puzzle não encontrado.';
          }
        } else if (this.puzzleDetailsId) {
          if (input === 'start') {
            response = this.fs.startPuzzle(this.puzzleDetailsId);
            this.inPuzzle = true;
            this.puzzleMenuActive = false;
            this.puzzleDetailsId = null;
          } else if (input === 'voltar') {
            this.puzzleDetailsId = null;
            response = this.fs.getPuzzleMenu();
          } else {
            response = "Digite 'start' para iniciar ou 'voltar' para o menu.";
          }
        } else {
          response = 'Digite o número do puzzle para ver detalhes, ou sair.';
        }
        if (response) await this.typeResponse(response);
        this.command = '';
        return false;
      }
      // Dentro de um puzzle
      if (this.inPuzzle && this.fs.isPuzzleActive()) {
        // Só aceita comandos do puzzle
        const puzzle = this.fs['puzzles'].find((p: any) => p.id === this.fs['puzzleState'].currentPuzzleId);
        const [cmd, ...args] = input.split(' ');
        if (input === 'sair') {
          response = this.fs.exitPuzzle();
          this.inPuzzle = false;
        } else if (puzzle && puzzle.commands.includes(cmd)) {
          switch (cmd) {
            case 'ls':
              if (!this.fsReady) { response = 'Carregando sistema de arquivos...'; break; }
              const files = this.fs.ls();
              const node = this.fs['getCurrentNode'] ? this.fs['getCurrentNode']() : null;
              if (!files.length) {
                response = '(diretório vazio)';
              } else {
                response = files.map(f => {
                  if (f.startsWith('.')) return '🕵️ ' + f;
                  if (node && node.children && node.children[f] && node.children[f].type === 'dir') return '📁 ' + f;
                  return '📄 ' + f;
                }).join('  ');
              }
              break;
            case 'cd':
              if (!this.fsReady) { response = 'Carregando sistema de arquivos...'; break; }
              const cdResp = this.fs.cd(args[0] || '');
              if (!cdResp) {
                // Mostra mensagem de entrada e conteúdo do diretório
                response = `Entrou em ${this.fs.pwd()}\n`;
                const filesCd = this.fs.ls();
                const nodeCd = this.fs['getCurrentNode'] ? this.fs['getCurrentNode']() : null;
                response += filesCd.map(f => {
                  if (f.startsWith('.')) return '🕵️ ' + f;
                  if (nodeCd && nodeCd.children && nodeCd.children[f] && nodeCd.children[f].type === 'dir') return '📁 ' + f;
                  return '📄 ' + f;
                }).join('  ');
              } else {
                response = cdResp;
              }
              break;
            case 'cat':
              if (!this.fsReady) { response = 'Carregando sistema de arquivos...'; break; }
              response = this.fs.cat(args[0] || '') || '';
              break;
            case 'decode':
              if (!this.fsReady) { response = 'Carregando sistema de arquivos...'; break; }
              response = this.fs.decode(args[0] || '') || '';
              // Se decodificou, encerra o puzzle
              if (response.includes('bem-sucedida')) {
                response += '\nDigite "menu" para escolher outro puzzle ou "sair" para voltar ao terminal.';
                this.fs.exitPuzzle();
                this.inPuzzle = false;
              }
              break;
            default:
              response = 'Comando não reconhecido.';
          }
        } else {
          // Sugestão de dica
          response = 'Comando não reconhecido. ' + this.fs.getPuzzleTip();
        }
        if (response) await this.typeResponse(response);
        this.command = '';
        return false;
      }
      // Comando para abrir menu de puzzles
      if (input === 'menu' || input === 'puzzles') {
        this.puzzleMenuActive = true;
        this.puzzleDetailsId = null;
        response = this.fs.getPuzzleMenu();
        if (response) await this.typeResponse(response);
        this.command = '';
        return false;
      }
      const [cmd, ...args] = input.split(' ');
      switch (cmd) {
        case 'help':
          response = 'Comandos disponíveis: help, clear, ls, cd, cat, pwd, scan, decode, whoami, progress, status, run, unlock, menu';
          break;
        case 'clear':
          this.history = [];
          this.command = '';
          return false;
        case 'ls':
          if (!this.fsReady) { response = 'Carregando sistema de arquivos...'; break; }
          const files = this.fs.ls();
          const node = this.fs['getCurrentNode'] ? this.fs['getCurrentNode']() : null;
          if (!files.length) {
            response = '(diretório vazio)';
          } else {
            response = files.map(f => {
              if (f.startsWith('.')) return '🕵️ ' + f;
              if (node && node.children && node.children[f] && node.children[f].type === 'dir') return '📁 ' + f;
              return '📄 ' + f;
            }).join('  ');
          }
          break;
        case 'cd':
          if (!this.fsReady) { response = 'Carregando sistema de arquivos...'; break; }
          response = this.fs.cd(args[0] || '') || '';
          break;
        case 'cat':
          if (!this.fsReady) { response = 'Carregando sistema de arquivos...'; break; }
          response = this.fs.cat(args[0] || '') || '';
          break;
        case 'pwd':
          response = this.fsReady ? this.fs.pwd() : '/';
          break;
        case 'scan':
          response = this.fsReady ? (this.fs.scan().length ? 'Arquivos ocultos: ' + this.fs.scan().join('  ') : 'Nenhum arquivo oculto encontrado.') : 'Carregando sistema de arquivos...';
          break;
        case 'decode':
          if (!this.fsReady) { response = 'Carregando sistema de arquivos...'; break; }
          response = this.fs.decode(args[0] || '') || '';
          break;
        case 'whoami':
          response = 'Usuário: hacker';
          break;
        default:
          response = 'Comando não reconhecido. Digite "help" para ver os comandos disponíveis.';
      }
      if (response) {
        await this.typeResponse(response);
      }
      this.command = '';
    }
    return false;
  }

  async typeResponse(text: string) {
    this.typing = true;
    let current = '';
    for (let i = 0; i < text.length; i++) {
      current += text[i];
      if (i === 0) {
        this.history.push(current);
      } else {
        this.history[this.history.length - 1] = current;
      }
      await new Promise(res => setTimeout(res, 12));
    }
    this.typing = false;
  }

  onKeyDown(event: KeyboardEvent) {
    if (this.typing) {
      event.preventDefault();
      return;
    }
    if (event.key === 'ArrowUp') {
      if (this.historyIndex > 0) {
        this.historyIndex--;
        this.command = this.commandHistory[this.historyIndex] || '';
      }
      event.preventDefault();
    } else if (event.key === 'ArrowDown') {
      if (this.historyIndex < this.commandHistory.length - 1) {
        this.historyIndex++;
        this.command = this.commandHistory[this.historyIndex] || '';
      } else {
        this.historyIndex = this.commandHistory.length;
        this.command = '';
      }
      event.preventDefault();
    }
  }
}
