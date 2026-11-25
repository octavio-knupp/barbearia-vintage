# LG Barber

Site em Next.js e TypeScript para a barbearia de Luan Guilherme. As páginas incluem Início (`/`), Agendar (`/agendar`), Serviços (`/servicos`) e Perfil (`/perfil`).

O cliente escolhe um serviço, informa o nome e sugere uma data e um horário no fuso de **São Paulo** (`America/Sao_Paulo`). O formulário prepara uma mensagem para o cliente enviar pelo WhatsApp, com um link alternativo para continuar caso a abertura automática não funcione. **O horário depende da confirmação do barbeiro pelo WhatsApp.** Os horários da tela são sugestões estáticas. O site não consulta vagas, bloqueia conflitos ou guarda reservas.

## Desenvolvimento local

Use Node.js 22.18 ou superior e npm. No PowerShell, execute:

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Em macOS ou Linux, use `cp .env.example .env.local` no lugar de `Copy-Item`. Se já houver um `.env.local`, edite-o diretamente. Acesse [http://localhost:3000](http://localhost:3000).

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_BARBER_WHATSAPP` | Obrigatória na compilação de produção. Informe o número brasileiro de atendimento confirmado pelo proprietário, com DDI `55`, DDD de dois dígitos e número de oito ou nove dígitos. Use somente dígitos. Este é um contato público, incluído no código entregue ao navegador. |
| `SITE_URL` | Origem pública definitiva, com `https://` e sem caminho, parâmetros ou fragmento. Pode ficar vazia em desenvolvimento e em prévias. Sem uma origem válida, a aplicação omite URLs canônicas, solicita que robôs não indexem o site e gera um sitemap vazio. |

Reinicie o servidor de desenvolvimento após editar `.env.local`. Para mudar o telefone em produção, gere uma nova build com o valor atualizado. O projeto verifica o formato do número. Valide também com o proprietário se o número pertence ao atendimento da barbearia.

## Verificações

Com as dependências instaladas, execute:

```sh
npm run lint
npm run typecheck
npm test
npm audit
npm run build
npm start
```

A última etapa serve a build produzida localmente. Para verificar o WhatsApp sem enviar mensagens, preencha o formulário com dados fictícios, confira o número de destino e a mensagem pré-preenchida e encerre o teste antes de tocar em **Enviar** no WhatsApp.

Os testes automatizados cobrem as regras de agendamento e a configuração do WhatsApp. No navegador, verifique a navegação entre as quatro páginas, a pré-seleção por `?servico=`, o bloqueio de horários passados, o link alternativo e a confirmação manual. Faça uma passagem em desktop e no Safari de um iPhone, com atenção ao seletor de data, à navegação fixa e ao teclado.

## Dados comerciais pendentes

Confirme com o proprietário antes da publicação:

- Número oficial de atendimento no WhatsApp.
- Serviços oferecidos, valores e duração de cada atendimento.
- Dias e horários de funcionamento, folgas e pausas durante o expediente.
- Endereço, Instagram, texto de apresentação e autorização de uso da foto.
- Domínio público definitivo.

Use `lib/config.ts` para marca, contato, serviços e bio. Ajuste sugestões, dias de fechamento e janela de datas em `lib/booking.ts`. Marque `catalogConfirmed` apenas depois de validar preços e durações. Os valores, durações e horários existentes são provisórios. A identidade visual está em `app/globals.css`, `public/lg-barber-logo.png` e `public/images/luan-guilherme.jpg`.

## Publicação e reversão

1. Confirme os dados comerciais e configure `NEXT_PUBLIC_BARBER_WHATSAPP` e `SITE_URL` no ambiente de produção do provedor.
2. Valide a versão em uma prévia, sem `SITE_URL`, antes de publicar no domínio definitivo.
3. No domínio público, confirme as quatro rotas, os links canônicos, `/robots.txt`, `/sitemap.xml` e o favicon. Teste o caminho Serviços → Agendar → WhatsApp em um celular, encerrando o teste antes do envio.
4. Guarde a versão anterior. Se surgir uma regressão que impeça os pedidos, reaplique a última build funcional no provedor e confirme novamente o destino do WhatsApp no domínio publicado.
