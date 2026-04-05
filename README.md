# Autha Engenharia | Site institucional

Site institucional da Autha Engenharia e Mapeamento, construído com Astro e publicado no GitHub Pages.

## Stack

- Astro 6
- Tailwind CSS
- GitHub Pages

## Desenvolvimento local

```bash
npm install
npm run dev
```

Preview de produção:

```bash
npm run build
npm run preview
```

## Publicação

O GitHub Pages publica a partir da branch `main`, usando os arquivos estáticos gerados na raiz do repositório.

Sempre que houver alteração no código-fonte:

```bash
npm run build
rsync -a dist/ ./
```

URL publicada:

- `https://manoxande.github.io/site-node/`

## Contato

O formulário institucional monta a mensagem e abre o WhatsApp da Autha com o contexto já estruturado para acelerar o primeiro atendimento.
