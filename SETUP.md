# 🚀 Guia de Configuração - Controle de Finanças

Instruções passo a passo para configurar o projeto com backend Flask e MySQL.

---

## 📋 Pré-requisitos

✅ **Obrigatório:**
- Python 3.8 ou superior
- MySQL 8.0 ou superior
- Node.js (opcional, para ferramentas de desenvolvimento)

---

## 1️⃣ Configurar Banco de Dados MySQL

### Criar o banco de dados

Abra o **MySQL Workbench** e execute:

```sql
CREATE DATABASE cashhealth;
USE cashhealth;
```

As tabelas serão criadas automaticamente quando o backend iniciar.

---

## 2️⃣ Instalar Backend (Python/Flask)

### Passo 1: Acessar a pasta do backend

```bash
cd backend
```

### Passo 2: Criar um ambiente virtual (recomendado)

**No Windows (PowerShell):**
```bash
python -m venv venv
.\venv\Scripts\Activate.ps1
```

**No Linux/Mac:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Passo 3: Instalar dependências

```bash
pip install -r requirements.txt
```

### Passo 4: Configurar arquivo .env

Edite o arquivo `.env` com suas credenciais do MySQL:

```env
FLASK_ENV=development
FLASK_DEBUG=True

# MySQL Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=cashhealth
DB_PORT=3306

# JWT Secret Key
JWT_SECRET_KEY=sua_chave_secreta_muito_segura_2025

# Flask
FLASK_APP=app.py
```

⚠️ **Importante:** Altere:
- `DB_PASSWORD` para sua senha do MySQL
- `JWT_SECRET_KEY` para uma chave mais segura

### Passo 5: Iniciar o servidor

```bash
python app.py
```

Você deve ver:
```
✓ Banco de dados inicializado com sucesso!
 * Running on http://0.0.0.0:5000
```

---

## 3️⃣ Acessar o Frontend

### Abrir no navegador

1. Volte para a pasta principal:
   ```bash
   cd ..
   ```

2. Abra o arquivo `index.html` no navegador ou use um servidor local:
   ```bash
   # Usando Python 3
   python -m http.server 8000
   
   # Ou use Live Server no VS Code
   ```

3. Acesse: `http://localhost:8000`

---

## ✅ Checklist de Verificação

- [ ] MySQL está rodando
- [ ] Banco de dados `cashhealth` foi criado
- [ ] Arquivo `.env` foi configurado
- [ ] Backend está rodando em `http://localhost:5000`
- [ ] Frontend está acessível no navegador

---

## 🧪 Testar a API

### 1. Criar uma conta

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@email.com",
    "password": "senha123",
    "confirm_password": "senha123"
  }'
```

### 2. Fazer login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@email.com",
    "password": "senha123"
  }'
```

Copie o `access_token` da resposta.

### 3. Criar uma transação

```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Salário",
    "amount": 3000,
    "type": "income",
    "category": "salario"
  }'
```

---

## 🐛 Troubleshooting

### "ModuleNotFoundError: No module named 'flask'"
```bash
pip install -r requirements.txt
```

### "Can't connect to MySQL server"
- Verifique se MySQL está rodando
- Confirme as credenciais em `.env`
- Tente conectar manualmente ao MySQL:
  ```bash
  mysql -u root -p
  ```

### "Access denied for user 'root'"
- Altere `DB_PASSWORD` em `.env` para sua senha real
- Ou defina uma senha vazia:
  ```env
  DB_PASSWORD=
  ```

### Frontend não conecta à API
- Verifique se backend está rodando em `http://localhost:5000`
- Abra DevTools (F12) e veja a aba **Network** e **Console**
- Verifique se há erros CORS

### CORS Error
Se aparecer erro de CORS, a API já está configurada para aceitar requisições do frontend. Limpe o cache do navegador e tente novamente.

---

## 📁 Estrutura do Projeto

```
controle-financeiro/
├── index.html                 # Página principal do frontend
├── script-api.js             # Script do frontend (conecta à API)
├── api-config.js             # Configuração de conexão com API
├── styles.css                # Estilos
├── backend/                  # Pasta do backend Python
│   ├── app.py               # Aplicação principal Flask
│   ├── config.py            # Configurações
│   ├── models.py            # Modelos de dados (User, Transaction, Saving)
│   ├── auth.py              # Rotas de autenticação
│   ├── transactions.py      # Rotas de transações
│   ├── requirements.txt     # Dependências Python
│   ├── .env                 # Variáveis de ambiente
│   └── README.md            # Documentação do backend
└── SETUP.md                 # Este arquivo
```

---

## 🔐 Segurança

✅ **Boas práticas implementadas:**
- Senhas com hash (bcrypt via Werkzeug)
- Autenticação com JWT
- Isolamento de dados por usuário
- CORS habilitado

⚠️ **Para produção:**
- Altere `FLASK_DEBUG=False`
- Use uma chave JWT mais segura
- Configure HTTPS
- Use variáveis de ambiente seguidas
- Considere usar um gerenciador de processos (Gunicorn, uWSGI)

---

## 📚 Documentação

- [Backend API](backend/README.md) - Documentação detalhada da API
- [Endpoints HTTP](backend/README.md#-endpoints-da-api) - Referência de endpoints
- [Configuração](backend/README.md#⚙️-variáveis-de-ambiente) - Variáveis de ambiente

---

## 💡 Próximos Passos

1. Customize as categorias de transações
2. Implemente filtros avançados
3. Adicione relatórios e gráficos
4. Configure autenticação com email
5. Deploy para produção

---

## 🆘 Suporte

Se encontrar problemas:
1. Verifique o checklist acima
2. Consulte a seção Troubleshooting
3. Verifique os logs do console (F12 no navegador)
4. Verifique os logs do backend

---

**Pronto para usar! 🎉**
