# 📚 ÍNDICE DE DOCUMENTAÇÃO

Bem-vindo! Aqui está o **mapa de documentação** do projeto.

---

## 🎯 ESCOLHA SEU CAMINHO

### ⚡ "Estou com pressa!" (5 minutos)

Leia: **[QUICK_START.md](./QUICK_START.md)**

Contém:
- Passo a passo minimalista
- Apenas comandos essenciais
- Erros mais comuns

---

### 📖 "Quero entender tudo!" (30 minutos)

Leia: **[GUIA_COMPLETO.md](./GUIA_COMPLETO.md)**

Contém:
- Instalação passo a passo
- Cada variável explicada
- Todos os comandos
- Testes e validação
- Troubleshooting avançado
- Exemplos de requisições
- Explicação do banco de dados

**👉 COMECE POR AQUI SE FOR A PRIMEIRA VEZ**

---

### 🔧 "Sou desenvolvedor!" (técnico)

Leia: **[backend/README.md](./backend/README.md)**

Contém:
- API endpoints
- Estrutura técnica
- Modelos de dados
- Autenticação JWT
- Variáveis de ambiente
- Dependências

---

## 📁 ESTRUTURA DO PROJETO

```
controle-financeiro/
│
├── 📄 README.md                  ← Visão geral do projeto
├── 📄 QUICK_START.md             ← ⚡ Início rápido (5 min)
├── 📄 GUIA_COMPLETO.md           ← 📖 Guia detalhado (30 min)
├── 📄 DOCUMENTACAO.md            ← Este arquivo
│
├── 📄 index.html                 ← Frontend (UI)
├── 📄 styles.css                 ← Estilos
├── 📄 script-api.js              ← Lógica principal
├── 📄 api-config.js              ← Configuração de API
│
└── backend/                      ← API Python/Flask
    ├── app.py                    ← Aplicação
    ├── config.py                 ← Configurações
    ├── models.py                 ← Modelos
    ├── auth.py                   ← Autenticação
    ├── transactions.py           ← Transações
    ├── requirements.txt          ← Dependências
    ├── .env                      ← Variáveis de ambiente
    └── README.md                 ← Documentação técnica
```

---

## 🚀 COMEÇAR AGORA

### Opção 1: Rápido (5 min)

```bash
1. Abrir QUICK_START.md
2. Seguir os passos numerados
3. Pronto!
```

### Opção 2: Completo (30 min)

```bash
1. Abrir GUIA_COMPLETO.md
2. Seguir TODAS as seções
3. Entender cada passo
4. Pronto!
```

### Opção 3: Técnico (desenvolvedor)

```bash
1. Abrir backend/README.md
2. Ver endpoints
3. Testar com curl
4. Pronto!
```

---

## ❓ DÚVIDAS FREQUENTES

### P: Por onde começo?
**R:** Se for a primeira vez, leia [GUIA_COMPLETO.md](./GUIA_COMPLETO.md)

### P: Tenho pressa
**R:** Leia [QUICK_START.md](./QUICK_START.md)

### P: Como testo a API?
**R:** Veja seção "Testar a API" em [GUIA_COMPLETO.md](./GUIA_COMPLETO.md)

### P: Recebo erro "Can't connect to MySQL"
**R:** Veja "Troubleshooting" em [GUIA_COMPLETO.md](./GUIA_COMPLETO.md)

### P: Qual é a senha do MySQL?
**R:** Está vazia (sem senha). Se tiver, altere em `.env`

### P: Backend não inicia
**R:** Verifique se Python 3.8+ está instalado e banco de dados criado

### P: Frontend não carrega
**R:** Verifique se `python -m http.server 8000` está rodando

### P: Token expirado
**R:** Faça login novamente. Tokens JWT expiram em 24 horas

---

## 📞 PRECISA DE AJUDA?

1. **Erro específico?** → Procure em "Troubleshooting"
2. **Comando não funciona?** → Copie de um dos guias
3. **Quer entender tudo?** → Leia GUIA_COMPLETO.md
4. **Pressa?** → Leia QUICK_START.md

---

## ✅ CHECKLIST FINAL

Antes de considerar pronto:

- [ ] Python 3.8+ instalado
- [ ] MySQL rodando
- [ ] Banco `cashhealth` criado
- [ ] Backend em `localhost:5000`
- [ ] Frontend em `localhost:8000`
- [ ] Consegue criar conta
- [ ] Consegue fazer login
- [ ] Consegue registrar transação
- [ ] Vê gráficos atualizando

---

## 🎓 PRÓXIMOS PASSOS

Depois de rodar com sucesso:

1. Customize as categorias
2. Adicione novos endpoints
3. Implemente relatórios
4. Configure deploy em produção
5. Adicione testes automatizados

---

## 📝 RESUMO RÁPIDO

| Arquivo | Conteúdo | Tempo |
|---------|----------|-------|
| QUICK_START.md | Comandos básicos | 5 min |
| GUIA_COMPLETO.md | Tudo detalhado | 30 min |
| backend/README.md | API técnica | 15 min |
| README.md | Visão geral | 2 min |

---

**Boa sorte! 🚀**

Desenvolvido com ❤️ para CashHealth
