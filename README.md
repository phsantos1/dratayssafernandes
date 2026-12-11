# Dra. Tayssa Fernandes · The Art of Care

Site institucional de página única em Next.js e TypeScript. O projeto usa as fontes Cormorant Garamond e Instrument Sans servidas localmente. Os dados de atendimento e os serviços são os informados para o projeto.

## Executar no computador

Use Node.js 22 ou superior. Execute os comandos abaixo em um terminal na pasta deste arquivo.

```powershell
npm.cmd ci
npm.cmd run preview -- --port 3137
```

Abra [a prévia privada](http://127.0.0.1:3137). O comando escuta apenas em `127.0.0.1` e usa o acervo em `../../work/private-media` nesta entrega. Use `npm.cmd run dev` para conferir a versão padrão, com fotos de pacientes e casos ocultos. Os dois comandos podem rodar em portas diferentes.

Se mover este projeto, extraia uma cópia de `tayssafernandes.rar` e gere os derivados com Python e Pillow em uma pasta privada fora do projeto. Defina a variável de ambiente no mesmo terminal em que vai iniciar a prévia.

```powershell
python -m pip install Pillow
python scripts/prepare-assets.py "C:/caminho/Tayssa-fernandes-assets" "C:/caminho/privado"
$env:TAYSSA_PRIVATE_DIR = "C:/caminho/privado"
npm.cmd run preview -- --port 3137
```

Mantenha o modo privado no próprio computador, sem encaminhamento de porta, proxy reverso, túnel ou compartilhamento do acervo. A pasta privada deve ficar fora de `public`, do controle de versão e de qualquer pacote para terceiros. A aplicação normal responde 404 para as imagens privadas.

## Editar conteúdo e identidade

| O que editar | Arquivo ou pasta |
| --- | --- |
| Telefone, Instagram, endereço, horários e perguntas | `src/data/site.ts` |
| Serviços e grupos exibidos no pedido | `src/data/services.ts` |
| Etapas do pedido e API de registro | `src/sections/service-request.tsx` e `src/app/atendimento/route.ts` |
| Abertura, guia de agendamento, apresentação, experiência e contato | `src/sections/content.tsx` |
| Paleta, tipografia, espaçamento, foco e responsividade | `src/app/styles.css` |
| Botões, assinatura e navegação | `src/components/ui.tsx` e `src/components/header.tsx` |
| Fundos, retrato da abertura e símbolo da marca | `public/media` |
| Sequência CareMotion | `src/sections/care-motion.tsx` e `public/media/care-*.webp` |
| Comparador e associação das duplas | `src/sections/comparison.tsx` |
| Metadados, ícone, robots e sitemap | `src/app` |

No desktop, a abertura usa a arte integral em `public/media/00-hero-referencia.webp`. Se alterar seu conteúdo, atualize também o texto acessível em `src/sections/content.tsx` e, se mudar a posição dos botões na arte, ajuste as coordenadas em `src/app/styles.css`. Em telas menores, a mesma seção usa o retrato recortado com texto HTML. O botão da avaliação leva direto ao formulário em `#agendar`. Até a confirmação do WhatsApp, o botão com esse rótulo na arte abre as opções de enviar um pedido pelo site ou ligar. No celular, a segunda ação leva ao guia em `#como-agendar`.

Para trocar imagens, preserve as proporções dos derivados ou ajuste as dimensões declaradas no componente. O script de preparação usa cópias extraídas e mantém o RAR original. Mantenha o mesmo número no arquivo anterior e posterior de cada caso.

## Consultar pedidos de atendimento

A seção de atendimento registra as opções selecionadas, nome e telefone. Quando `Outro` está marcado, o visitante pode informar um nome de serviço. Na prévia, cada pedido fica em um arquivo dentro de `../../work/pedidos`, fora da pasta pública. Consulte a lista de pedidos com o comando abaixo.

```powershell
npm.cmd run pedidos
```

Use a mesma variável `TAYSSA_REQUEST_DIR` no servidor local e no comando de consulta se preferir outra pasta privada. O formulário local registra o pedido sem enviar notificações automáticas.

## Produção na Vercel

A área de agendamento na Vercel permite escolher o serviço e ligar para o consultório. A publicação usa esse fluxo porque os arquivos gravados pelas funções da Vercel não são armazenamento persistente. Os campos de contato e o registro local continuam disponíveis na prévia. Para receber pedidos completos em produção, a equipe deverá usar um armazenamento persistente de acesso restrito e autorizar o tratamento desses dados.

Use `TAYSSA_CRO_MG` com o número verificado para exibir a identificação profissional. O site usa o domínio de produção informado pela Vercel, ou `SITE_URL` quando configurado explicitamente. Mantenha o modo de mídia privada exclusivamente na prévia local.

### Galerias na versão publicada

Os WebPs autorizados são montados no pacote de deploy, em `public/media/clinico/`, fora do repositório. O pacote inclui um `src/data/clinical-release.json` preenchido com os pares e fotografias aprovados, que corresponde aos arquivos entregues. Uma implantação feita somente a partir do GitHub contém o retrato institucional e fica com as galerias clínicas ocultas. Use o mesmo pacote aprovado para atualizações que devam manter essas galerias no ar.

## Sistema visual

Azul profundo `#0B2233`, marfim `#F7F3EB`, dourado champagne `#D3B789` e azul ardósia `#6C8492` compõem a base. Títulos serifados, margens fluidas e fios dourados organizam a leitura. Na área de pedidos, os serviços aparecem em grupos, com opções arredondadas e contraste de seleção. O CareMotion entra automaticamente quando aparece na tela, com transição de opacidade entre os quadros. Com movimento reduzido, a imagem fica estática. As âncoras usam uma transição curta que cede ao toque, à roda do mouse ou às teclas de rolagem.

## Validar e preparar a publicação

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

1. Revisar os dados profissionais com a Dra. Tayssa e confirmar o CRO para a identificação antes da publicação. Incluir depoimentos somente com conteúdo e autorização fornecidos.
2. Confirmar autoria e consentimento formal para cada caso e fotografia. Avaliar a divulgação de imagens da criança individualmente, com autorização do representante legal e orientação do CRO-MG. Revisar a adequação do canal, o nome e o registro profissional com o responsável pela publicação. [Resolução CFO 196/2019](https://website.cfo.org.br/wp-content/uploads/2019/01/Resolu%C3%A7%C3%A3o-CFO-196-2019.pdf) · [Orientação do CRO-MG sobre imagens clínicas](https://cromg.org.br/noticias/cro-mg-alerta-e-vedada-a-divulgacao-de-transcurso-de-procedimento/) · [Orientação do CRO-MG sobre imagens de menores](https://cromg.org.br/noticias/cro-mg-alerta-sobre-o-uso-da-imagem-de-pacientes-menores-nas-redes-sociais/)
3. Confirmar se o número informado recebe agendamentos pelo WhatsApp. Até lá, os botões de contato discam o telefone.
4. Quando houver domínio definitivo, definir `SITE_URL` com o endereço HTTPS antes do build. Essa configuração habilita canonical, imagem Open Graph, indexação e sitemap com o endereço real. Manter o modo privado desligado na publicação.
5. Medir LCP, INP e CLS no ambiente definitivo e em dispositivos representativos. Revalidar os links de contato com a equipe.

Veja também [o inventário do acervo](INVENTARIO.md) e [o relatório de auditoria](AUDITORIA.md).
