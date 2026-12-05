# Agenda de Estudos com Pomodoro (Tema 8)

Aplicação web desenvolvida em React e TypeScript para gerenciamento de sessões de estudo (matéria, assunto, duração prevista e prioridade) com persistência em `localStorage` e cronômetro Pomodoro integrado (25 minutos de foco e 5 minutos de pausa) na tela de detalhes.

## Integrantes da Dupla
- **José Micael Mota Chagas** — Interface, componentes reutilizáveis (`Title`, `Input`, `Button`, `AddSession`, `Sessions`), estilização com Tailwind CSS, rotas e layout da tela de detalhes.
- **Paulo Vitor de Souza Dias** — Configuração inicial do projeto (Vite + TypeScript + React Compiler), gerenciamento de estado, persistência em `localStorage` e lógica do cronômetro Pomodoro.

## Como Executar o Projeto
```bash
npm install
npm run dev
```

## O que acontece se a função de limpeza (`clearInterval`) for removida do cronômetro?
Se a função de limpeza (`clearInterval`) for removida do `useEffect`, cada vez que o usuário pausar e retomar o timer ou sair e voltar da tela de detalhes, um novo `setInterval` será criado sem encerrar o anterior. Com isso, múltiplos intervalos ficam ativos ao mesmo tempo (intervalos órfãos), fazendo o cronômetro descontar vários segundos a cada segundo real e gerando vazamento de memória na aplicação.

## Estrutura do Projeto
```text
src/
├── components/   # AddSession, Button, Input, Sessions, Title
├── pages/        # SessionPage (detalhes da sessão e cronômetro Pomodoro)
├── types/        # StudySession (tipagem TypeScript)
├── App.tsx       # Estado principal e persistência em localStorage
└── main.tsx      # Configuração das rotas (React Router)
