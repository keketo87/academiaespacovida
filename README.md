# Ironcrest House — site institucional

Site estático (HTML + CSS + JavaScript puro), responsivo e sem dependências de build.
Inspirado na estrutura de uma landing page de academia premium, com marca, textos e código próprios.

## Estrutura

- `index.html` — marcação semântica das seções (home, padrão, localização, infraestrutura, planos, FAQ)
- `style.css` — estilos organizados por seção, com variáveis de cor/fonte no topo
- `script.js` — menu mobile, animações, contadores, mapa, validação de formulário e envio via WhatsApp

## Como usar

Abra `index.html` no navegador, ou publique a pasta em qualquer hospedagem estática
(Netlify, Vercel, GitHub Pages, Hostinger etc.).

Para testar localmente com servidor: `python3 -m http.server 8000` e acesse `http://localhost:8000`.

## Personalização

1. **WhatsApp:** troque `5500000000000` em `script.js` (`CONFIG`) e nos links `wa.me` do `index.html`.
2. **Endereço e mapa:** edite o bloco `#endereco` e o atributo `data-address` do `<iframe id="mapa">`.
3. **Cores e fontes:** altere as variáveis em `:root` no `style.css`.
4. **Fotos:** os blocos `.tile` e `.media-art` usam gradientes como espaço reservado.
   Para usar imagens reais, adicione `background-image: url(...)` nessas classes
   (use apenas fotos suas ou licenciadas).
5. **Planos e preços:** valores de exemplo; ajuste ao seu contrato real.

## Observações

- Nome, logotipo, textos, preços e CNPJ são fictícios.
- O formulário não usa back-end: ele valida os dados e abre o WhatsApp com a mensagem pronta.
