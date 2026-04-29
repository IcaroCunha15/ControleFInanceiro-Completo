// Elementos de autenticação
// Aqui guardamos referências para a área de login/cadastro.
const authSection = document.getElementById('authSection');
const appSection = document.getElementById('appSection');
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const registerName = document.getElementById('registerName');
const registerEmail = document.getElementById('registerEmail');
const registerPassword = document.getElementById('registerPassword');
const registerConfirmPassword = document.getElementById('registerConfirmPassword');
const loginError = document.getElementById('loginError');
const registerError = document.getElementById('registerError');
const userNameEl = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');
const switchAccountBtn = document.getElementById('switchAccountBtn');

// Elementos do app
// Referências para itens de transação, gráficos e cofrinho.
const receiveForm = document.getElementById('receiveForm');
const receiveDescriptionInput = document.getElementById('receiveDescription');
const receiveAmountInput = document.getElementById('receiveAmount');
const payForm = document.getElementById('payForm');
const payDescriptionInput = document.getElementById('payDescription');
const payAmountInput = document.getElementById('payAmount');
const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const transactionsList = document.getElementById('transactionsList');
const transactionsCount = document.getElementById('transactionsCount');
const clearStorageBtn = document.getElementById('clearStorage');
const chartCanvas = document.getElementById('expenseChart');
const categoryChartCanvas = document.getElementById('categoryChart');
const savingsForm = document.getElementById('savingsForm');
const savingsDescriptionInput = document.getElementById('savingsDescription');
const savingsAmountInput = document.getElementById('savingsAmount');
const totalSavingsEl = document.getElementById('totalSavings');
const savingsList = document.getElementById('savingsList');

// Variáveis de estado
let chart = null;
let categoryChart = null;
let currentUser = null;
let transactions = [];
let savings = [];

// Chaves de localStorage para manter os dados do usuário entre atualizações de página.
const STORAGE_USERS = 'controle-financeiro-usuarios';
const STORAGE_CURRENT_USER = 'controle-financeiro-usuario-atual';
let users = JSON.parse(localStorage.getItem(STORAGE_USERS)) || [];

// Funções de autenticação
// Verifica se já existe um usuário logado no localStorage.
const checkAuth = () => {
    const savedUser = localStorage.getItem(STORAGE_CURRENT_USER);
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        loadUserData();
        showApp();
    } else {
        showAuth();
    }
};

// Exibe a tela de login/cadastro e oculta a área principal.
const showAuth = () => {
    authSection.classList.remove('hidden');
    appSection.classList.add('hidden');
};

// Exibe o app principal e oculta a tela de autenticação.
const showApp = () => {
    authSection.classList.add('hidden');
    appSection.classList.remove('hidden');
    userNameEl.textContent = `Olá, ${currentUser.name}!`;
    // Renderizar dados após mostrar a tela
    renderTransactions();
    renderSavings();
    updateSummary();
    initChart();
};

// Carrega dados (transações e reservas) do usuário atual.
const loadUserData = () => {
    const userData = users.find(user => user.email === currentUser.email);
    if (userData) {
        transactions = userData.transactions || [];
        savings = userData.savings || [];
    }
};

// Salva as transações e reservas no usuário atual do localStorage.
const saveUserData = () => {
    const userIndex = users.findIndex(user => user.email === currentUser.email);
    if (userIndex !== -1) {
        users[userIndex].transactions = transactions;
        users[userIndex].savings = savings;
        localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
    }
};

// Faz logout e volta para a tela de login/cadastro.
const logout = () => {
    currentUser = null;
    localStorage.removeItem(STORAGE_CURRENT_USER);
    transactions = [];
    savings = [];
    showAuth();
};

const formatCurrency = value => {
    const formatted = Number(value).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
    return formatted;
};

// Atualiza os indicadores principais do app: saldo, entradas, saídas e os gráficos.
const updateSummary = () => {
    const incomes = transactions
        .filter(item => item.type === 'income')
        .reduce((sum, item) => sum + Number(item.amount), 0);
    const expenses = transactions
        .filter(item => item.type === 'expense')
        .reduce((sum, item) => sum + Number(item.amount), 0);
    const balance = incomes - expenses;

    incomeEl.textContent = formatCurrency(incomes);
    expenseEl.textContent = formatCurrency(expenses);
    balanceEl.textContent = formatCurrency(balance);

    updateChart(incomes, expenses);
    updateCategoryChart();
};

const updateChart = (incomes, expenses) => {
    if (chart) {
        chart.data.datasets[0].data = [incomes, expenses];
        chart.update();
    }
};

const getCategoryLabel = category => {
    const labels = {
        alimentacao: 'Alimentação',
        aluguel: 'Aluguel',
        transporte: 'Transporte',
        entretenimento: 'Entretenimento',
        saude: 'Saúde',
        utilidades: 'Utilidades',
        outros: 'Outros',
        salario: 'Salário',
    };
    return labels[category] || category;
};

const updateCategoryChart = () => {
    const categoryExpenses = {};
    transactions
        .filter(item => item.type === 'expense')
        .forEach(expense => {
            const cat = expense.category || 'outros';
            categoryExpenses[cat] = (categoryExpenses[cat] || 0) + Number(expense.amount);
        });

    const categories = Object.keys(categoryExpenses).map(getCategoryLabel);
    const amounts = Object.values(categoryExpenses);

    if (categoryChart) {
        categoryChart.data.labels = categories;
        categoryChart.data.datasets[0].data = amounts;
        categoryChart.update();
    }
};

const initChart = () => {
    const incomes = transactions
        .filter(item => item.type === 'income')
        .reduce((sum, item) => sum + Number(item.amount), 0);
    const expenses = transactions
        .filter(item => item.type === 'expense')
        .reduce((sum, item) => sum + Number(item.amount), 0);

    chart = new Chart(chartCanvas, {
        type: 'doughnut',
        data: {
            labels: ['Entradas', 'Saídas'],
            datasets: [
                {
                    data: [incomes, expenses],
                    backgroundColor: ['#16a34a', '#dc2626'],
                    borderColor: '#ffffff',
                    borderWidth: 2,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 14,
                        },
                    },
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return formatCurrency(context.parsed);
                        },
                    },
                },
            },
        },
    });

    initCategoryChart();
};

const initCategoryChart = () => {
    const categoryExpenses = {};
    transactions
        .filter(item => item.type === 'expense')
        .forEach(expense => {
            const cat = expense.category || 'outros';
            categoryExpenses[cat] = (categoryExpenses[cat] || 0) + Number(expense.amount);
        });

    const categories = Object.keys(categoryExpenses).map(getCategoryLabel);
    const amounts = Object.values(categoryExpenses);

    const colors = [
        '#3b82f6',
        '#8b5cf6',
        '#ec4899',
        '#f59e0b',
        '#10b981',
        '#f97316',
        '#6366f1',
    ];

    categoryChart = new Chart(categoryChartCanvas, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [
                {
                    data: amounts,
                    backgroundColor: colors,
                    borderColor: '#ffffff',
                    borderWidth: 2,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 14,
                        },
                    },
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return formatCurrency(context.parsed);
                        },
                    },
                },
            },
        },
    });
};

// Renderiza a lista de transações na tabela do histórico.
const renderTransactions = () => {
    transactionsList.innerHTML = '';

    if (transactions.length === 0) {
        transactionsCount.textContent = 'Nenhuma transação registrada';
        return;
    }

    transactionsCount.textContent = `${transactions.length} transação${transactions.length > 1 ? 's' : ''}`;

    transactions.forEach(transaction => {
        const row = document.createElement('tr');
        const amountClass = transaction.type === 'income' ? 'value-income' : 'value-expense';

        row.innerHTML = `
            <td>${transaction.description}</td>
            <td class="${amountClass}">${formatCurrency(transaction.amount)}</td>
            <td>${transaction.type === 'income' ? 'Entrada' : 'Saída'}</td>
            <td>${transaction.category ? getCategoryLabel(transaction.category) : '-'}</td>
            <td><button class="delete-button" data-id="${transaction.id}">Excluir</button></td>
        `;

        transactionsList.appendChild(row);
    });
};

const saveTransactions = () => {
    saveUserData();
};

const addTransaction = transaction => {
    transactions.unshift(transaction);
    saveTransactions();
    renderTransactions();
    updateSummary();
};

const removeTransaction = id => {
    transactions = transactions.filter(transaction => transaction.id !== id);
    saveTransactions();
    renderTransactions();
    updateSummary();
};

const saveSavings = () => {
    saveUserData();
};

const addSavings = saving => {
    savings.unshift(saving);
    saveSavings();
    renderSavings();
};

const removeSavings = id => {
    savings = savings.filter(saving => saving.id !== id);
    saveSavings();
    renderSavings();
};

const renderSavings = () => {
    savingsList.innerHTML = '';
    let total = 0;

    savings.forEach(saving => {
        total += Number(saving.amount);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${saving.description}</td>
            <td class="value-income">${formatCurrency(saving.amount)}</td>
            <td><button class="delete-button" data-savings-id="${saving.id}">Excluir</button></td>
        `;
        savingsList.appendChild(row);
    });

    totalSavingsEl.textContent = formatCurrency(total);
};

receiveForm.addEventListener('submit', event => {
    event.preventDefault();

    const description = receiveDescriptionInput.value.trim();
    const amount = receiveAmountInput.value;

    if (description === '' || amount === '' || Number(amount) === 0) {
        alert('Preencha a descrição e informe um valor diferente de zero.');
        return;
    }

    addTransaction({
        id: Date.now().toString(),
        description,
        amount: Number(amount),
        type: 'income',
        category: 'salario',
    });

    receiveForm.reset();
    receiveDescriptionInput.value = 'Salário';
});

payForm.addEventListener('submit', event => {
    event.preventDefault();

    const description = payDescriptionInput.value.trim();
    const amount = payAmountInput.value;

    if (description === '' || amount === '' || Number(amount) === 0) {
        alert('Preencha a descrição e informe um valor diferente de zero.');
        return;
    }

    addTransaction({
        id: Date.now().toString(),
        description,
        amount: Number(amount),
        type: 'expense',
        category: 'outros',
    });

    payForm.reset();
});

transactionsList.addEventListener('click', event => {
    if (event.target.matches('.delete-button')) {
        const id = event.target.dataset.id;
        removeTransaction(id);
    }
});

savingsForm.addEventListener('submit', event => {
    event.preventDefault();

    const description = savingsDescriptionInput.value.trim();
    const amount = savingsAmountInput.value;

    if (description === '' || amount === '' || Number(amount) === 0) {
        alert('Preencha a descrição e informe um valor diferente de zero.');
        return;
    }

    addSavings({
        id: Date.now().toString(),
        description,
        amount: Number(amount),
    });

    savingsForm.reset();
});

// Event listeners de autenticação
// Alterna entre as abas de login e cadastro.
loginTab.addEventListener('click', () => {
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
    loginError.textContent = '';
});

registerTab.addEventListener('click', () => {
    registerTab.classList.add('active');
    loginTab.classList.remove('active');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
    registerError.textContent = '';
});

loginForm.addEventListener('submit', event => {
    event.preventDefault();
    loginError.textContent = '';

    const email = loginEmail.value.trim().toLowerCase();
    const password = loginPassword.value;

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = { email: user.email, name: user.name };
        localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify(currentUser));
        loadUserData();
        showApp();
        loginForm.reset();
    } else {
        loginError.textContent = 'Email ou senha incorretos.';
    }
});

registerForm.addEventListener('submit', event => {
    event.preventDefault();
    registerError.textContent = '';

    const name = registerName.value.trim();
    const email = registerEmail.value.trim().toLowerCase();
    const password = registerPassword.value;
    const confirmPassword = registerConfirmPassword.value;

    if (password !== confirmPassword) {
        registerError.textContent = 'As senhas não coincidem.';
        return;
    }

    if (password.length < 6) {
        registerError.textContent = 'A senha deve ter pelo menos 6 caracteres.';
        return;
    }

    if (users.some(u => u.email === email)) {
        registerError.textContent = 'Este email já está cadastrado.';
        return;
    }

    const newUser = {
        name,
        email,
        password,
        transactions: [],
        savings: []
    };

    users.push(newUser);
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users));

    registerError.textContent = 'Conta criada com sucesso! Faça login.';
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
    registerForm.reset();
});

logoutBtn.addEventListener('click', logout);

switchAccountBtn.addEventListener('click', () => {
    if (confirm('Deseja trocar de conta? Você será desconectado.')) {
        logout();
    }
});

clearStorageBtn.addEventListener('click', () => {
    if (confirm('Deseja realmente apagar todas as transações e reservas?')) {
        transactions = [];
        savings = [];
        saveUserData();
        renderTransactions();
        renderSavings();
        updateSummary();
    }
});

// Elementos do Admin
const adminBtn = document.getElementById('adminBtn');
const adminModal = document.getElementById('adminModal');
const closeAdminModal = document.getElementById('closeAdminModal');
const adminPassword = document.getElementById('adminPassword');
const adminLoginBtn = document.getElementById('adminLoginBtn');
const adminLogin = document.getElementById('adminLogin');
const adminPanel = document.getElementById('adminPanel');
const adminError = document.getElementById('adminError');
const adminUsersList = document.getElementById('adminUsersList');
const adminEditPanel = document.getElementById('adminEditPanel');
const adminEditForm = document.getElementById('adminEditForm');
const adminEditName = document.getElementById('adminEditName');
const adminEditEmail = document.getElementById('adminEditEmail');
const adminEditPassword = document.getElementById('adminEditPassword');
const adminCancelEdit = document.getElementById('adminCancelEdit');
const adminEditError = document.getElementById('adminEditError');

// Senha do admin (pode mudar se quiser)
const ADMIN_PASSWORD = 'admin123';

// Abrir modal de admin
adminBtn.addEventListener('click', () => {
    adminModal.classList.remove('hidden');
    adminLogin.classList.remove('hidden');
    adminPanel.classList.add('hidden');
    adminPassword.value = '';
    adminError.textContent = '';
});

// Fechar modal de admin
closeAdminModal.addEventListener('click', () => {
    adminModal.classList.add('hidden');
});

// Fechar ao clicar fora do modal
adminModal.addEventListener('click', (e) => {
    if (e.target === adminModal) {
        adminModal.classList.add('hidden');
    }
});

// Login no admin
adminLoginBtn.addEventListener('click', () => {
    if (adminPassword.value === ADMIN_PASSWORD) {
        adminLogin.classList.add('hidden');
        adminPanel.classList.remove('hidden');
        renderAdminUsers();
    } else {
        adminError.textContent = 'Senha incorreta.';
    }
});

let currentAdminEditEmail = null;

// Renderizar lista de usuários no admin
const renderAdminUsers = () => {
    const allUsers = JSON.parse(localStorage.getItem(STORAGE_USERS)) || [];
    adminUsersList.innerHTML = allUsers.map(user => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.transactions ? user.transactions.length : 0}</td>
            <td>${user.savings ? user.savings.length : 0}</td>
            <td>
                <button class="secondary-button admin-action-button" data-action="edit" data-email="${user.email}">Editar</button>
                <button class="secondary-button admin-action-button" data-action="delete" data-email="${user.email}">Excluir</button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="5">Nenhum usuário cadastrado</td></tr>';
};

const openAdminEdit = email => {
    const allUsers = JSON.parse(localStorage.getItem(STORAGE_USERS)) || [];
    const user = allUsers.find(u => u.email === email);
    if (!user) return;

    currentAdminEditEmail = email;
    adminEditName.value = user.name;
    adminEditEmail.value = user.email;
    adminEditPassword.value = '';
    adminEditError.textContent = '';
    adminEditPanel.classList.remove('hidden');
};

const closeAdminEdit = () => {
    currentAdminEditEmail = null;
    adminEditPanel.classList.add('hidden');
    adminEditForm.reset();
};

const saveAdminEdit = event => {
    event.preventDefault();
    const name = adminEditName.value.trim();
    const email = adminEditEmail.value.trim().toLowerCase();
    const password = adminEditPassword.value;

    if (!name || !email) {
        adminEditError.textContent = 'Nome e email são obrigatórios.';
        return;
    }

    const allUsers = JSON.parse(localStorage.getItem(STORAGE_USERS)) || [];
    const existingIndex = allUsers.findIndex(u => u.email === currentAdminEditEmail);
    if (existingIndex === -1) {
        adminEditError.textContent = 'Usuário não encontrado.';
        return;
    }

    if (email !== currentAdminEditEmail && allUsers.some(u => u.email === email)) {
        adminEditError.textContent = 'Email já cadastrado para outro usuário.';
        return;
    }

    allUsers[existingIndex].name = name;
    allUsers[existingIndex].email = email;
    if (password) {
        allUsers[existingIndex].password = password;
    }

    localStorage.setItem(STORAGE_USERS, JSON.stringify(allUsers));

    if (currentUser && currentUser.email === currentAdminEditEmail) {
        currentUser.email = email;
        currentUser.name = name;
        localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify(currentUser));
    }

    closeAdminEdit();
    renderAdminUsers();
};

const deleteAdminUser = email => {
    if (!confirm('Deseja realmente excluir este usuário e todos os seus dados?')) return;
    let allUsers = JSON.parse(localStorage.getItem(STORAGE_USERS)) || [];
    allUsers = allUsers.filter(u => u.email !== email);
    localStorage.setItem(STORAGE_USERS, JSON.stringify(allUsers));

    if (currentUser && currentUser.email === email) {
        logout();
    }

    renderAdminUsers();
};

adminUsersList.addEventListener('click', event => {
    const action = event.target.dataset.action;
    const email = event.target.dataset.email;
    if (!action || !email) return;

    if (action === 'edit') {
        openAdminEdit(email);
    }
    if (action === 'delete') {
        deleteAdminUser(email);
    }
});

adminCancelEdit.addEventListener('click', closeAdminEdit);
adminEditForm.addEventListener('submit', saveAdminEdit);


// Verificar autenticação ao carregar a página
checkAuth();
