# ⚡ INÍCIO RÁPIDO - 5 MINUTOS

Comece em poucos minutos!

---

## 📦 ANTES DE COMEÇAR

Você precisa ter instalado:
- ✅ **Python 3.8+** → https://python.org/downloads
- ✅ **MySQL 8.0+** → https://dev.mysql.com/downloads
- ✅ **Editor** (VS Code recomendado)

Verifique:
```bash
python --version
mysql --version
```

---

## 1️⃣ CRIAR BANCO DE DADOS

Abra **MySQL Workbench** e execute:

```sql
CREATE DATABASE cashhealth;
```

✅ Pronto!

---

## 2️⃣ INICIAR BACKEND

Abra PowerShell na pasta `backend`:

```bash
cd backend

# Criar ambiente virtual
python -m venv venv

# Ativar
.\venv\Scripts\Activate.ps1

# Instalar tudo
pip install -r requirements.txt
pip install python-dotenv

# Rodar
python app.py
```

**Deve aparecer:**
```
✓ Banco de dados inicializado com sucesso!
 * Running on http://127.0.0.1:5000
```

✅ **NÃO FECHE ESTE TERMINAL!**

---

## 3️⃣ INICIAR FRONTEND

Abra um **NOVO PowerShell** na pasta principal:

```bash
cd controle-financeiro
python -m http.server 8000
```

**Deve aparecer:**
```
Serving HTTP on 0.0.0.0 port 8000
```

✅ Pronto!

---

## 4️⃣ ACESSAR

Abra seu navegador em:

```
http://localhost:8000
```

✅ **Sistema funcionando!**

---

## 📝 ARQUIVO .env

O arquivo `backend/.env` já está configurado corretamente:

```env
DB_PASSWORD=         ← Está vazio (seu MySQL não tem senha)
```

Se sua senha for diferente, altere para:
```env
DB_PASSWORD=sua_senha_aqui
```

---

## ❌ ERROS COMUNS

### "Error: [MySQL] Access denied for user 'root'"

Seu MySQL precisa estar **sem senha** (ou altere em `.env`):

```env
DB_PASSWORD=         ← Deixe vazio se MySQL sem senha
```

Se tiver senha:
```env
DB_PASSWORD=sua_senha_aqui
```

### "ModuleNotFoundError: No module named 'flask'"

Execute na pasta backend:
```bash
pip install -r requirements.txt
pip install python-dotenv
```

### "Can't connect to MySQL server"

- MySQL está rodando?
- Banco `cashhealth` foi criado?
- Credenciais em `.env` corretas?

Teste:
```bash
mysql -u root
```

### "Address already in use" (porta 5000)

Algo está usando essa porta. Mate o processo:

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

### "Failed to fetch" no navegador

1. Backend não está rodando? (Passo 2)
2. Teste: `curl http://localhost:5000/api/health`
3. Verifique logs do terminal

---

## 📚 DOCUMENTAÇÃO

### Rápido (Este arquivo)
⚡ Comece em 5 minutos

### Completo
📖 [GUIA_COMPLETO.md](./GUIA_COMPLETO.md)
- Passo a passo detalhado
- Todos os comandos
- Troubleshooting avançado
- Exemplos de API

### Técnico
🔧 [backend/README.md](./backend/README.md)
- API endpoints
- Estrutura de dados
- Autenticação JWT
- Variáveis de ambiente

---

## 🎯 PRÓXIMAS AÇÕES

1. ✅ Criar uma conta
2. ✅ Fazer login
3. ✅ Registrar uma receita
4. ✅ Registrar uma despesa
5. ✅ Ver gráficos
6. ✅ Testar poupança

---

**Desenvolvido com ❤️**
