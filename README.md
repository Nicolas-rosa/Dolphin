# Dolphin

**Dolphin** é um protótipo de interface web em React inspirado em ambientes aquáticos e na estética Frutiger Aero. A experiência combina ilustrações animadas, cartões translúcidos e navegação visual em formato de bolhas.

> O projeto está em desenvolvimento e ainda contém textos de demonstração.

## O que você encontra

- Cenário aquático com peixes e bolhas animados
- Interface responsiva com cartões translúcidos
- Páginas inicial e About, com navegação por rotas
- Componentes de interface reutilizáveis

## Tecnologias

React, Vite, React Router e styled-components.

## Executar localmente

Requisitos: Node.js 18+ e npm.

```bash
git clone https://github.com/Nicolas-rosa/Dolphin.git
cd Dolphin
npm install
npm run dev
```

Abra o endereço exibido pelo Vite (por padrão, `http://localhost:5173`).

## Scripts

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Visualiza localmente a versão de produção |
| `npm run lint` | Executa o ESLint |

## Estrutura principal

```text
src/
├── Components/  # Componentes visuais
├── Imgs/        # Ilustrações dos elementos aquáticos
├── Pages/       # Páginas da aplicação
├── App.jsx      # Rotas
├── index.css    # Estilos globais
└── main.jsx     # Entrada da aplicação
```

Antes de publicar, substitua os textos e conteúdos de demonstração pelos definitivos.