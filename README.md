# Ficha Lunar 🌙 · ficha de D&D 5e rápida

Criador e ficha de personagem de D&D 5e da **Lunar Neko** (@lunarnekobr), em português, inglês e espanhol.
Prático como app de celular: janelinhas por cima da ficha com **tudo pré-escolhido** — é só apertar **Próximo**.

- Raça, classe, atributos (padrão, compra de pontos, rolagem ou livre), perícias, equipamento, magias e nome
- Ficha com números grandes: Iniciativa, PV, Deslocamento, Dados de Vida, CA, Proficiência e os 6 atributos
- Toque em qualquer número para rolar (com vantagem/desvantagem)
- Subir de nível numa janela (PV máx/média/rolar, aumento de atributo, subclasse, magias novas já sugeridas)
- Descanso curto/longo, recursos da classe, espaços de magia, dano/cura/PV temporário
- Foto do personagem e foto de fundo; temas Lunar, Pergaminho e Neon; cor de destaque
- Baixar a ficha em **PNG, JPG, GIF animado** ou **JSON** (e importar o JSON depois)

As fichas ficam salvas só no navegador (localStorage).

## Publicar (GitHub Pages)
O site é estático, sem build: está todo na pasta `docs/`.
No repositório: **Settings → Pages → Deploy from branch → `main` / `/docs`**.

### Subdomínio do lunarneko.com.br
1. No DNS do lunarneko.com.br, crie um **CNAME**: `ficha` → `tsumikiyuki.github.io`
2. Crie `docs/CNAME` com `ficha.lunarneko.com.br` dentro.
3. Em **Settings → Pages → Custom domain**, coloque `ficha.lunarneko.com.br` e marque **Enforce HTTPS**.

## Onde mexer
| O quê | Arquivo |
|---|---|
| Textos da interface (PT/EN/ES), regras, telas | `docs/app.js` |
| Visual e temas | `docs/estilo.css` |
| Imagem/GIF da ficha para baixar | `docs/exportar.js` |
| Dados do SRD e traduções | `docs/regras.json`, `docs/texto-*.json` (gerados por `ferramentas/montar_dados.py`) |

Termos de uso e privacidade: [TERMOS.md](TERMOS.md) (também dentro do site).

A versão anterior do site está no ramo `versao-antiga`.

## Créditos
Regras do **SRD 5.1** (CC-BY-4.0), dados do [5e-bits/5e-database](https://github.com/5e-bits/5e-database) (MIT).
GIF feito com [gifenc](https://github.com/mattdesl/gifenc) (MIT). Não é um produto oficial.
