# App do emoji diário — especificação do MVP

|  |  |  |
| --- | --- | --- |
|  |  |  |
|  |  |  |

Dec 11, 2026 · @Pedro Poglio

Web app instalável (PWA) para iPhone e Android, com referência no BeReal: um emoji por dia, igual para todos, e uma fotografia por pessoa. Nome provisório: \[nome do app\], a definir.

## Como o app funciona

Todo dia, num horário surpresa entre 9h e 21h, todos recebem o mesmo emoji ao mesmo tempo. Quem publica em até 10 minutos está no prazo; depois disso ainda pode publicar até 23h59, marcado como atrasado.

1. O emoji do dia é liberado e chega como notificação.
2. A pessoa interpreta livremente: fotografa na hora ou escolhe uma foto da galeria.
3. Publica uma fotografia, só uma por dia.
4. Ao publicar, o feed dos amigos daquele dia é desbloqueado.
5. Amigos dão uma temperatura de 0 a 100° para o quanto a foto traduz o emoji. A média de cada foto forma o ranking do dia. Não há comentários nem seguidores.
6. A foto entra no calendário do perfil, visível para os amigos.

O dia vai de 00h00 a 23h59 no horário de Brasília (America/Sao\_Paulo).

## Decisões fechadas

As questões pendentes do brainstorm ficam resolvidas assim para o MVP. Nome, logo e cor de destaque continuam em aberto (ver Fora do MVP).

| Questão | Decisão |
| --- | --- |
| Plataforma | Web app instalável (PWA) para iPhone e Android, hospedado na Vercel. App de loja fica para depois. |
| Horário do emoji | Aleatório entre 9h e 21h, sorteado pelo servidor, igual para todos. |
| Prazo | 10 minutos no prazo. Depois disso publica até 23h59, marcado como atrasado, com o tempo de atraso. |
| Origem da foto | Câmera na hora ou galeria. Foto da galeria leva uma marca d'água pequena no canto e disputa o ranking normalmente. |
| Quantidade | Uma foto por pessoa por dia. Pode apagar e publicar de novo no mesmo dia; vale o horário da nova publicação. |
| Quem ainda não publicou | Não vê as fotos do dia, só quantos amigos já publicaram. No feed aparece "3 amigos ainda não publicaram", sem nomes. |
| Dia sem publicação | Nada acontece. O dia aparece vazio no calendário, só com o emoji apagado. |
| Dias passados | O bloqueio vale só para o dia de hoje. Fotos de dias anteriores ficam visíveis no calendário dos amigos. |
| Interação | Termômetro de 0 a 100° em cada foto, no lugar das reações com emoji. Voto definitivo e aberto: depois de votar, a pessoa vê quem deu cada temperatura. |
| Ranking | Diário, pela temperatura média de cada foto, entre a pessoa e os amigos dela. Fecha às 23h59. |
| Adicionar amigos | Busca por @usuário e link de convite. Sem acesso aos contatos do celular. |
| Histórico | Amigos aceitos veem o calendário. Quem não é amigo vê só nome, @ e foto de perfil. |
| Remover e bloquear | Os dois entram no MVP. |
| Tema | Só escuro. |
| Filtros analógicos | Fora do MVP. |
| Backend | Supabase confirmado: login, banco de dados e armazenamento das fotos. |
| Compressão | Lado maior com 1440 px, JPEG qualidade 0,8, alvo de até 400 KB. Miniatura de 320 px para o calendário. Metadados apagados, incluindo localização. |
| Lançamento | Teste fechado: o link do app circula só entre os amigos do grupo. |

Os números de compressão da seção 10 do brainstorm não vieram no arquivo; os acima são uma proposta e podem ser trocados.

## Navegação e telas

O feed é a tela principal e não há barra de abas embaixo, como no BeReal. Uma barra fixa no topo leva às outras áreas:

- Esquerda: ícone de pessoas, abre Amigos (com um ponto quando há pedido novo).
- Centro: nome do app e, depois que o emoji sai, o emoji do dia.
- Direita: foto de perfil em círculo, abre Meu perfil.
- Embaixo, flutuando: botão grande de câmera, só enquanto a pessoa não publicou no dia.

&#91;embedded content: mapa de telas · 13 telas, o feed no centro\]

Quem entra pela primeira vez passa por boas-vindas, login, perfil e permissões. Depois disso, toda tela sai do feed e volta para ele.

| Tela | Para que serve |
| --- | --- |
| Boas-vindas | Explica a regra em uma frase e leva ao login. |
| Login | E-mail e senha. No teste fechado, sem e-mail de confirmação. |
| Criar perfil | Nome, @usuário e foto de perfil. Obrigatório antes de entrar no app. |
| Permissões | Ativar notificações. No iPhone, mostra como adicionar o app à Tela de Início, que é exigência da Apple para receber notificação. |
| Feed | Tela principal, com três estados ao longo do dia (ver Feed). |
| Câmera | Fotografar ou escolher da galeria, revisar e publicar. |
| Foto aberta | Foto em tela cheia com o termômetro. |
| Ranking | Ranking do dia: posição, nome, miniatura e temperatura de cada foto. Abre pela faixa no topo do feed. |
| Amigos | Três abas: Amigos, Pedidos e Adicionar. |
| Meu perfil | Foto, nome, @, bio e calendário. |
| Perfil de amigo | O mesmo layout, sem editar, com opções de remover e bloquear. |
| Dia do calendário | A foto de um dia, com o emoji, o horário, a temperatura final e a posição no ranking. |
| Configurações | Editar perfil, notificações, sons e vibração, sair e excluir conta. |

## Feed

O feed muda de estado ao longo do dia, e as fotos dos amigos só aparecem depois que a pessoa publica a sua.

| Estado | Quando | O que aparece |
| --- | --- | --- |
| Aguardando | De 00h até o emoji sair | "O emoji de hoje ainda não chegou", o pódio final de ontem e, abaixo, o feed de ontem, se a pessoa publicou ontem. |
| Bloqueado | Emoji saiu e a pessoa não publicou | Emoji grande no topo, contagem regressiva de 10 minutos (depois vira "atrasado"), botão Fotografar e o feed borrado com "8 amigos já publicaram". |
| Aberto | Depois de publicar | Faixa "Ranking de hoje" com o top 3 e o aviso "faltam 3 fotos para avaliar". Abaixo, a própria foto pequena e as fotos dos amigos, da mais recente para a mais antiga. No fim, "3 amigos ainda não publicaram". |

Cada card de foto, de cima para baixo:

1. Linha do autor: foto de perfil de 32 px, nome, horário ("14:32" ou "atrasado 1h20") e menu ⋯.
2. A foto em 3:4, na largura da tela, cantos de 12 px. Foto da galeria leva uma marca d'água pequena no canto.
3. O termômetro da foto (ver Termômetro e ranking).

Puxar a tela para baixo atualiza o feed.

## Termômetro e ranking

Cada foto tem um termômetro de 0 a 100°. Os amigos arrastam para dizer o quanto a foto traduz o emoji do dia, e a média de cada foto forma o ranking do dia. É o que faz a pessoa pensar a foto em vez de postar qualquer coisa.

**Votar na foto de um amigo:**

1. O termômetro fica embaixo da foto, com o 🔥 como alça, como o controle deslizante de emoji dos stories do Instagram. Antes do voto, não mostra nada dos outros, só a pergunta "Quão quente essa foto está para o emoji?".
2. Ao arrastar, o 🔥 cresce e o número em graus acompanha o dedo. A cada 10°, um tique de som e vibração, cada um mais agudo que o anterior.
3. Ao soltar, um estalo de dedos fecha o voto. O voto é definitivo e não pode ser mudado.
4. Só então o termômetro mostra a média e a foto de perfil de cada amigo que votou, posicionada na temperatura que ele deu.

**Na própria foto:**

- O termômetro mostra a média e um círculo para cada voto recebido, na temperatura dada.
- O rosto de quem votou fica borrado até a pessoa avaliar a foto desse amigo. Avaliou, o rosto aparece.
- Tocar num círculo borrado mostra: "Avalie as fotos de hoje para descobrir quem foi".

Isso faz todo mundo avaliar todo mundo sem obrigar ninguém. Como o voto é definitivo, ninguém consegue descobrir quem deu nota baixa e depois mudar o próprio voto para se vingar.

**Regras do voto:**

- Ninguém vota na própria foto.
- Só vota quem publicou no dia, que é a mesma regra que libera o feed.
- Os votos valem até 23h59 do dia da foto.
- Fotos da galeria disputam normalmente, com a marca d'água.

**Ranking do dia:**

- Ordena as fotos do dia pela temperatura média. A foto entra no ranking com pelo menos 2 votos. Em caso de empate, ganha quem publicou primeiro.
- Cada pessoa vê o ranking do seu círculo: ela e os amigos dela.
- A faixa "Ranking de hoje" no topo do feed mostra o top 3. Tocar nela abre a tela Ranking: posição, foto de perfil, nome, miniatura da foto, temperatura e número de votos.
- O ranking fecha às 23h59. Na manhã seguinte, até o emoji novo sair, o feed mostra o pódio de ontem.
- No calendário, a tela de cada dia mostra a temperatura final e a posição da pessoa.

**Som e vibração:**

- Referências: o foguinho do Instagram para o gesto, e os sons de encaixe dos controles do Nintendo Switch para o som: curtos, secos e satisfatórios, quase ASMR.
- Os sons são originais, não copiados de nenhum app. No MVP, o próprio app gera os sons (Web Audio), sem arquivos. Depois dá para trocar por gravações próprias, como um estalo de dedo de verdade.
- O conjunto tem quatro sons: tique ao arrastar (subindo de tom com a temperatura), estalo ao soltar o voto, clique do obturador e um som curto no desbloqueio do feed.
- No Android, a vibração funciona. No iPhone, um web app não consegue vibrar: a Apple não libera vibração para sites, e o truque que existia parou de funcionar no iOS 26.5. No iPhone, o som segura a sensação. Vibração de verdade no iPhone só numa versão de loja.
- Em Configurações, a opção "Sons e vibração" vem ligada. No iPhone, com o modo silencioso ligado, o som pode não tocar.

## Câmera e publicação

A câmera abre em tela cheia, fundo preto, com o emoji do dia sempre visível no topo.

- Visor em 3:4. Embaixo: miniatura da galeria à esquerda, obturador no centro, trocar câmera (traseira ou frontal) à direita.
- Flash ou lanterna só aparece se o aparelho suportar.
- Depois de capturar ou escolher da galeria: prévia em tela cheia com "Refazer" e "Publicar".
- Foto da galeria recebe recorte central automático para 3:4.
- Sem legenda no MVP: a fotografia fala sozinha.

Ao tocar em Publicar, o próprio celular prepara a imagem antes de enviar, o que economiza armazenamento e internet:

1. Redimensiona para 1440 px no lado maior e salva em JPEG qualidade 0,8.
2. Gera a miniatura de 320 px para o calendário.
3. Apaga os metadados da foto, incluindo a localização.
4. Envia as duas imagens com barra de progresso. Se a conexão cair, tenta de novo sem perder a foto.
5. Desbloqueia o feed com uma transição curta, o desfoque sumindo em 300 ms.

Na parte técnica, a câmera usa a câmera do navegador (getUserMedia, exige HTTPS). Se o navegador negar, cai no seletor nativo do celular.

## Perfil e calendário

O perfil tem só identidade e calendário: sem número de amigos, sequência de dias ou qualquer outra métrica.

**Criar perfil** (no cadastro, obrigatório):

| Campo | Regra |
| --- | --- |
| Nome | Até 30 caracteres. |
| @usuário | Único, 3 a 20 caracteres: letras minúsculas, números, ponto e \_. Verifica se está livre enquanto a pessoa digita. |
| Foto de perfil | Câmera ou galeria, recorte quadrado com ajuste por arrastar, salva em 512 px, exibida em círculo. Sem foto, mostra a inicial do nome. |
| Bio | Opcional, até 80 caracteres. |

**Meu perfil**, de cima para baixo:

1. Foto de perfil de 96 px, nome, @ e bio. Botão "Editar perfil" e ícone de engrenagem para Configurações.
2. Calendário do mês atual. Deslizar para o lado mostra os meses anteriores.

**O calendário** é uma grade de 7 colunas (D S T Q Q S S), com o nome do mês e setas no topo. Cada dia é um quadrado de cantos arredondados:

- Dia com foto: a miniatura da foto, com o emoji do dia pequeno no canto.
- Dia sem foto: só o emoji do dia, apagado (30% de opacidade).
- Hoje: contorno na cor de destaque.
- Dias futuros e anteriores ao cadastro: vazios.

Tocar num dia com foto abre a tela do dia: foto grande, emoji, horário (com "atrasado", se for o caso), temperatura final e posição no ranking.

**Perfil de amigo** usa o mesmo layout, sem botão de editar. O menu ⋯ tem Remover amigo e Bloquear. Quem não é amigo vê só foto, nome, @ e o botão "Adicionar".

## Amigos e privacidade

Amizade é mútua (pedido e aceite) e todas as regras de quem vê o quê ficam garantidas no servidor, não só escondidas na tela.

A tela Amigos tem três abas:

- **Amigos:** lista com foto, nome e @. Tocar abre o perfil.
- **Pedidos:** recebidos, com Aceitar e Recusar; enviados, com Cancelar.
- **Adicionar:** busca por @usuário e o botão "Compartilhar convite", que abre o compartilhamento nativo do celular (WhatsApp, Instagram etc.).

O link de convite tem o formato `[domínio]/convite/[usuario]`. Quem abre sem conta faz o cadastro e já sai com o pedido de amizade enviado para quem convidou. Quem já tem conta vê o perfil e o botão "Adicionar".

Regras de privacidade:

1. Fotos ficam em armazenamento privado. Nenhuma foto tem link público.
2. A foto de hoje de um amigo só abre para quem também publicou hoje, mesmo por link direto.
3. Fotos de dias anteriores abrem só para amigos aceitos.
4. Bloquear desfaz a amizade, esconde as duas pessoas uma da outra na busca e impede novos pedidos.
5. Excluir conta apaga perfil, fotos, votos e amizades de vez.

Os votos do termômetro são abertos: quem já votou numa foto vê quem deu cada temperatura. O dono da foto vê o rosto de quem votou depois de avaliar a foto dessa pessoa.

## Identidade visual

Interface preta, quase sem cor, para a fotografia ser o único elemento forte da tela. Tudo fica em variáveis únicas no código, para trocar cor e fonte num lugar só quando a identidade for definida.

| Elemento | Valor no MVP |
| --- | --- |
| Fundo | #000000 |
| Superfícies (cards, barras, campos) | #121212, borda #262626 |
| Texto principal | #FFFFFF |
| Texto secundário | #8A8A8A |
| Cor de destaque | Uma só, a definir. Provisória: #FFFFFF |
| Tipografia | Inter, ou a fonte do sistema. Nome do app em peso 700, resto 400 e 600 |
| Emojis | Os nativos do celular. 64 px no topo do feed e na câmera |
| Ícones | Traço fino, conjunto Lucide |
| Cantos | 12 px nas fotos e cards; círculo nas fotos de perfil |
| Base de tela | Celular de 390 px de largura; no computador, coluna central de 480 px |

Sem sombras, gradientes ou animações decorativas. A única animação com destaque é o desbloqueio do feed.

## Banco de dados e regras de acesso

Oito tabelas no Postgres do Supabase, todas com Row Level Security (RLS) ligada. As regras de acesso abaixo são a parte mais importante: é aqui que o bloqueio do feed vira real.

| Tabela | Campos principais | Quem pode ler e escrever |
| --- | --- | --- |
| profiles | id (= usuário do login), username único, display\_name, avatar\_path, bio, created\_at | Qualquer usuário logado lê nome, @ e foto. Só o dono edita. |
| friendships | user\_a, user\_b, requested\_by, status (pending ou accepted), created\_at | Só as duas pessoas envolvidas leem. Só quem recebeu aceita. Qualquer uma das duas desfaz. |
| blocks | blocker\_id, blocked\_id, created\_at | Só quem bloqueou lê e apaga. |
| emoji\_pool | emoji, active | Só o servidor. É a lista de emojis que o Pedro cura pelo painel do Supabase. |
| daily\_prompts | day (data, chave), emoji, drop\_at (horário sorteado), notified\_at | Todos leem, mas só as linhas com drop\_at já passado. O emoji não vaza antes da hora. |
| posts | id, user\_id, day, image\_path, thumb\_path, source (camera ou galeria), created\_at; único por user\_id + day | O dono sempre. Amigo aceito lê: o dia de hoje só se também publicou hoje; dias anteriores, sempre. |
| votes | post\_id, voter\_id, temperature (0 a 100), created\_at; único por post\_id + voter\_id | Ninguém lê a tabela direto, só pelas funções abaixo. Cada um cria o próprio voto, que não pode ser editado nem apagado, e nunca na própria foto. |
| push\_subscriptions | user\_id, endpoint, p256dh, auth, created\_at | Só o dono. |

O atraso não é gravado: é a diferença entre created\_at do post e drop\_at do dia. Acima de 10 minutos, aparece como atrasado.

Armazenamento:

- Bucket privado `photos`, caminho `{user_id}/{day}/{post_id}.jpg` e `{post_id}_thumb.jpg`. As políticas do bucket repetem a regra da tabela posts; o app abre as fotos por URL assinada de curta duração.
- Bucket `avatars` com leitura para usuários logados.
- Funções SQL de apoio usadas nas regras: `is_friend(a, b)`, `has_posted(user, day)` e `is_blocked(a, b)`.

Funções do termômetro, que o app usa no lugar de ler a tabela votes:

- `post_votes(post_id)`: devolve os votos de uma foto só para quem já votou nela. Para o dono, devolve todos, com voter\_id vazio nos votos de quem ele ainda não avaliou.
- `daily_ranking(day)`: devolve o ranking do dia no círculo de quem chama (ele e os amigos), com média, número de votos e posição.

## Stack e arquitetura

Um repositório só, com o app em Next.js na Vercel e todo o backend no Supabase, dentro dos planos gratuitos.

| Camada | Escolha | Observação |
| --- | --- | --- |
| Código | GitHub, repositório privado novo na conta pedro-poglio | Deploy automático na Vercel a cada push na main. |
| App | Next.js (App Router), TypeScript, Tailwind | Mobile-first. |
| PWA | Manifest e service worker | Ícone na tela inicial, tela cheia, notificações e cache das fotos já vistas. |
| Login | Supabase Auth, e-mail e senha | Confirmação de e-mail desligada: o envio padrão do Supabase só entrega para membros da equipe do projeto. |
| Dados | Supabase Postgres com RLS | Migrações SQL versionadas em `supabase/migrations`. |
| Fotos | Supabase Storage | Compressão feita no celular antes do envio. |
| Emoji do dia | pg\_cron no Supabase | 00h01: sorteia o emoji (sem repetir nos últimos 30 dias) e o horário entre 9h e 21h. |
| Notificação | pg\_cron a cada minuto chama uma rota do app (`/api/push/daily`, protegida por chave) | A rota manda Web Push com chaves VAPID (biblioteca web-push) e marca notified\_at. |

O sorteio e o disparo ficam no Supabase porque o cron da Vercel no plano gratuito roda no máximo uma vez por dia e com até uma hora de variação ([Vercel](https://vercel.com/docs/cron-jobs/usage-and-pricing)). No iPhone, a notificação só chega com o app adicionado à Tela de Início (iOS 16.4 ou mais novo).

Limites do plano gratuito do Supabase: 1 GB de arquivos, 500 MB de banco, 5 GB de tráfego de saída por mês, e o projeto pausa depois de uma semana sem uso ([Supabase](https://supabase.com/pricing)). Com cerca de 0,45 MB por publicação (foto e miniatura), 1 GB guarda umas 2.200 fotos: 15 pessoas por cerca de 5 meses. O tráfego aperta primeiro: com 15 amigos que se veem entre si, são cerca de 2,7 GB por mês só de fotos, por isso o cache no service worker.

## Ordem de construção

Nove etapas, cada uma testada e com commit antes da próxima. As etapas 0 a 7 cabem num dia de trabalho; a notificação (8) é a mais arriscada no iPhone e pode ficar para o dia seguinte sem travar o teste.

0. **Base:** Next.js, Tailwind, PWA e cliente do Supabase; deploy vazio na Vercel.
   - Pronto quando: o link abre no celular e o app instala na tela inicial.
1. **Login e perfil:** e-mail e senha, criar perfil com @ e foto, editar perfil, sair.
   - Pronto quando: dá para criar conta, sair, entrar de novo e trocar a foto.
2. **Amigos:** busca, pedidos, aceitar, recusar, remover, bloquear e link de convite.
   - Pronto quando: duas contas viram amigas pelo link de convite.
3. **Emoji do dia:** tabelas emoji\_pool e daily\_prompts, sorteio diário e estado Aguardando do feed.
   - Pronto quando: o emoji aparece no horário sorteado. Para testar, dá para forçar um drop\_at pelo painel do Supabase.
4. **Câmera e publicação:** câmera, galeria, recorte 3:4, compressão, miniatura e envio.
   - Pronto quando: a foto publicada tem menos de 500 KB e não carrega localização.
5. **Feed com bloqueio:** estados Bloqueado e Aberto, regras no servidor, selo de atraso.
   - Pronto quando: uma conta que não publicou não consegue abrir a foto de outra nem pelo link direto.
6. **Termômetro e ranking:** votar arrastando, revelar os votos, rostos borrados, ranking do dia, sons e vibração.
   - Pronto quando: o dono vê o voto com o rosto borrado, e o rosto aparece depois que ele avalia a foto de quem votou.
7. **Perfil com calendário:** grade do mês, meses anteriores, tela do dia, perfil de amigo.
   - Pronto quando: um amigo vê o calendário do outro, e quem não é amigo não vê.
8. **Notificações:** inscrição de push, rota de disparo, pg\_cron.
   - Pronto quando: um iPhone (com o app na Tela de Início) e um Android recebem o emoji no horário.

Depois da etapa 7, o teste fechado começa com 3 a 5 amigos.

## Handoff para o Claude Code

Antes de abrir o Claude Code, precisam existir o repositório no GitHub, o projeto no Supabase e este documento em Markdown. São uns 15 minutos de cliques.

**O que o Pedro faz antes:**

1. **GitHub:** criar um repositório privado e vazio na conta pedro-poglio, com nome provisório `emoji-do-dia` (dá para renomear depois). Hoje a integração do Claude com o GitHub só enxerga o repositório Potifolio: se o novo não aparecer no Claude Code, liberar o acesso a ele nas configurações dessa integração.
2. **Supabase:** criar a conta e um projeto na região São Paulo. Guardar a senha do banco.
3. **Login:** no Supabase, em Authentication, desligar a confirmação de e-mail (Confirm email). Sem isso, o envio padrão do Supabase recusa e-mails para quem não é da equipe do projeto ([Supabase](https://supabase.com/docs/guides/auth/auth-smtp)).
4. **Chaves:** copiar a URL do projeto e as duas chaves (publishable ou anon, e secret ou service\_role) nas configurações de API do projeto.
5. **Vercel:** importar o repositório na Vercel depois do primeiro push e colar as variáveis abaixo.
6. **Este documento:** baixar em Markdown e colar no Claude Code junto com o prompt.

| Variável | De onde vem | Uso |
| --- | --- | --- |
| NEXT\_PUBLIC\_SUPABASE\_URL | URL do projeto no Supabase | App e servidor |
| NEXT\_PUBLIC\_SUPABASE\_ANON\_KEY | Chave publishable (ou anon) | App e servidor |
| SUPABASE\_SERVICE\_ROLE\_KEY | Chave secret (ou service\_role) | Só servidor |
| NEXT\_PUBLIC\_VAPID\_PUBLIC\_KEY | Gerada pelo Claude Code com `npx web-push generate-vapid-keys` | App |
| VAPID\_PRIVATE\_KEY | Gerada junto com a anterior | Só servidor |
| VAPID\_SUBJECT | `mailto:` seguido do e-mail do Pedro | Só servidor |
| CRON\_SECRET | Texto aleatório gerado pelo Claude Code | Protege a rota de notificação; vai na Vercel e no job do Supabase |

**Prompt para colar no Claude Code**, com este documento logo abaixo:

```text
Vou colar abaixo a especificação completa do MVP. Salve como SPEC.md na raiz do repositório e siga-a.

Contexto: web app (PWA) social de fotografia com um emoji diário, referência BeReal. Stack: Next.js (App Router) + TypeScript + Tailwind, Supabase (Auth, Postgres com RLS, Storage, pg_cron, pg_net), deploy na Vercel. Repositório: pedro-poglio/emoji-do-dia.

Como trabalhar:
1. Antes de escrever código, mostre o plano por etapas e a lista de passos manuais e variáveis de ambiente que eu preciso preencher.
2. Siga a "Ordem de construção", uma etapa por vez. Ao fim de cada etapa, confira o "Pronto quando", faça commit e push na main e me diga o que testar no celular.
3. Toda regra de acesso (bloqueio do feed, amizade, histórico, bloqueio de usuário) fica no banco, com RLS e políticas do Storage, não só na interface.
4. Migrações SQL versionadas em supabase/migrations, incluindo os jobs do pg_cron.
5. Nenhuma chave no código: só em .env.local (no .gitignore) e nas variáveis da Vercel. Crie um .env.example.
6. Não adicione nada fora da especificação. Se algo estiver ambíguo, escolha o mais simples e anote no README.
7. Textos da interface em português do Brasil.

[especificação em Markdown]
```

## Fora do MVP e em aberto

O Claude Code não constrói nada desta seção agora.

Em aberto, sem travar o desenvolvimento:

- [ ] Nome do app (o código usa uma variável única para trocar depois).
- [ ] Logo e ícone do app (no MVP, um ícone provisório com a inicial).
- [ ] Cor de destaque.
- [ ] Lista inicial de emojis para a tabela emoji\_pool (sugestão: 60, para dois meses sem repetir).

Para depois do teste fechado:

- Filtros analógicos.
- Login com Google e envio de e-mail próprio (recuperar senha, confirmar e-mail).
- Legenda curta na foto.
- Selfie e câmera traseira na mesma publicação.
- Tema claro.
- Ajuste manual do recorte das fotos da galeria.
- Denúncia de conteúdo e moderação, antes de abrir para desconhecidos.
- Versão de loja (App Store e Play Store), que também traz vibração no iPhone.
