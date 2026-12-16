# Academia Espaço Vida — site institucional

Site estático (HTML + CSS + JavaScript puro), responsivo e sem dependências de build.
Publicado no Netlify a partir deste repositório: cada alteração enviada ao GitHub vai ao ar automaticamente.

- **Endereço:** Avenida Deputado Oswaldo Studart, 175 · Bairro de Fátima · Fortaleza, CE
- **WhatsApp:** +55 85 3122-9404
- **Site:** https://academiaespacovida.netlify.app

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Conteúdo e estrutura das seções (home, sobre, estrutura, planos, localização, dúvidas) |
| `style.css` | Visual: cores, fontes, layout e versão para celular |
| `script.js` | Menu mobile, animações, mapa, validação do formulário e envio pelo WhatsApp |
| `logo.png` | Logomarca (usada no cabeçalho, rodapé e seção "Sobre") |
| `favicon.png` | Ícone da aba do navegador |

Mantenha todos na **raiz** do repositório, lado a lado. O Netlify abre o `index.html`.

## Como editar

Pelo GitHub: abra o arquivo, clique no ícone de lápis, altere e clique em **Commit changes**.
O Netlify publica em cerca de um minuto. Depois, aperte **Ctrl + F5** no site para ver a versão nova.

### O que mudar e onde

| O que mudar | Onde |
|---|---|
| Número do WhatsApp | `script.js` (`CONFIG.WHATSAPP_NUMBER`) e os links `wa.me/558531229404` no `index.html` |
| Endereço | bloco `#endereco`, rodapé e FAQ no `index.html`; `data-address` do `<iframe id="mapa">` |
| Planos e preços | seção `#planos` no `index.html` (hoje aparece "Sob consulta") |
| Horários de funcionamento | seção `#localizacao` no `index.html` (hoje: "Consulte pelo WhatsApp") |
| Textos de "Sobre", estrutura e dúvidas | seções `#padrao`, `#infraestrutura` e `#faq` no `index.html` |
| Cores | variáveis em `:root` no topo do `style.css` (`--accent` é o verde-limão `#a9f10e`) |
| Fotos | veja abaixo |

### Colocar fotos reais

1. Envie as imagens para o repositório (use `.jpg` ou `.webp`, com até cerca de 300 KB cada, e nomes sem espaços, como `musculacao.jpg`).
2. No `style.css`, adicione a imagem aos blocos da galeria. Exemplo:

   ```css
   .t1 { background: url("musculacao.jpg") center / cover; }
   ```

3. Use apenas fotos suas ou com autorização de uso.

## Publicação (Netlify + GitHub)

- O projeto no Netlify está ligado a este repositório, branch `main`.
- *Build command*: vazio. *Publish directory*: raiz (`.`).
- Acompanhe as publicações em **Deploys**. Para voltar a uma versão anterior, abra o deploy antigo e clique em **Publish deploy**.
- Para o site ser aberto por qualquer pessoa, o projeto precisa estar como **Public** (botão **Make public** no Netlify).

## Atenção ao enviar arquivos pelo GitHub

Ao arrastar arquivos baixados, confira se os nomes não ficaram com sufixo, como `index (1).html`.
O Netlify só usa os arquivos com os nomes exatos listados acima.

## Pendências de conteúdo

- Confirmar o que a academia realmente oferece (os textos de estrutura são genéricos).
- Incluir valores dos planos e horários de funcionamento.
- Adicionar fotos reais e o link do Instagram.
- Confirmar se o número `(85) 3122-9404` abre conversa no WhatsApp; se não, trocar por um celular.
