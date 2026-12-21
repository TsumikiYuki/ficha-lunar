# Ficha Lunar 🌙 · Criador de fichas 5e

Criador de fichas de personagem de 5ª edição da **Lunar Neko** (@lunarnekobr), em português, inglês e espanhol.
Constrói o personagem passo a passo (raça, classe, atributos, antecedente, perícias, equipamento, magias e detalhes)
e entrega a ficha pronta: com contas automáticas, controle de PV/espaços/recursos, subir de nível e download em imagem
(PNG/JPG no formato de celular: 1 · personagem, 2 · perícias e equipamento, 3 · magias, só pra quem conjura).

O conteúdo de regras vem do **SRD 5.1** (CC-BY-4.0). Os dados em JSON vêm do projeto [5e-bits/5e-database](https://github.com/5e-bits/5e-database) (MIT).

## Rodar no computador
```
npm install
npm run dev       # abre em http://localhost:5173
npm run build     # gera o site em docs/
```

## Publicar (GitHub Pages)
O build sai em `docs/`. No repositório: **Settings → Pages → Deploy from branch → `main` / `docs`**.

### Subdomínio do lunarneko.com.br
1. No Registro.br (DNS do lunarneko.com.br), crie um registro **CNAME**: `ficha` → `tsumikiyuki.github.io`
2. No repositório: **Settings → Pages → Custom domain** → `ficha.lunarneko.com.br` e marque **Enforce HTTPS**.
3. Crie o arquivo `public/CNAME` com `ficha.lunarneko.com.br` dentro e rode `npm run build` (assim o build não apaga o domínio).

## Onde mexer
| O quê | Arquivo |
|---|---|
| Textos da interface (PT/EN/ES) | `src/textos-ui.js` |
| Nomes e resumos das regras (PT/ES) | `traducoes/*.txt` → `python3 ferramentas/montar_textos.py CAMINHO/5e-database/src/2014/en` |
| Dados do SRD | `python3 ferramentas/extrair_srd.py CAMINHO/5e-database/src/2014/en src/data/srd.json` |
| Contas da ficha (CA, PV, perícias, ataques, magia) | `src/ficha/modelo.js` e `src/data/regras.js` |
| Passos do construtor | `src/criar/Passos1.jsx`, `Passos2.jsx`, `Passos3.jsx` e `pendencias.js` |
| A ficha (3 partes) | `src/ficha/Folha.jsx` |
| Cores dos temas | `src/estilo.css` (`.tema-*`) e `src/ficha/temas.js` |

As fichas ficam salvas só no navegador (localStorage; retrato e arte de fundo no IndexedDB). Exportar/Importar usa `.json`.

### Tradução (`traducoes/*.txt`)
Uma linha por item: `id | Nome PT | Nome ES | Resumo PT`. O inglês usa o texto original do SRD.
Os resumos em espanhol ainda não existem: em ES aparece o começo do texto do SRD em inglês.
