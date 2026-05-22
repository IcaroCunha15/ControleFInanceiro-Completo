# 📱 GUIA COMPLETO - Controle de Finanças (CashHealth)

**Tudo que você precisa saber para rodar o projeto!**

---

## ⚡ QUICK START (5 MINUTOS)

Se você já tem Python e MySQL instalados:

```bash
# 1. Criar banco
CREATE DATABASE cashhealth;  # No MySQL

# 2. Preparar pasta
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1

# 3. Instalar tudo
pip install -r requirements.txt
pip install python-dotenv

# 4. Rodar
cd backend
python app.py

# Em outro terminal:
cd controle-financeiro
python -m http.server 8000
```

Acesse: **http://localhost:8000** ✅

---

## 📋 GUIA PASSO A PASSO (COMPLETO)

### 1️⃣ VERIFICAR PRÉ-REQUISITOS

Você precisa ter **OBRIGATORIAMENTE** instalado:

**Python 3.8+**
- Baixar: https://www.python.org/downloads/
- Verificar: `python --version`

**MySQL 8.0+**
- Baixar: https://dev.mysql.com/downloads/
- Verificar: `mysql --version`

---

### 2️⃣ CRIAR BANCO DE DADOS

Abra **MySQL Workbench** ou terminal MySQL e execute:

```sql
CREATE DATABASE cashhealth;
```

✅ Pronto! As tabelas serão criadas automaticamente.

---

### 3️⃣ NAVEGAR PARA A PASTA CERTA

Abra PowerShell/Terminal e execute:

```bash
cd controle-financeiro
cd backend
```

Você deve estar em:
```
C:\Users\seu_usuario\Downloads\controle-financeiro\backend
```

---

### 4️⃣ CRIAR AMBIENTE VIRTUAL

Um ambiente virtual **isola** as dependências do seu projeto.

**Windows (PowerShell):**
```bash
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Você saberá que funcionou quando ver `(venv)` no início:
```
(venv) C:\Users\dulce\...\backend>
```

**Linux/Mac:**
```bash
python3 -m venv venv
source venv/bin/activate
```

---

### 5️⃣ INSTALAR TODAS AS DEPENDÊNCIAS (CRÍTICO!)

Com o ambiente virtual ativado, execute:

```bash
pip install -r requirements.txt
```

**Isso vai instalar:**

| Biblioteca | Versão | O que faz |
|-----------|--------|----------|
| Flask | 2.3.3 | Framework web principal |
| Flask-SQLAlchemy | 3.0.5 | Comunicação com banco de dados |
| Flask-JWT-Extended | 4.5.2 | Autenticação com tokens |
| Flask-CORS | 4.0.0 | Permitir comunicação frontend ↔️ backend |
| python-dotenv | 1.0.0 | Ler arquivo .env com configurações |
| PyMySQL | 1.1.0 | Driver para conectar MySQL |
| Werkzeug | 2.3.7 | Criptografia de senhas |
| PyJWT | 2.8.0 | Manipular tokens JWT |
| python-dateutil | 2.8.2 | Trabalhar com datas |

**Se tiver erro, instale separadamente:**
```bash
pip install python-dotenv
pip install flask
pip install flask-cors
pip install flask-sqlalchemy
pip install flask-jwt-extended
pip install pymysql
```

---

### 6️⃣ VERIFICAR ARQUIVO .env

Abra `backend/.env` e verifique se está assim:

```env
FLASK_ENV=development
FLASK_DEBUG=True

# Banco de Dados
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=cashhealth
DB_PORT=3306

# Segurança
JWT_SECRET_KEY=sua_chave_secreta_super_segura_aqui_2025
JWT_ACCESS_TOKEN_EXPIRES=86400

# Flask
FLASK_APP=app.py
```

⚠️ **IMPORTANTE:**
- `DB_PASSWORD=` está vazio porque seu MySQL não tem senha
- Se tiver senha, coloque: `DB_PASSWORD=sua_senha_aqui`
- Não compartilhe este arquivo!

---

### 7️⃣ INICIAR O BACKEND

Com o ambiente virtual **ainda ativado**, execute:

```bash
python app.py
```

**Você deve ver:**
```
✓ Banco de dados inicializado com sucesso!
 * Serving Flask app 'app'
 * Debug mode: on
 * WARNING: This is a development server...
 * Running on all addresses (0.0.0.0)
 * Running on http://127.0.0.1:5000
 * Running on http://192.168.x.x:5000
Press CTRL+C to quit
```

✅ **Backend está rodando!** NÃO FECHE ESTE TERMINAL!

---

### 8️⃣ INICIAR O FRONTEND

Abra um **NOVO terminal** (não feche o anterior!) e execute:

```bash
cd controle-financeiro
python -m http.server 8000
```

Você deve ver:
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
```

---

### 9️⃣ ACESSAR NO NAVEGADOR

Abra seu navegador em:

```
http://localhost:8000
```

✅ **Sistema funcionando!** Agora você pode:
- ✅ Criar uma conta
- ✅ Fazer login
- ✅ Registrar receitas
- ✅ Registrar despesas
- ✅ Gerenciar poupanças
- ✅ Ver gráficos

---

## 🧪 TESTAR A API

### Teste 1: API Respondendo

Abra um **terceiro terminal** e execute:

```bash
curl http://localhost:5000/api/health
```

Deve retornar:
```json
{"success":true,"message":"API está funcionando!"}
```

Se não funcionar, o backend NÃO está rodando!

---

### Teste 2: Registrar Usuário

```bash
curl -X POST http://localhost:5000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\": \"João Silva\", \"email\": \"joao@email.com\", \"password\": \"123456\", \"confirm_password\": \"123456\"}"
```

---

### Teste 3: Fazer Login

```bash
curl -X POST http://localhost:5000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\": \"joao@email.com\", \"password\": \"123456\"}"
```

Copie o `access_token` da resposta!

---

### Teste 4: Criar Transação

```bash
curl -X POST http://localhost:5000/api/transactions ^
  -H "Authorization: Bearer SEU_TOKEN_AQUI" ^
  -H "Content-Type: application/json" ^
  -d "{\"description\": \"Salário\", \"amount\": 3000, \"type\": \"income\", \"category\": \"salario\"}"
```

---

## 📊 ESTRUTURA DO BANCO DE DADOS

O banco de dados `cashhealth` possui 3 tabelas:

### Tabela: users
Armazena informações dos usuários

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
Armazena receitas e despesas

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
Armazena poupanças/cofrinhos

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

## 🔐 AUTENTICAÇÃO (JWT)

A API usa **JWT (JSON Web Token)**:

1. Usuário faz **login** → Recebe um **token**
2. Usa esse token em **cada requisição**
3. Token expira em **24 horas**

---

## 📡 PRINCIPAIS ENDPOINTS

### 🔓 SEM AUTENTICAÇÃO

```
POST /api/auth/register         → Criar conta
POST /api/auth/login            → Fazer login
```

### 🔒 COM AUTENTICAÇÃO (token necessário)

```
GET /api/transactions           → Listar transações
POST /api/transactions          → Criar transação
DELETE /api/transactions/{id}   → Deletar transação

GET /api/transactions/savings   → Listar poupanças
POST /api/transactions/savings  → Criar poupança
DELETE /api/transactions/savings/{id} → Deletar poupança
```

---

## 🐛 TROUBLESHOOTING

### ❌ "ModuleNotFoundError: No module named 'flask'"

**Solução:**
```bash
pip install -r requirements.txt
```

---

### ❌ "Can't connect to MySQL server"

**Checklist:**
- [ ] MySQL está rodando?
- [ ] Banco `cashhealth` foi criado?
- [ ] Credenciais em `.env` estão corretas?

**Teste:**
```bash
mysql -u root
```

---

### ❌ "Address already in use" para porta 5000

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Linux/Mac:**
```bash
lsof -i :5000
kill -9 <PID>
```

---

### ❌ "Failed to fetch" no navegador

**Causas:**
1. Backend não está rodando
2. Porta 5000 não está acessível
3. CORS bloqueando

**Solução:**
1. Verifique se `python app.py` está rodando
2. Teste: `curl http://localhost:5000/api/health`
3. Verifique os logs do terminal do backend

---

### ❌ "TypeError: 'NoneType' object is not subscriptable"

Significa que há um erro no banco de dados ou na conexão. Verifique:
- Banco `cashhealth` foi criado?
- MySQL está rodando?
- Arquivo `.env` está correto?

---

## ✅ CHECKLIST FINAL

Antes de considerar pronto:

- [ ] Python 3.8+ instalado
- [ ] MySQL rodando
- [ ] Banco `cashhealth` criado
- [ ] Dentro da pasta `backend`
- [ ] Ambiente virtual ativado
- [ ] `pip install -r requirements.txt` executado
- [ ] Arquivo `.env` verificado
- [ ] Backend rodando em `localhost:5000`
- [ ] Frontend rodando em `localhost:8000`
- [ ] Site acessível
- [ ] Consegue criar conta
- [ ] Consegue fazer login

---

## 📚 ARQUIVOS IMPORTANTES

| Arquivo | Função |
|---------|--------|
| `app.py` | Aplicação principal |
| `config.py` | Configurações |
| `models.py` | Estrutura das tabelas |
| `auth.py` | Rotas de login/cadastro |
| `transactions.py` | Rotas de transações |
| `.env` | Variáveis de ambiente |
| `requirements.txt` | Dependências Python |

---

## 🚀 PRÓXIMOS PASSOS

- Customize as categorias
- Adicione filtros avançados
- Implemente relatórios
- Configure deploy em produção
- Adicione testes automatizados

---

**Desenvolvido com ❤️ para CashHealth**

Última atualização: 19 de maio de 2026
