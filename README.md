# Carlos Lavigne — Portfolio Website

Site de currículo/portfólio moderno e minimalista.

## 📁 Estrutura de arquivos

```
portfolio/
├── index.html    ← Estrutura e conteúdo da página
├── style.css     ← Estilos e layout
├── script.js     ← Interações e animações
├── server.js     ← Servidor Node.js local
└── README.md     ← Este arquivo
```

## 🚀 Como rodar localmente (Node.js)

**Pré-requisito:** ter o [Node.js](https://nodejs.org) instalado.

```bash
# Entre na pasta do projeto
cd portfolio

# Suba o servidor
node server.js

# Abra no navegador
# http://localhost:3000
```

Para usar uma porta diferente:

```bash
PORT=8080 node server.js
```

## 🌐 Deploy (publicar online)

### Opção 1 — Vercel (recomendado, gratuito)
1. Crie conta em [vercel.com](https://vercel.com)
2. Instale a CLI: `npm i -g vercel`
3. Rode `vercel` na pasta do projeto e siga as instruções

### Opção 2 — Netlify (gratuito)
1. Crie conta em [netlify.com](https://netlify.com)
2. Arraste a pasta `portfolio/` para o painel do Netlify
3. Pronto — URL gerada automaticamente

### Opção 3 — GitHub Pages (gratuito)
1. Suba os arquivos para um repositório GitHub
2. Vá em Settings → Pages → selecione a branch `main`
3. O site fica em `https://seuusuario.github.io/nome-do-repo`

## ✏️ Como personalizar

- **Conteúdo:** edite o `index.html` diretamente
- **Cores/fontes:** edite as variáveis CSS no topo do `style.css` (bloco `:root { ... }`)
- **Animações:** ajuste no `script.js` e nas `@keyframes` do `style.css`

## 🔗 Links configurados

| Plataforma | Link |
|------------|------|
| WhatsApp   | `https://wa.me/5531998443453` |
| LinkedIn   | `https://www.linkedin.com/in/carloslavig/` |
| GitHub     | `https://github.com/carloslavig` |
