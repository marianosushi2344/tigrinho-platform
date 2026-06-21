# Design da Plataforma Tigrinho

## Visão Geral
Plataforma de jogo de apostas estilo cassino (Tigrinho/Lucky Tiger) com interface visual moderna e responsiva, funcionando em Web e Mobile (iOS/Android).

## Screens

### 1. **Home Screen** (Tela Principal)
- **Conteúdo Principal:**
  - Saldo atual do jogador (grande e destacado no topo)
  - Três rolos de cassino (animados, mostrando números 0-5)
  - Botão "GIRAR" (grande, chamativo, com feedback visual)
  - Histórico das últimas 5 jogadas (abaixo dos rolos)
  
- **Funcionalidade:**
  - Exibir saldo em tempo real
  - Permitir entrada de valor da aposta (input com validação)
  - Animar os rolos quando o usuário clica em "GIRAR"
  - Mostrar resultado (vitória/derrota) com cores (verde/vermelho)
  - Atualizar saldo automaticamente
  - Reproduzir som de vitória ou derrota (opcional)

### 2. **Deposit Screen** (Tela de Depósito)
- **Conteúdo Principal:**
  - Saldo atual
  - Campo para inserir valor de depósito
  - Botão "DEPOSITAR"
  - Histórico de depósitos (últimos 5)

- **Funcionalidade:**
  - Validar entrada (apenas números positivos)
  - Atualizar saldo após depósito
  - Mostrar confirmação de sucesso

### 3. **History Screen** (Tela de Histórico)
- **Conteúdo Principal:**
  - Lista completa de todas as jogadas
  - Para cada jogada: valor apostado, resultado (ganho/perdido), saldo após jogada, timestamp

- **Funcionalidade:**
  - Scroll infinito ou paginação
  - Filtrar por período (últimas 24h, 7 dias, tudo)
  - Mostrar estatísticas: total ganho/perdido, taxa de vitória

### 4. **Settings Screen** (Tela de Configurações)
- **Conteúdo Principal:**
  - Tema (claro/escuro)
  - Som (ativar/desativar)
  - Limite de aposta (opcional)
  - Sobre o app
  - Resetar dados (com confirmação)

## Fluxos Principais

### Fluxo 1: Jogar
1. Usuário vê saldo na Home
2. Insere valor da aposta
3. Clica em "GIRAR"
4. Rolos animam
5. Resultado é exibido (vitória em verde com som, derrota em vermelho)
6. Saldo é atualizado
7. Jogada é registrada no histórico

### Fluxo 2: Depositar
1. Usuário clica em "Depositar" (botão flutuante ou no header)
2. Vai para Deposit Screen
3. Insere valor
4. Confirma
5. Saldo é atualizado
6. Volta para Home

### Fluxo 3: Ver Histórico
1. Usuário clica em "Histórico" (tab bar ou menu)
2. Vê lista de todas as jogadas
3. Pode filtrar por período
4. Pode ver estatísticas

## Paleta de Cores

| Elemento | Cor | Uso |
|----------|-----|-----|
| **Fundo Principal** | #1a1a2e (escuro) / #f5f5f5 (claro) | Background geral |
| **Primária** | #ffd700 (ouro) | Botões principais, destaque |
| **Sucesso** | #22c55e (verde) | Vitória, ganho |
| **Erro** | #ef4444 (vermelho) | Derrota, perda |
| **Texto Principal** | #ffffff (escuro) / #1a1a2e (claro) | Títulos e textos |
| **Texto Secundário** | #a0a0a0 | Subtítulos e labels |
| **Superfície** | #2d2d44 (escuro) / #ffffff (claro) | Cards e containers |
| **Borda** | #3d3d54 (escuro) / #e0e0e0 (claro) | Divisores |

## Componentes Reutilizáveis

1. **RollerComponent** - Exibe um rolo de cassino com animação
2. **BalanceDisplay** - Mostra o saldo atual com formatação
3. **BetInput** - Input para valor da aposta com validação
4. **ResultCard** - Exibe resultado de uma jogada (vitória/derrota)
5. **HistoryItem** - Item de lista no histórico
6. **Button** - Botão padrão (primário, secundário, danger)
7. **StatCard** - Card para exibir estatísticas

## Layout Mobile (Portrait 9:16)

- **Header:** Saldo + Menu (altura: 60px)
- **Conteúdo Principal:** Rolos + Input + Botão (altura: 60% da tela)
- **Histórico/Info:** Últimas jogadas (altura: 30% da tela)
- **Tab Bar:** 3-4 abas (Home, Histórico, Depósito, Configurações)

## Considerações de UX

- **One-handed usage:** Botões principais devem estar na parte inferior da tela
- **Feedback visual:** Toda ação deve ter feedback imediato (animação, cor, som)
- **Acessibilidade:** Cores devem ter contraste suficiente
- **Performance:** Animações suaves, sem lag
- **Responsividade:** Funcionar bem em telas pequenas (320px) até grandes (1920px)

## Dados Persistentes

- **AsyncStorage (Local):**
  - Saldo atual
  - Histórico de jogadas
  - Configurações do usuário (tema, som, etc.)

- **Opcional (Backend):**
  - Sincronizar dados entre dispositivos
  - Leaderboard global
  - Estatísticas agregadas
