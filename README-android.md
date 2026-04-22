# Controle de Finanças - Migração para Android (Java)

Este documento é um README separado, criado para orientar a adaptação do frontend web atual para um aplicativo Android usando Java.

## Objetivo
Adaptar o app web `controle-financeiro` para Android Studio, mantendo as funcionalidades principais:
- login/cadastro local
- registro de transações
- cálculo de saldo
- histórico de transações
- cofrinho / reservas
- gráficos visuais

---

## Estrutura proposta para Android
### Modelos Java
- `model/User.java`
  - `String name`
  - `String email`
  - `String password`
  - `List<Transaction> transactions`
  - `List<Saving> savings`

- `model/Transaction.java`
  - `String description`
  - `double amount`
  - `String type` (`income` ou `expense`)
  - `String category`

- `model/Saving.java`
  - `String description`
  - `double amount`

### Activities
- `ui/LoginActivity.java`
  - Tela de login e cadastro
  - Alterna entre os modos `login` e `register`
  - Valida campos e gerencia sessão

- `ui/MainActivity.java`
  - Tela principal do app
  - Exibe resumo financeiro, formulário de transação, histórico e cofrinho
  - Atualiza gráficos e dados

### Adapters
- `adapter/TransactionAdapter.java`
  - Lista de transações com botão de excluir

- `adapter/SavingAdapter.java`
  - Lista de itens do cofrinho

### Utilitários
- `utils/StorageUtil.java`
  - Gerencia `SharedPreferences`
  - Salva e carrega usuários em JSON usando Gson

- `utils/CurrencyFormatter.java`
  - Formata valores para `R$ 0,00`

---

## Layouts Android sugeridos
### `activity_login.xml`
- Campos de entrada para nome, email, senha e confirmação de senha
- Botões para alternar entre login e cadastro
- Botão de envio do formulário
- `TextView` para mensagens de erro/validação

### `activity_main.xml`
- `TextView` de boas-vindas ao usuário
- Cards ou `LinearLayout` para saldo, entradas e saídas
- Formulário com `EditText`, `Spinner` e botões para nova transação
- `RecyclerView` para o histórico de transações
- `RecyclerView` para lista do cofrinho
- Área para gráficos (`PieChart` ou `BarChart`)

---

## Dependências recomendadas
Adicione ao `build.gradle` do módulo app:
```gradle
implementation 'com.google.code.gson:gson:2.10.1'
implementation 'com.github.PhilJay:MPAndroidChart:v3.1.0'
```

---

## Persistência de dados no Android
### `SharedPreferences` com JSON
- Use `SharedPreferences` para armazenar os dados locais do app.
- Serializar usuários e dados financeiros usando `Gson`.
- Chaves sugeridas:
  - `CONTROL_FINANCE_USERS`
  - `CONTROL_FINANCE_CURRENT_USER`

### Como estruturar
- Salve uma lista de `User` como JSON
- Carregue o usuário atual ao iniciar o app
- Atualize o usuário com novas transações e reservas

---

## Fluxo de autenticação
1. Iniciar app
2. Verificar se existe usuário salvo em `SharedPreferences`
3. Se existir, abrir `MainActivity`
4. Caso contrário, abrir `LoginActivity`
5. No cadastro:
   - validar nome, email, senha e confirmação
   - criar novo usuário
   - salvar no armazenamento
6. No login:
   - buscar usuário pelo email
   - verificar senha
   - carregar transações e reservas
7. Logout:
   - remover usuário atual
   - voltar para a tela de login

---

## Lógica principal do app
### Atualizar resumo
- Calcular totais de entradas e saídas a partir da lista de transações
- Saldo = entradas - saídas
- Atualizar `TextView`s de saldo, entradas e saídas
- Atualizar gráficos após cada mudança

### Histórico de transações
- Use `RecyclerView` para exibir cada transação
- Mostrar descrição, valor, tipo, categoria e ação de exclusão
- Atualizar adaptador sempre que alterar a lista

### Cofrinho
- Formulário com descrição e valor
- Lista de reservas exibida em `RecyclerView`
- Calcular total reservado e exibir no dashboard

### Gráficos
- Use `PieChart` para gastos por categoria
- Use `PieChart` ou `BarChart` para comparar entradas vs saídas
- Atualize os conjuntos de dados quando transações mudarem

---

## Mapeamento Web -> Android
| Web | Android (Java) |
|---|---|
| `index.html` | `activity_main.xml`, `activity_login.xml` |
| `styles.css` | `styles.xml`, `themes.xml`, `layout` XML |
| `script.js` | `LoginActivity.java`, `MainActivity.java`, classes utilitárias |
| `localStorage` | `SharedPreferences` / `Room` |
| `Chart.js` | `MPAndroidChart` |
| `select` | `Spinner` |
| `table` | `RecyclerView` |

---

## Exemplo de estrutura de pastas
```
app/src/main/java/com/seuapp/
  model/
    User.java
    Transaction.java
    Saving.java
  ui/
    LoginActivity.java
    MainActivity.java
  adapter/
    TransactionAdapter.java
    SavingAdapter.java
  utils/
    StorageUtil.java
    CurrencyFormatter.java
app/src/main/res/layout/
  activity_login.xml
  activity_main.xml
  item_transaction.xml
  item_saving.xml
```

---

## Recomendações de implementação
- Comece pela autenticação e fluxo de login/cadastro
- Depois implemente o formulário de transações e atualize o resumo
- Em seguida, adicione o cofrinho com lista de reservas
- Por último, conecte os gráficos à lógica de despesas e receitas

---

## Observação
Este arquivo é independente do `README.md` original do projeto. Ele serve apenas como guia de migração para Android Studio em Java.
