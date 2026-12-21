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

### Subdomínio ficha.lunarneko.com.br
1. No **Registro.br** → seu domínio `lunarneko.com.br` → **DNS** → **Editar zona** → **Nova entrada**:
   tipo **CNAME**, nome **`ficha`**, dados **`tsumikiyuki.github.io.`** → Salvar.
2. Espere o DNS propagar (de alguns minutos até algumas horas).
3. Crie o arquivo `docs/CNAME` contendo só `ficha.lunarneko.com.br` (ou em **Settings → Pages → Custom domain**).
4. Em **Settings → Pages**, marque **Enforce HTTPS** quando a opção liberar.

Só faça o passo 3 depois do 1 — sem o DNS, o site fica fora do ar.

### Buscas (Google)
Já tem: título e descrição, imagem de compartilhamento (`og.jpg`), dados estruturados (WebApplication + FAQ), `sitemap.xml`, `robots.txt`, ícones e manifesto (dá pra instalar como app).
Depois que o subdomínio estiver no ar, cadastre `https://ficha.lunarneko.com.br/` no **Google Search Console** e envie o `sitemap.xml`.

### Contador de visitas
Crie uma conta grátis em goatcounter.com (escolha um código, ex.: `lunarneko`) e coloque no começo de `docs/app.js`: `const CONTADOR = 'lunarneko'`. As visitas aparecem em `https://lunarneko.goatcounter.com`.

### Botão de apoio
No começo de `docs/app.js`: `const APOIO = { url: 'SEU LINK', nome: 'Livepix' }`. Vazio = o botão não aparece.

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
