# Publicacao da primeira versao

## Teste local

1. Abra a pasta do projeto no VS Code.
2. Rode o Live Server no `index.html`.

Ou use:

```bash
python -m http.server 5500
```

Depois abra `http://127.0.0.1:5500`.

## Onde publicar

Pode subir esta pasta inteira em:

- Netlify
- GitHub Pages
- Vercel em modo estatico

O `index.html` ja esta na raiz, entao nao existe etapa de build.

## Checklist antes do deploy

- Trocar o numero placeholder em `assets/js/data/config.js`.
- Conferir se todos os precos estao aprovados.
- Validar os links reais do Instagram.
- Testar o fluxo do modal e do WhatsApp no celular.
- Compactar as imagens reais maiores para ganhar velocidade.
