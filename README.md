# Controle de Finanças

Um aplicativo web completo para controle financeiro pessoal com sistema de autenticação.

## Funcionalidades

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

- **localStorage**: Todos os dados ficam salvos localmente no navegador
- **Usuários**: Lista de usuários cadastrados
- **Transações**: Histórico financeiro de cada usuário
- **Reservas**: Valores guardados no cofrinho

## Desenvolvimento

Tecnologias utilizadas:
- HTML5
- CSS3
- JavaScript (ES6+)
- Chart.js para gráficos

Para desenvolvimento local:
```bash
cd controle-financeiro
python -m http.server 8000
```

Acesse: http://localhost:8000
