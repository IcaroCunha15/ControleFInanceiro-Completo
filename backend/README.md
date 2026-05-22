# 📱 Controle de Finanças (CashHealth) - Backend Completo

**API Flask profissional** para gerenciamento de finanças pessoais com autenticação JWT e MySQL.

---

## ⚡ Início Rápido

Siga **exatamente** nesta ordem:

### 1. Criar Banco de Dados MySQL

```sql
CREATE DATABASE cashhealth;
```

### 2. Preparar Ambiente

```bash
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1  # Windows
source venv/bin/activate     # Linux/Mac
```

### 3. Instalar Dependências

```bash
pip install -r requirements.txt
pip install python-dotenv
```

### 4. Executar Backend

```bash
python app.py
```

Você deve ver:
```
✓ Banco de dados inicializado com sucesso!
 * Running on http://127.0.0.1:5000
```

✅ **Backend rodando!** Deixe aberto.

### 5. Executar Frontend (novo terminal)

```bash
cd controle-financeiro
python -m http.server 8000
```

### 6. Acessar

```
http://localhost:8000
```

### Pré-requisitos
- Python 3.8+
- MySQL 8.0+
- pip (gerenciador de pacotes Python)

### Passo 1: Acessar a pasta do backend

```bash
cd backend
```

### Passo 2: Instalar todas as dependências

Execute os seguintes comandos **no terminal** para instalar todas as dependências necessárias:

```bash
pip install -r requirements.txt
```

Este comando instala:
- ✅ Flask 2.3.3
- ✅ Flask-SQLAlchemy 3.0.5
- ✅ Flask-JWT-Extended 4.5.2
- ✅ Flask-CORS 4.0.0
- ✅ python-dotenv 1.0.0
- ✅ PyMySQL 1.1.0
- ✅ Werkzeug 2.3.7
- ✅ PyJWT 2.8.0
- ✅ python-dateutil 2.8.2

### Passo 3: Instalar dependência adicional (python-dotenv)

```bash
pip install python-dotenv
```
Habilitar em Configurações 
python.terminal.useEnvFile



> **Nota**: Esta dependência já está incluída no `requirements.txt`, mas se houver algum problema, execute este comando separadamente.

### Passo 4: Configurar variáveis de ambiente

Edite o arquivo `.env` com suas credenciais do MySQL:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=cashhealth
DB_PORT=3306
JWT_SECRET_KEY=sua_chave_secreta_super_segura_aqui_2025
```

⚠️ **Importante**: Altere `DB_PASSWORD` para sua senha real do MySQL

### Passo 5: Executar a aplicação

```bash
python app.py
```

Você deve ver a mensagem:
```
✓ Banco de dados inicializado com sucesso!
 * Running on http://0.0.0.0:5000
```

A API estará disponível em: **`http://localhost:5000`**

---

## � Documentação Completa

Para um guia **ULTRA DETALHADO** com screenshots e troubleshooting avançado:

📖 Veja: [GUIA_COMPLETO.md](../GUIA_COMPLETO.md)

Ele contém:
- ✅ Passo a passo completo
- ✅ Todos os comandos de terminal
- ✅ Testes da API com curl
- ✅ Troubleshooting para cada erro
- ✅ Explicação de cada variável
- ✅ Exemplos de requisições

---

## 🧪 Testar Rápido

A API está funcionando?

```bash
curl http://localhost:5000/api/health
```

Deve retornar:
```json
{"success":true,"message":"API está funcionando!"}
```



### Tabela: users
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Tabela: transactions
```sql
CREATE TABLE transactions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    description VARCHAR(255) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    type ENUM('income', 'expense') NOT NULL,
    category VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Tabela: savings
```sql
CREATE TABLE savings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    description VARCHAR(255) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

---

## 🔐 Autenticação

A API usa **JWT (JSON Web Token)** para autenticação. Após fazer login, você receberá um token que deve ser enviado em cada requisição no header:

```
Authorization: Bearer seu_token_aqui
```

---

## 📡 Endpoints da API

### Autenticação

#### Cadastro
```
POST /api/auth/register
Content-Type: application/json

{
    "name": "João Silva",
    "email": "joao@email.com",
    "password": "senha123",
    "confirm_password": "senha123"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
    "email": "joao@email.com",
    "password": "senha123"
}

Resposta:
{
    "success": true,
    "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "user": {
        "id": 1,
        "name": "João Silva",
        "email": "joao@email.com"
    }
}
```

#### Obter Usuário Atual
```
GET /api/auth/me
Authorization: Bearer token
```

#### Atualizar Perfil
```
PUT /api/auth/update-profile
Authorization: Bearer token
Content-Type: application/json

{
    "name": "Novo Nome",
    "current_password": "senha_atual",
    "new_password": "nova_senha"
}
```

### Transações

#### Listar Transações
```
GET /api/transactions
Authorization: Bearer token

Filtros opcionais:
?type=income
?type=expense
?category=alimentacao
?start_date=2024-01-01T00:00:00
?end_date=2024-12-31T23:59:59
```

#### Criar Transação
```
POST /api/transactions
Authorization: Bearer token
Content-Type: application/json

{
    "description": "Salário do mês",
    "amount": 3000.00,
    "type": "income",
    "category": "salario"
}
```

#### Atualizar Transação
```
PUT /api/transactions/{id}
Authorization: Bearer token
Content-Type: application/json

{
    "description": "Descrição atualizada",
    "amount": 3500.00
}
```

#### Deletar Transação
```
DELETE /api/transactions/{id}
Authorization: Bearer token
```

### Poupança

#### Listar Reservas
```
GET /api/transactions/savings
Authorization: Bearer token
```

#### Criar Reserva
```
POST /api/transactions/savings
Authorization: Bearer token
Content-Type: application/json

{
    "description": "Fundo de emergência",
    "amount": 500.00
}
```

#### Deletar Reserva
```
DELETE /api/transactions/savings/{id}
Authorization: Bearer token
```

### Resumos

#### Resumo Geral
```
GET /api/transactions/summary
Authorization: Bearer token
```

#### Resumo Mensal
```
GET /api/transactions/summary/monthly
Authorization: Bearer token

Filtros opcionais:
?year=2024
?month=5
```

---

## 🧪 Testar a API

Use **Postman**, **Insomnia** ou **curl**:

```bash
# Cadastrar
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@email.com",
    "password": "senha123",
    "confirm_password": "senha123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@email.com",
    "password": "senha123"
  }'

# Criar Transação (usando token recebido)
curl -X POST http://localhost:5000/api/transactions \
  -H "Authorization: Bearer SEU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Salário",
    "amount": 3000,
    "type": "income",
    "category": "salario"
  }'
```

---

## ⚙️ Variáveis de Ambiente

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `FLASK_ENV` | Ambiente (development/production) | development |
| `DB_HOST` | Host do MySQL | localhost |
| `DB_USER` | Usuário do MySQL | root |
| `DB_PASSWORD` | Senha do MySQL | - |
| `DB_NAME` | Nome do banco de dados | cashhealth |
| `DB_PORT` | Porta do MySQL | 3306 |
| `JWT_SECRET_KEY` | Chave secreta para JWT | - |

---

## 🐛 Troubleshooting

### Erro: "Can't connect to MySQL server"
- Certifique-se de que MySQL está rodando
- Verifique as credenciais no `.env`
- Teste: `mysql -u root`

### Erro: "ModuleNotFoundError"
- Execute: `pip install -r requirements.txt`
- Se persistir: `pip install python-dotenv flask flask-cors`

### Erro: "Address already in use" (porta 5000)

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID_aqui> /F
```

**Linux/Mac:**
```bash
lsof -i :5000
kill -9 <PID_aqui>
```

### Erro: "Failed to fetch" no navegador
1. Backend não está rodando? Execute `python app.py`
2. Porta errada? Verifique se é `localhost:5000`
3. CORS? Verifique logs do backend

---

## 📝 Arquivo .env Explicado

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `FLASK_ENV` | Ambiente (development/production) | development |
| `FLASK_DEBUG` | Modo debug | True |
| `DB_HOST` | Host do MySQL | localhost |
| `DB_USER` | Usuário do MySQL | root |
| `DB_PASSWORD` | Senha do MySQL | (vazio) |
| `DB_NAME` | Nome do banco | cashhealth |
| `DB_PORT` | Porta do MySQL | 3306 |
| `JWT_SECRET_KEY` | Chave para tokens JWT | sua_chave_secreta |
| `JWT_ACCESS_TOKEN_EXPIRES` | Expiração do token em segundos | 86400 (24h) |

---

## 📋 Dependências Instaladas

```
Flask==2.3.3                           # Framework web
Flask-SQLAlchemy==3.0.5               # ORM
Flask-JWT-Extended==4.5.2             # Autenticação
Flask-CORS==4.0.0                     # CORS
python-dotenv==1.0.0                  # Variáveis de ambiente
PyMySQL==1.1.0                        # Driver MySQL
Werkzeug==2.3.7                       # Criptografia
PyJWT==2.8.0                          # Tokens JWT
python-dateutil==2.8.2                # Datas
```

---

## 📁 Estrutura de Arquivos

```
backend/
├── app.py              # Aplicação principal
├── config.py           # Configurações
├── models.py           # Modelos SQLAlchemy
├── auth.py             # Rotas de autenticação
├── transactions.py     # Rotas de transações
├── requirements.txt    # Dependências
├── .env                # Variáveis de ambiente
├── .gitignore          # Git ignore
└── README.md           # Este arquivo
```

---

## 🎯 Comandos Úteis

```bash
# Ativar ambiente virtual (Windows)
.\venv\Scripts\Activate.ps1

# Ativar ambiente virtual (Linux/Mac)
source venv/bin/activate

# Instalar dependências
pip install -r requirements.txt

# Atualizar dependências
pip install --upgrade -r requirements.txt

# Listar pacotes instalados
pip list

# Desativar ambiente virtual
deactivate

# Executar testes (quando disponível)
pytest
```

---

## 🔐 Autenticação JWT

Quando você faz login, recebe um token. Envie em cada requisição:

```
Authorization: Bearer seu_token_aqui
```

**Token expira em:** 24 horas (configurável em `.env`)

---

## 📞 Precisa de Ajuda?

1. Leia [GUIA_COMPLETO.md](../GUIA_COMPLETO.md)
2. Verifique os **logs do terminal**
3. Abra **DevTools** (F12) → Console
4. Teste a API com: `curl http://localhost:5000/api/health`

---

**Desenvolvido com ❤️**
