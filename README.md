<div align="center">
  <img src="public/lg-barber-logo.png" alt="LG Barber — Luan Guilherme" width="300" />

  <h1>LG Barber</h1>
  <p>Site da barbearia de Luan Guilherme com solicitação de horários pelo WhatsApp.</p>
  <p><strong>Next.js · TypeScript · CSS</strong></p>
</div>

## Como funciona

**Escolher serviço → sugerir data e horário → enviar pelo WhatsApp → aguardar a confirmação do Luan**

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
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000) ou o endereço exibido no terminal. Para testar o encaminhamento ao WhatsApp, copie o [arquivo de exemplo](.env.example) para `.env.local` e preencha o número de atendimento. Se o arquivo já existir, edite-o diretamente.

| Variável | Como configurar |
| --- | --- |
| `NEXT_PUBLIC_BARBER_WHATSAPP` | Número oficial em dígitos, com `55`, DDD e telefone. É um contato público e a build de produção exige um valor no formato válido. |
| `SITE_URL` | Endereço público em HTTPS, sem caminho, parâmetros ou fragmento. Pode ficar vazio em desenvolvimento e em prévias. Sem uma origem válida, o site fica com `noindex` e o sitemap fica vazio. |

Reinicie o servidor de desenvolvimento após editar `.env.local`. Em produção, uma mudança no WhatsApp exige uma nova build.

## Onde editar

| Arquivo | Responsabilidade |
| --- | --- |
| [`lib/config.ts`](lib/config.ts) | Marca, contatos, apresentação, serviços e preços |
| [`lib/booking.ts`](lib/booking.ts) | Fuso, datas válidas, dias de fechamento e horários sugeridos |
| [`components/barber-app.tsx`](components/barber-app.tsx) | Interface, navegação e formulário de solicitação |
| [`app/globals.css`](app/globals.css) | Identidade visual, responsividade e animações |
| [`lib/whatsapp.ts`](lib/whatsapp.ts) | Validação do número e geração do link |
| [`tests/booking.test.mjs`](tests/booking.test.mjs) | Testes automatizados de agendamento e WhatsApp |

## Verificar antes de publicar

```powershell
npm run lint
npm run typecheck
npm test
npm audit
npm run build
```

Depois da build, `npm start` serve a versão de produção localmente. No navegador, percorra **Serviços → Agendar → WhatsApp** em desktop e celular. Confira a pré-seleção do serviço, o bloqueio de horários passados, o link alternativo e a mensagem pronta. Use dados fictícios e encerre o teste antes de tocar em **Enviar**.

### Checklist de publicação

- [ ] Confirmar com o Luan o WhatsApp oficial, o catálogo, os valores, as durações e o expediente, incluindo pausas e folgas.
- [ ] Validar endereço, Instagram, apresentação e autorização de uso da foto. Ativar `catalogConfirmed` somente após confirmar preços e durações.
- [ ] Configurar o WhatsApp na hospedagem e validar uma prévia com `SITE_URL` vazio.
- [ ] Configurar `SITE_URL` com o endereço definitivo e verificar as quatro páginas, os links canônicos, `/robots.txt`, `/sitemap.xml` e o favicon.
- [ ] Repetir o fluxo de agendamento no Safari de um iPhone e guardar a última versão funcional para eventual reversão.