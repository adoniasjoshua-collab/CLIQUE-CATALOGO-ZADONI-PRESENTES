# Catálogo Inteligente Zadoni Presentes 10X

Base estática em HTML, CSS e JavaScript puro para um catálogo mobile-first focado em gerar pedidos rápidos no WhatsApp.

## Estrutura

- `index.html`: casca semântica da landing page e pontos de montagem das seções.
- `assets/css/style.css`: tokens visuais, utilitários e layout base.
- `assets/js/app.js`: bootstrap principal do projeto.
- `assets/js/data/`: dados mockados de produtos, prova social e mensagens.
- `assets/js/modules/`: funcionalidades separadas por responsabilidade.
- `assets/images/`: placeholders visuais e futuros assets reais.
- `assets/videos/`: pasta reservada para vídeos curtos e provas sociais reais.

## Como rodar

1. Abra o arquivo `index.html` no navegador para validar a estrutura inicial.
2. Se preferir, rode um servidor estático simples.

No Windows, voce tambem pode dar duplo clique em `start-local-server.bat`.
Isso abre um terminal com o servidor local na porta `5500`.

Exemplo com Python:

```bash
python -m http.server 5500
```

Depois acesse `http://localhost:5500`.

## Próximas etapas

- Etapa 2: layout base completo com copy, hero e ritmo visual.
- Etapa 3: renderização dos cards de produtos e seção principal.
- Etapa 4 em diante: modal, assistente, prova social dinâmica e refinamento visual.
