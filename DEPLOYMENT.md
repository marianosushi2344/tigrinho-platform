# 🎰 Tigrinho Platform - Guia de Deployment

## 📋 Visão Geral

A plataforma Tigrinho foi criada com:
- **Frontend:** React Native com Expo (Web, iOS, Android)
- **Backend:** Node.js com tRPC
- **Banco de Dados:** Supabase (PostgreSQL)
- **Hospedagem:** Vercel
- **Versionamento:** GitHub

---

## 🔗 Links Importantes

### GitHub
- **Repositório:** https://github.com/marianosushi2344/tigrinho-platform
- **Status:** ✅ Código enviado com sucesso

### Supabase
- **Projetos Disponíveis:**
  - Kernel Florida (queaewiqpaocnyfodvvk)
  - kernel_usa_db (ffuonmenpeyqvqulxuls)
  - PhantomMessege (cfipbvbixnpjczmfufap)

**Próximos passos no Supabase:**
1. Acesse o dashboard do Supabase
2. Vá para SQL Editor
3. Execute o script em `supabase/migrations/001_tigrinho_schema.sql`
4. Isso criará as tabelas: `player_balances`, `game_history`, `deposits`, `user_settings`

### Vercel
- **Configuração:** Arquivo `vercel.json` criado
- **Próximos passos:**
  1. Acesse https://vercel.com
  2. Conecte seu repositório GitHub
  3. Selecione `tigrinho-platform`
  4. Configure as variáveis de ambiente (veja abaixo)
  5. Deploy automático será iniciado

---

## 🔐 Variáveis de Ambiente Necessárias

### Para Vercel (.env.production)
```
EXPO_PUBLIC_API_URL=https://tigrinho-platform.vercel.app
NEXT_PUBLIC_SUPABASE_URL=<sua_url_supabase>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<sua_chave_publica>
SUPABASE_SERVICE_ROLE_KEY=<sua_chave_secreta>
```

### Para Desenvolvimento Local (.env.local)
```
EXPO_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=<sua_url_supabase>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<sua_chave_publica>
```

---

## 🚀 Como Fazer Deploy

### Opção 1: Vercel (Recomendado)
1. Acesse https://vercel.com/dashboard
2. Clique em "Add New..." → "Project"
3. Selecione "Import Git Repository"
4. Procure por `tigrinho-platform`
5. Configure as variáveis de ambiente
6. Clique em "Deploy"

### Opção 2: Deploy Manual
```bash
# Clone o repositório
git clone https://github.com/marianosushi2344/tigrinho-platform.git
cd tigrinho-platform

# Instale as dependências
pnpm install

# Configure as variáveis de ambiente
cp .env.example .env.local

# Build para produção
pnpm build

# Inicie o servidor
pnpm start
```

---

## 📱 Testando Localmente

### Web
```bash
pnpm dev
# Acesse http://localhost:8081
```

### iOS (Expo Go)
```bash
pnpm ios
# Escaneie o QR code com seu iPhone
```

### Android (Expo Go)
```bash
pnpm android
# Escaneie o QR code com seu Android
```

---

## 🗄️ Estrutura do Banco de Dados

### Tabelas Criadas

#### `player_balances`
- Armazena o saldo atual de cada jogador
- Campos: `id`, `user_id`, `balance`, `total_deposited`, `total_withdrawn`

#### `game_history`
- Histórico completo de todas as jogadas
- Campos: `id`, `user_id`, `bet_amount`, `result`, `multiplier`, `payout`, `reels`

#### `deposits`
- Registro de depósitos realizados
- Campos: `id`, `user_id`, `amount`, `status`

#### `user_settings`
- Configurações individuais do usuário
- Campos: `id`, `user_id`, `sound_enabled`, `bet_limit`, `theme`

---

## 🔒 Segurança

- ✅ Row Level Security (RLS) habilitado em todas as tabelas
- ✅ Autenticação via Supabase Auth
- ✅ Tokens armazenados de forma segura
- ✅ Variáveis sensíveis em .env (não commitadas)

---

## 📊 Monitoramento

### Vercel
- Dashboard: https://vercel.com/dashboard
- Logs: Acesse o projeto → "Deployments" → "Logs"

### Supabase
- Dashboard: https://app.supabase.com
- Logs: Acesse o projeto → "Logs"
- Métricas: "Analytics"

---

## 🐛 Troubleshooting

### Erro: "Token inválido"
- Revogue o token antigo na plataforma
- Gere um novo token
- Atualize as variáveis de ambiente

### Erro: "Banco de dados não encontrado"
- Verifique se o script SQL foi executado
- Confirme as credenciais do Supabase
- Teste a conexão com `pnpm db:push`

### Erro: "Deploy falhou no Vercel"
- Verifique os logs em Vercel Dashboard
- Confirme se todas as variáveis de ambiente estão configuradas
- Verifique se o repositório GitHub está atualizado

---

## 📝 Próximos Passos

1. **Supabase:** Execute o script SQL para criar as tabelas
2. **Vercel:** Conecte o repositório GitHub e configure as variáveis
3. **Testes:** Teste a aplicação em Web, iOS e Android
4. **Produção:** Monitore os logs e métricas

---

## 📞 Suporte

Para dúvidas ou problemas:
- GitHub Issues: https://github.com/marianosushi2344/tigrinho-platform/issues
- Supabase Docs: https://supabase.com/docs
- Vercel Docs: https://vercel.com/docs
- Expo Docs: https://docs.expo.dev

---

**Criado com ❤️ por Manus**
