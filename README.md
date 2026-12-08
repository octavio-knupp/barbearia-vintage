# Site para barbearia

Modelo responsivo de portfólio e pronta entrega com catálogo e formulário de solicitação de horários.

## Tecnologias utilizadas

| Tecnologia | Como foi usada |
| --- | --- |
| **Next.js 16 (App Router)** | Organiza as páginas na pasta `app/`, gera os metadados e o sitemap e produz a build do site. |
| **React 19** | Monta a interface em componentes e controla as interações do formulário, como a seleção de serviço, data e horário. |
| **TypeScript** | Define os tipos dos serviços e dos dados do formulário e ajuda a verificar o código das regras de agendamento. |
| **CSS e SVG** | O CSS define o layout responsivo, o movimento dos tubos do letreiro e o respeito à preferência por movimento reduzido. O SVG desenha o letreiro e o ícone do site. |
| **Lucide React** | Fornece os ícones da navegação, do calendário e dos botões. |
| **Node.js e npm** | Executam o projeto localmente, gerenciam as dependências e rodam os scripts de build e de verificação. |
| **ESLint e `node:test`** | O ESLint analisa o código. Os testes do Node.js verificam as regras de datas e horários e a geração do link do WhatsApp. |

O agendamento monta um link `wa.me` com a mensagem preenchida. Em modo demonstrativo, o site exibe essa mesma mensagem no formulário. Quando configurado, o mapa é incorporado do Google Maps. O projeto funciona sem banco de dados.

## Como funciona

Na demonstração, escolha um serviço, uma data e um horário para visualizar a mensagem que seria enviada. Com o WhatsApp oficial configurado, o formulário abre a conversa com a mensagem pronta.

O formulário usa o fuso de São Paulo (`America/Sao_Paulo`), impede a escolha de horários passados e abre o WhatsApp com a mensagem pronta. Também oferece um link alternativo para abrir a conversa manualmente.

> **O horário depende da confirmação do barbeiro.** Os horários exibidos são sugestões. A versão atual não consulta disponibilidade em tempo real nem guarda reservas.

| Página | Rota | O que oferece |
| --- | --- | --- |
| Início | `/` | Apresentação da barbearia e acesso ao agendamento |
| Agendar | `/agendar` | Serviço, data, horário, nome e encaminhamento ao WhatsApp |
| Serviços | `/servicos` | Catálogo com atalho para agendar o serviço escolhido |
| Perfil | `/perfil` | Orientações para clientes sobre os pedidos |

A interface é responsiva e tem animações inspiradas nos postes de barbearia, com suporte à preferência de movimento reduzido.

## Rodar localmente

Use **Node.js 22.18 ou superior** e npm. Abra o terminal na pasta que contém `package.json` e execute:

```powershell
npm.cmd ci
npm.cmd run dev
```

Abra [localhost:3000](http://localhost:3000) ou o endereço exibido no terminal. Para testar o encaminhamento ao WhatsApp, copie o [arquivo de exemplo](.env.example) para `.env.local` e preencha o número de atendimento. Se o arquivo já existir, edite-o diretamente.

| Variável | Como configurar |
| --- | --- |
| `NEXT_PUBLIC_BARBER_WHATSAPP` | Número oficial em dígitos, com `55`, DDD e telefone. Deixe vazio para usar o modo demonstrativo, inclusive em produção. |
| `SITE_URL` | Endereço público em HTTPS, sem caminho, parâmetros ou fragmento. Pode ficar vazio em desenvolvimento e em prévias. Sem uma origem válida, o site fica com `noindex` e o sitemap fica vazio. |

Reinicie o servidor de desenvolvimento após editar `.env.local`. Em produção, uma mudança no WhatsApp exige uma nova build.

## Onde editar

| Arquivo | Responsabilidade |
| --- | --- |
| [`lib/config.ts`](lib/config.ts) | Nome, história, endereço, redes sociais, serviços e preços |
| [`lib/booking.ts`](lib/booking.ts) | Fuso, datas válidas, dias de fechamento e horários sugeridos |
| [`components/barber-app.tsx`](components/barber-app.tsx) | Interface, navegação e formulário de solicitação |
| [`app/globals.css`](app/globals.css) | Identidade visual, responsividade e animações |
| [`lib/whatsapp.ts`](lib/whatsapp.ts) | Validação do número e geração do link |
| [`tests/booking.test.mjs`](tests/booking.test.mjs) | Testes automatizados de agendamento e WhatsApp |

### Mapa da barbearia

Preencha `BRAND.address` com o endereço completo em [`lib/config.ts`](lib/config.ts). No Google Maps, abra o ponto correto e vá em **Compartilhar → Incorporar um mapa → Copiar HTML**. Cole apenas a URL do atributo `src` em `BRAND.mapEmbedUrl` e atualize `BRAND.mapCoordinates` com as coordenadas do novo ponto, ou deixe esse campo vazio para traçar a rota pelo endereço.

Com o endereço preenchido, a home exibe a opção de traçar rota. Com a URL de incorporação, também exibe o mapa.

## Verificar antes de publicar

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd audit
npm.cmd run build
```

Depois da build, `npm.cmd start` serve a versão de produção localmente. No navegador, percorra **Serviços → Agendar** em desktop e celular. Na demonstração, confira a prévia da mensagem. Com o contato oficial configurado, teste o encaminhamento ao WhatsApp. Confira a pré-seleção do serviço, o bloqueio de horários passados, o link alternativo e a mensagem pronta. Use dados fictícios e encerre o teste antes de tocar em **Enviar**.

### Checklist de publicação

- [ ] Confirmar com a nova barbearia o WhatsApp oficial, o catálogo, os valores, as durações e o expediente, incluindo pausas e folgas.
- [ ] Definir a marca e validar endereço e Instagram. Ativar `catalogConfirmed` somente após confirmar preços e durações.
- [ ] Configurar o WhatsApp na hospedagem e validar uma prévia com `SITE_URL` vazio.
- [ ] Configurar `SITE_URL` com o endereço definitivo e verificar as quatro páginas, os links canônicos, `/robots.txt`, `/sitemap.xml` e o favicon.
- [ ] Repetir o fluxo de agendamento no Safari de um iPhone e guardar a última versão funcional para eventual reversão.