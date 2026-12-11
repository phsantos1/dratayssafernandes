# Auditoria da prévia local

**10 de dezembro de 2026 · Dra. Tayssa Fernandes · The Art of Care**

## Resultado dos testes

| Área | Resultado observado |
| --- | --- |
| Projeto | Build otimizado do Next.js, TypeScript e ESLint concluídos. O lint passou com limite de zero avisos. |
| Layout | 320, 360, 390, 430, 680, 681, 768, 1024 e 1440 px testados no Chrome. A largura do documento coincidiu com a largura da janela em todos os tamanhos. A partir de 681 px, a hero usa a composição integral. |
| Revisão visual | Abertura desktop e mobile, menu móvel aberto, apresentação, tratamentos, CareMotion, FAQ, contato, chamada final, rodapé e comparador inspecionados. As capturas anexas usam a versão padrão. As capturas que contêm imagens de pacientes ficaram na área de trabalho privada. |
| Navegação e interação | Menu abriu por toque, transferiu foco para a primeira opção, fechou por Escape com retorno do foco e fechou ao selecionar uma seção. FAQ abriu pelo teclado. Âncoras locais apontam para seções existentes. |
| Acessibilidade | Axe executado em 390 e 1440 px com regras WCAG A e AA, sem violações detectadas no estado auditado. Os testes de teclado confirmaram a transferência de foco no menu e o uso das setas no comparador. A revisão é representativa do Chrome nessas condições. |
| CareMotion | Os quadros seguintes carregaram perto da seção. As transições começaram automaticamente ao entrar na tela e o último quadro permaneceu visível. A inspeção mediu opacidade intermediária durante a passagem entre as imagens. O modo de movimento reduzido exibiu somente o primeiro quadro. |
| Rolagem | A navegação por âncora até Tratamentos apresentou posições intermediárias em vez de saltar diretamente ao destino. As transições de seção usam observação de visibilidade e deixam roda do mouse e toque sob controle nativo do navegador. |
| Pedidos | Seleção dos nove serviços, edição da seleção, formulário em duas etapas e validação do telefone conferidos entre 320 e 1440 px. O envio de teste criou um registro privado, e o endpoint rejeitou serviço inválido e uma solicitação de origem externa. O Axe verificou a etapa de contato em 390 e 1440 px. |
| Caminho de agendamento | Cabeçalho, hero, guia e chamadas das demais seções apontam para o próprio formulário. Navegação, foco, fechamento do aviso do WhatsApp e FAQ conferidos em 320, 390, 680, 681, 768, 900, 901 e 1440 px. |
| Comparador | Quatro pares locais abriram na ordem do acervo, com posição inicial de 50% ao trocar de caso. Arraste por mouse e toque e ajuste por teclado confirmados. Os recortes aproximam a posição do sorriso. As diferenças originais de pose e perspectiva permanecem visíveis. |
| Falhas simuladas | Ao bloquear o segundo quadro do CareMotion, o primeiro continuou disponível. Ao bloquear uma foto do comparador, a interface mostrou uma mensagem e permitiu trocar para outro caso normalmente. |
| SEO local | H1 único, idioma pt-BR, título, descrição, favicon, Open Graph e JSON-LD do tipo Dentist. Robots bloqueia indexação local. O sitemap responde com lista vazia até que o domínio definitivo seja configurado. |
| Contato | Destinos do telefone, Instagram e Maps conferidos no navegador. A ligação depende do aplicativo de telefonia do dispositivo. A disponibilidade do Instagram após redirecionamentos depende do serviço. O botão com o rótulo do WhatsApp abre um aviso com a opção de ligar. |
| Privacidade | A versão padrão recebeu 404 para URLs de imagens clínicas e institucionais. A versão privada respondeu com cache desabilitado e rejeitou solicitações de origem cruzada e cabeçalho de encaminhamento externo no teste. Nenhuma requisição externa saiu durante a leitura da página padrão. |

## Desempenho local

Medição da versão da hero anterior ao novo formulário, com uma navegação de cache novo por largura no Chrome sem limitação de rede. Os números não representam o ambiente definitivo.

| Janela | LCP | Soma dos deslocamentos sem interação |
| --- | ---: | ---: |
| 390 × 844 px | 0,56 s | 0,020 |
| 1440 × 900 px | 0,28 s | < 0,001 |

A hero integral usa WebP sem perdas de aproximadamente 1,45 MB para preservar cada pixel da arte. O retrato para celular tem variantes de aproximadamente 50 e 86 KB. O CareMotion carrega o primeiro quadro com prioridade baixa e busca os seguintes perto da seção ou quando o visitante aciona um controle. A medição de INP em uso real está pendente.

## Decisões editoriais

- No desktop, a abertura usa `00-hero-referencia.png` integralmente, com botões interativos posicionados sobre a arte. A captura em 1672 × 941 coincidiu pixel a pixel com o arquivo fornecido. No celular, o retrato é recortado e a tipografia em degradê e os botões são renderizados em HTML e CSS.
- A seção de atendimento organiza os nove serviços informados em rotinas de cuidado, reabilitação e alinhamento, e necessidades de avaliação. O pedido registra a seleção e os dados mínimos de contato em uma pasta privada.
- A prévia local usa a foto com uma paciente na apresentação da Dra. Tayssa e as fotos com a família e a criança na seção de experiência. As três fotos seguem o mesmo acesso privado dos comparativos.
- A pesquisa de referência orientou o tom editorial, as chamadas de agendamento, a organização do contato e a posição do FAQ. [NUYU e Dentopia](https://www.dentopia.marketing/portfolio/nuyu-dental) · [Tend Dental](https://www.hellotend.com/) · [Olive Dentistry](https://dentistgulfton.com/) · [Whitestown Dental Arts](https://whitestown-dentist.com/)

## Evidências e próximos passos

- [Captura da abertura desktop](previa-desktop.png) e [captura da abertura mobile](previa-mobile.png).
- [Guia de agendamento](como-agendar.png), [área de atendimento no desktop](atendimento-desktop.png) e [área de atendimento no celular](atendimento-mobile.png).
- [Inventário das 25 imagens](INVENTARIO.md).
- [Execução, edição e pendências de publicação](README.md).

## Ilustração da área de atendimento

Imagem gerada com a ferramenta de geração integrada e otimizada em WebP. A composição é ilustrativa. [Arquivo utilizado no site](public/media/atendimento-porcelana.webp)

> Use case: ads-marketing. Asset type: editorial photograph for the left picture of a boutique Brazilian dental website’s service request section. Photorealistic close-up still life of an ivory porcelain dental shade guide, four naturally tooth-shaped ceramic tabs on satin-gold stems resting on a deep midnight-blue sculptural cloth. A small oblique mirror-like gold reflection on one side, refined restrained composition, royal navy and warm white with a small champagne highlight. Architectural curved light across the cloth, tactile materials, shallow depth of field, museum-quality macro photo with a purposeful diagonal. Landscape 3:2, composition centered-right and light across the upper parts of the subject, dark edges that blend into #0b2233. No people, no mouths, no logo, no typography, no numbers, no diagram, no visible medical procedure, no extra props.
