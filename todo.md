# Tigrinho Platform - TODO

## Fase 1: Estrutura Base e Navegação
- [x] Configurar tab bar com 4 abas (Home, Histórico, Depósito, Configurações)
- [x] Criar componentes base (Button, Card, Input)
- [x] Implementar tema (claro/escuro) com cores definidas
- [x] Criar ScreenContainer para todas as telas

## Fase 2: Lógica de Apostas
- [x] Portar lógica Python para TypeScript (sistema de probabilidades)
- [x] Implementar sistema de saldo (AsyncStorage)
- [x] Criar hook useGameLogic para gerenciar estado do jogo
- [x] Implementar histórico de jogadas (AsyncStorage)

## Fase 3: Home Screen
- [x] Criar componente RollerComponent (rolos animados)
- [x] Criar componente BalanceDisplay
- [x] Criar componente BetInput com validação
- [x] Implementar lógica de girar e animar rolos
- [x] Exibir resultado (vitória/derrota) com cores
- [x] Mostrar últimas 5 jogadas no histórico

## Fase 4: Deposit Screen
- [x] Criar tela de depósito
- [x] Implementar input para valor de depósito
- [x] Validar entrada (apenas números positivos)
- [x] Atualizar saldo após depósito
- [x] Mostrar confirmação de sucesso
- [x] Exibir histórico de depósitos

## Fase 5: History Screen
- [x] Criar tela de histórico com FlatList
- [x] Exibir todas as jogadas com detalhes
- [x] Implementar filtro por período (24h, 7d, tudo)
- [x] Exibir estatísticas (total ganho/perdido, taxa vitória)
- [x] Paginação ou scroll infinito

## Fase 6: Settings Screen
- [x] Criar tela de configurações
- [x] Implementar toggle de tema (claro/escuro)
- [x] Implementar toggle de som
- [x] Adicionar limite de aposta (opcional)
- [x] Botão "Sobre o App"
- [x] Botão "Resetar Dados" com confirmação

## Fase 7: Áudio e Animações
- [ ] Adicionar som de vitória
- [ ] Adicionar som de derrota
- [ ] Adicionar som de giro dos rolos
- [ ] Animar rolos com Reanimated
- [ ] Animar resultado (entrada com escala/opacidade)

## Fase 8: Branding
- [x] Gerar logo do app (ícone quadrado)
- [x] Atualizar app.config.ts com nome e logo
- [x] Copiar logo para todos os locais necessários
- [x] Configurar splash screen

## Fase 9: Web Responsividade
- [ ] Testar layout em desktop (1920px)
- [ ] Testar layout em tablet (768px)
- [ ] Testar layout em mobile (375px)
- [ ] Ajustar espaçamento e tamanhos de fonte para web

## Fase 10: Testes e Polimento
- [ ] Testar fluxo completo de jogo
- [ ] Testar depósito e atualização de saldo
- [ ] Testar histórico e filtros
- [ ] Testar tema claro/escuro
- [ ] Testar em iOS e Android (Expo Go)
- [ ] Testar em Web
- [ ] Verificar performance de animações

## Fase 11: Git e GitHub
- [x] Inicializar repositório Git local (será feito antes do checkpoint)
- [ ] Criar .gitignore
- [ ] Fazer commit inicial
- [ ] Orientar sobre push para GitHub

## Fase 12: Entrega
- [ ] Criar checkpoint final
- [ ] Preparar documentação
- [ ] Entregar projeto ao usuário
