# 💰 Controle de Finanças (CashHealth)

Um aplicativo web **completo e profissional** para controle financeiro pessoal com **backend Python/Flask** e **banco de dados MySQL**.

---

## ⚡ INICIAR RÁPIDO (5 MIN)

**Pré-requisito:** Python 3.8+, MySQL 8.0+

```bash
# 1. Banco de dados MySQL
CREATE DATABASE cashhealth;

# 2. Backend (novo terminal)
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
pip install python-dotenv
python app.py

# 3. Frontend (outro terminal)
cd controle-financeiro
python -m http.server 8000

# 4. Abrir
http://localhost:8000
```

✅ **Pronto!**

---

## 📚 DOCUMENTAÇÃO COMPLETA

Escolha seu guia:

### 🟢 **[GUIA_COMPLETO.md](./GUIA_COMPLETO.md)** ← COMECE AQUI

Instruções detalhadas:
- ✅ Verificar pré-requisitos
- ✅ Instalar tudo passo a passo
- ✅ Configurar banco de dados
- ✅ Rodar frontend e backend
- ✅ Testes com curl
- ✅ Troubleshooting para cada erro

### 🟦 **[backend/README.md](./backend/README.md)**

Documentação técnica do backend:
- API endpoints
- Estrutura do banco de dados
- Autenticação JWT
- Variáveis de ambiente

---

## ✨ FUNCIONALIDADES

### Sistema de Autenticação
- **Cadastro**: Crie uma conta com nome, email e senha
- **Login**: Entre com seu email e senha
- **Logout**: Saia da conta a qualquer momento
- **Dados isolados**: Cada usuário tem seus próprios dados

### Controle Financeiro
- **Transações**: Registre entradas e saídas com categorias
- **Saldo automático**: Cálculo automático do saldo atual
- **Cofrinho**: Sistema de reservas/conomias
- **Gráficos visuais**:
  - Gráfico de pizza com gastos por categoria
  - Comparação geral de entradas vs saídas

### Categorias disponíveis
- Alimentação
- Aluguel
- Transporte
- Entretenimento
- Saúde
- Utilidades
- Outros

## Como usar

1. **Primeiro acesso**: Clique em "Cadastrar" para criar uma conta
2. **Login**: Use seu email e senha para entrar
3. **Adicionar transações**: Preencha descrição, valor, tipo e categoria
4. **Ver gráficos**: Os gráficos se atualizam automaticamente
5. **Reservas**: Use o cofrinho para guardar dinheiro

## Dados armazenados

Agora com **banco de dados profissional**:

- **MySQL**: Armazena usuários, transações e poupanças
- **Segurança**: Senhas criptografadas com Werkzeug
- **Autenticação**: Tokens JWT (válidos por 24h)
- **Escalabilidade**: Suporta múltiplos usuários

## 🏗️ Arquitetura

### Frontend
```
HTML5 + CSS3 + JavaScript (ES6+)
↓
Requisições HTTPS/HTTP
↓
API REST em Flask
```

### Backend
```
Flask (2.3.3)
  ├─ SQLAlchemy ORM
  ├─ JWT Authentication
  └─ MySQL Database
```

### Banco de Dados
```
MySQL 8.0+
  ├─ users (usuários)
  ├─ transactions (receitas/despesas)
  └─ savings (poupanças)
```

## 📦 Dependências

### Python (Backend)

Veja [requirements.txt](./backend/requirements.txt):

```
Flask==2.3.3
Flask-SQLAlchemy==3.0.5
Flask-JWT-Extended==4.5.2
Flask-CORS==4.0.0
python-dotenv==1.0.0
PyMySQL==1.1.0
Werkzeug==2.3.7
PyJWT==2.8.0
python-dateutil==2.8.2
```

### Browser (Frontend)

- Chart.js (gráficos)
- Fetch API (requisições)
- LocalStorage (cache)

## 🔐 Segurança

- ✅ Senhas criptografadas (Werkzeug + Bcrypt)
- ✅ Tokens JWT com expiração
- ✅ CORS habilitado
- ✅ Validação de entrada em toda API
- ✅ Isolamento de dados por usuário

## 📂 Estrutura do Projeto

```
controle-financeiro/
│
├── 📄 README.md                 ← Este arquivo
├── 📄 GUIA_COMPLETO.md          ← Guia detalhado
├── 📄 index.html                ← Frontend
├── 📄 styles.css                ← Estilos
├── 📄 script-api.js             ← Script principal
├── 📄 api-config.js             ← Configuração API
│
└── backend/                     ← API Python/Flask
    ├── app.py                   ← Aplicação principal
    ├── config.py                ← Configurações
    ├── models.py                ← Modelos de dados
    ├── auth.py                  ← Autenticação
    ├── transactions.py          ← Transações
    ├── requirements.txt         ← Dependências
    ├── .env                     ← Variáveis de ambiente
    ├── .gitignore               ← Git ignore
    └── README.md                ← Documentação backend
```

## 🚀 Próximos Passos

- [ ] Customize as categorias
- [ ] Adicione relatórios avançados
- [ ] Implemente filtros por período
- [ ] Exporte dados em CSV
- [ ] Configure deploy em produção

## 📞 Problemas?

1. Leia [GUIA_COMPLETO.md](./GUIA_COMPLETO.md)
2. Verifique os logs do terminal
3. Abra DevTools (F12) → Console

## 💡 Dicas

- Sempre deixe o backend rodando (`python app.py`)
- Frontend deve estar em `http://localhost:8000`
- Backend em `http://localhost:5000`
- Tokens JWT expiram em 24 horas
- Faça login novamente se receber erro 401
- Chart.js para gráficos

Para desenvolvimento local:
```bash
cd controle-financeiro
python -m http.server 8000
```

Acesse: http://localhost:8000
