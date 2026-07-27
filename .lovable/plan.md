O objetivo é substituir o player nativo do navegador (`<video controls>`) por um player 100% customizado, mantendo o elemento `<video>` do HTML apenas como motor de reprodução. A experiência será aplicada inicialmente à galeria do portfólio, com estilo cinematográfico escuro alinhado ao tema atual (vermelho #862a23, fundo #0a0000), e suporte a atalhos de teclado.

## Correção de build (pré-requisito)

A build do ambiente falha porque o script `build:dev` não existe no `package.json`. Como o projeto é Next.js, adicionaremos:

```json
"build:dev": "next build"
```

Isso desbloqueia a preview/deploy sem alterar a lógica da aplicação.

## 1. Componente reutilizável `CustomVideoPlayer`

Criar um componente cliente (`'use client'`) em `components/custom-video-player.tsx` que encapsule o `<video>` nativo e desenhe uma camada de controles customizados por cima.

**Elementos nativos usados:**
- `<video>` sem `controls` — o motor de reprodução real.
- API do elemento de vídeo: `play()`, `pause()`, `currentTime`, `duration`, `volume`, `muted`, `playbackRate`, `requestFullscreen()`, `requestPictureInPicture()` (quando disponível).

**Controles visuais:**
- Botão central play/pause com ícone animado (aparece ao entrar no vídeo e some ao interagir).
- Barra de progresso customizada com:
  - Barra de fundo (branco/10%).
  - Barra de progresso na cor primária (`--primary`, vermelho escuro).
  - Knob que aparece no hover/foco para scrub preciso.
  - Clique ou arrasto na barra para pular.
- Tempo atual e duração total formatados (`mm:ss`).
- Botão de volume com slider vertical/horizontal discreto.
- Botão de tela cheia.
- Botão de velocidade (1x, 1.25x, 1.5x, 2x) — alternância em círculo.

**Estilo cinematográfico:**
- Controles em glassmorphism escuro com gradiente sutil na parte inferior.
- Cores via tokens do projeto: `bg-background/80`, `text-foreground`, `text-primary`, `border-white/10`.
- Bordas arredondadas (`rounded-2xl`) para combinar com os cards atuais.
- Estados hover com transições suaves (`transition-all duration-300`).
- Controles auto-ocultam após 2.5s de inatividade do mouse, reaparecem ao mover o mouse ou tocar.

**Interações e acessibilidade:**
- Clique no vídeo para play/pause.
- Clique duplo para entrar/sair de tela cheia.
- Teclado:
  - `Espaço` ou `K` → play/pause.
  - `←` / `→` → retroceder/avançar 5s.
  - `↑` / `↓` → aumentar/diminuir volume.
  - `M` → mute/unmute.
  - `F` → fullscreen.
- Suporte a prefers-reduced-motion nos botões e na barra.
- Labels e roles ARIA para leitores de tela (`aria-label`, `aria-pressed`).

## 2. Integração na galeria de portfólio

Atualizar `components/video-showcase.tsx` e `components/video-grid.tsx` para usar `CustomVideoPlayer` no lugar de `<video controls>`.

**Comportamentos específicos da galeria:**
- Vídeos em miniatura podem começar mutados e em loop, simulando um preview de portfólio (igual ao card do Vimeo/YouTube). Isso pode ser opcional via prop `previewMode={true}`.
- Ao clicar em play ou expandir, o vídeo assume controles completos e volume normal.
- Respeitar a proporção `aspect-video` dos cards atuais.
- Manter as informações do vídeo (título, criador, categoria) abaixo do player.

## 3. Página / demo de player (ideia futura)

Não criar rota nova agora, mas deixar o componente preparado para ser reutilizado em um futuro `/player` ou em destaque no hero. A API do componente será:

```tsx
<CustomVideoPlayer
  src="/assets/video1.mp4"
  title="Título do vídeo"
  previewMode={false}
  autoPlay={false}
  loop={false}
  muted={false}
  className="..."
/>
```

## 4. Estrutura de arquivos

```text
components/
  custom-video-player.tsx       # componente principal
  custom-video-player/
    play-pause-button.tsx       # botão central animado
    progress-bar.tsx            # barra de progresso + tempo
    volume-control.tsx          # volume + mute
    playback-speed.tsx            # seletor de velocidade
    fullscreen-button.tsx         # tela cheia
    use-video-player.ts         # hook de estado + teclado
    utils.ts                      # formatTime, toggleFullscreen
```

## 5. Estilos e tokens

Adicionar no `app/globals.css` (ou usar os existentes) variáveis específicas do player, se necessário:

```css
--player-control-bg: rgba(10, 0, 0, 0.75);
--player-progress-track: rgba(255, 255, 255, 0.15);
--player-progress-buffer: rgba(134, 42, 35, 0.4);
```

Manter as classes em Tailwind sem hardcode de cores (`bg-white/10`, `text-primary`, etc.).

## 6. Testes e verificação

- Validar que o vídeo carrega e os controles respondem.
- Testar teclado em foco do player.
- Testar tela cheia em desktop e mobile.
- Verificar se `build:dev` executa sem erros.
- Garantir que o player não quebre o layout responsivo da galeria.

## Entregáveis

- Script `build:dev` adicionado ao `package.json`.
- Componente `CustomVideoPlayer` reutilizável e acessível.
- Galeria de portfólio usando o player customizado.
- Estilo cinematográfico escuro coerente com o tema atual.
- Atalhos de teclado funcionais.

Se aprovado, começo pela correção da build e depois construo o componente player.