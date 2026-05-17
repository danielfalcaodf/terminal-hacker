import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface FileNode {
  type: 'file' | 'dir';
  content?: string;
  children?: { [name: string]: FileNode };
}

export interface Puzzle {
  id: number;
  name: string;
  description: string;
  objective: string;
  tips: string[];
  commands: string[];
}

@Injectable({ providedIn: 'root' })
export class FilesystemService {
  private fs: FileNode | null = null;
  private currentPath: string[] = ['root'];
  private puzzles: Puzzle[] = [
    {
      id: 1,
      name: 'Decodificar Mensagem Secreta',
      description: 'Encontre e decodifique o arquivo secreto.',
      objective: "Use comandos do terminal para encontrar e decodificar o arquivo 'secrets.txt'. Ao decodificar, você desbloqueia uma área oculta do sistema.",
      tips: [
        "Dica: use 'ls' para listar arquivos.",
        "Dica: use 'cat <arquivo>' para ler o conteúdo de um arquivo.",
        "Dica: tente o comando 'decode secrets.txt' se encontrar algo estranho."
      ],
      commands: ['ls', 'cd', 'cat', 'decode']
    },
    // Adicione mais puzzles aqui
  ];
  private puzzleState: {
    active: boolean;
    currentPuzzleId: number | null;
    started: boolean;
  } = { active: false, currentPuzzleId: null, started: false };

  constructor(private http: HttpClient) {}

  async load(): Promise<void> {
    if (!this.fs) {
      const raw = await firstValueFrom(this.http.get<any>('/assets/filesystem.json'));
      this.fs = raw.root; // Corrige para pegar o nó raiz corretamente
    }
  }

  pwd(): string {
    return '/' + this.currentPath.slice(1).join('/') || '/';
  }

  ls(): string[] {
    const node = this.getCurrentNode();
    if (node && node.type === 'dir' && node.children) {
      let files = Object.keys(node.children).filter(name => !name.startsWith('.'));
      if (this.isHiddenUnlocked()) {
        files = files.concat(Object.keys(node.children).filter(name => name.startsWith('.')));
      }
      return files;
    }
    return [];
  }

  cd(dir: string): string | null {
    if (dir === '..') {
      if (this.currentPath.length > 1) this.currentPath.pop();
      return null;
    }
    const node = this.getCurrentNode();
    if (node && node.type === 'dir' && node.children && node.children[dir] && node.children[dir].type === 'dir') {
      this.currentPath.push(dir);
      return null;
    }
    return 'Diretório não encontrado';
  }

  cat(file: string): string | null {
    const node = this.getCurrentNode();
    if (node && node.type === 'dir' && node.children && node.children[file] && node.children[file].type === 'file') {
      return node.children[file].content || '';
    }
    return 'Arquivo não encontrado';
  }

  scan(): string[] {
    const node = this.getCurrentNode();
    if (node && node.type === 'dir' && node.children) {
      return Object.keys(node.children).filter(name => name.startsWith('.'));
    }
    return [];
  }

  unlockHidden(): void {
    const node = this.fs && this.fs.children ? this.fs.children['.hidden'] : null;
    if (node && (node as any).locked) {
      (node as any).locked = false;
    }
  }

  isHiddenUnlocked(): boolean {
    const node = this.fs && this.fs.children ? this.fs.children['.hidden'] : null;
    return !!(node && !(node as any).locked);
  }

  decode(file: string): string | null {
    if (file === 'secrets.txt') {
      this.unlockHidden();
      return 'Decodificação bem-sucedida! Diretório oculto desbloqueado.';
    }
    return 'Nada para decodificar.';
  }

  getPuzzleMenu(): string {
    let menu = '=== Puzzles Disponíveis ===\n';
    this.puzzles.forEach(p => {
      menu += `${p.id}. ${p.name}\n`;
    });
    menu += "Digite o número do puzzle para ver detalhes, ou 'sair' para voltar ao terminal.";
    return menu;
  }

  getPuzzleDetails(id: number): string {
    const puzzle = this.puzzles.find(p => p.id === id);
    if (!puzzle) return 'Puzzle não encontrado.';
    return `--- Puzzle: ${puzzle.name} ---\nObjetivo: ${puzzle.objective}\nComandos úteis: ${puzzle.commands.join(', ')}\nDigite 'start' para iniciar ou 'voltar' para o menu.`;
  }

  startPuzzle(id: number): string {
    const puzzle = this.puzzles.find(p => p.id === id);
    if (!puzzle) return 'Puzzle não encontrado.';
    this.puzzleState = { active: true, currentPuzzleId: id, started: true };
    return `Puzzle iniciado: ${puzzle.name}\n${puzzle.description}`;
  }

  exitPuzzle(): string {
    this.puzzleState = { active: false, currentPuzzleId: null, started: false };
    return 'Saindo do modo puzzle. Voltando ao terminal.';
  }

  getPuzzleTip(): string {
    const puzzle = this.puzzles.find(p => p.id === this.puzzleState.currentPuzzleId);
    if (!puzzle) return '';
    // Retorna dica aleatória
    return puzzle.tips[Math.floor(Math.random() * puzzle.tips.length)];
  }

  isPuzzleActive(): boolean {
    return this.puzzleState.active;
  }

  private getCurrentNode(): FileNode | null {
    let node: FileNode | null = this.fs;
    for (let i = 1; i < this.currentPath.length; i++) {
      if (node && node.type === 'dir' && node.children) {
        node = node.children[this.currentPath[i]];
      } else {
        return null;
      }
    }
    return node;
  }
}
