# Dolphin

**Dolphin** é uma interface web inspirada em ambientes aquáticos e no visual Frutiger Aero. O projeto usa React e apresenta animações de peixes e bolhas, cartões com aparência translúcida e uma navegação em formato de bolhas.

> Projeto em desenvolvimento: parte da interface ainda usa conteúdo de demonstração.

## Demonstração

Execute o projeto localmente para visualizar a animação e a interface.

```bash
npm install
npm run dev
```

A aplicação fica disponível em `http://localhost:5173` por padrão.

## Funcionalidades

- Fundo aquático com estética Frutiger Aero
- Peixes animados que mudam de posição aleatoriamente
- Cartões translúcidos com título e texto
- Bolhas animadas e navegação visual
- Layout adaptável para diferentes tamanhos de tela
- Navegação por rotas com React Router

## Tecnologias

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [styled-components](https://styled-components.com/)
- [ESLint](https://eslint.org/)

## Pré-requisitos

- Node.js 18 ou superior
- npm

## Como executar

Clone o repositório:

```bash
git clone https://github.com/Nicolas-rosa/Dolphin.git
cd Dolphin
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve localmente a versão de produção |
| `npm run lint` | Executa o ESLint |

## Rotas

| Caminho | Página |
| --- | --- |
| `/` | Página inicial |
| `/About` | Página "About" |

## Estrutura do projeto

```text
src/
├── Components/  # Componentes visuais reutilizáveis
├── Imgs/        # Ilustrações SVG dos elementos aquáticos
├── Pages/       # Páginas Home e About
├── App.jsx      # Configuração das rotas
├── index.css    # Estilos globais
└── main.jsx     # Ponto de entrada da aplicação
```

## Build de produção

Para gerar os arquivos otimizados:

```bash
npm run build
```

Para testar a build localmente:

```bash
npm run preview
```

Os arquivos gerados ficam na pasta `dist/`.

## Contribuindo

Contribuições são bem-vindas.

1. Faça um fork do projeto.
2. Crie uma branch para sua alteração:

   ```bash
   git checkout -b minha-melhoria
   ```

3. Faça o commit das mudanças:

   ```bash
   git commit -m "Adiciona minha melhoria"
   ```

4. Envie a branch:

   ```bash
   git push origin minha-melhoria
   ```

5. Abra um Pull Request no repositório.
