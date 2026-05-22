/**
 * Script principal - Controle de Finanças (versão com API)
 * Conecta ao backend Flask para gerenciar dados
 */

// Elementos de autenticação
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
const savingsForm = document.getElementById('savingsForm');
const savingsDescriptionInput = document.getElementById('savingsDescription');
const savingsAmountInput = document.getElementById('savingsAmount');
const totalSavingsEl = document.getElementById('totalSavings');
const savingsList = document.getElementById('savingsList');

// Variáveis de estado
let chart = null;
let currentUser = null;
let transactions = [];
let savings = [];
let isLoading = false;

// ============ FUNÇÕES AUXILIARES ============

const formatCurrency = value => {
    return Number(value).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
};

const showError = (element, message) => {
    element.textContent = message;
    console.error(message);
};

const clearError = (element) => {
    element.textContent = '';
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

// ============ AUTENTICAÇÃO ============

const checkAuth = async () => {
    const token = localStorage.getItem('access_token');
    
    if (token) {
        api.setToken(token);
        try {
            const response = await api.getCurrentUser();
            if (response.success) {
                currentUser = response.user;
                await loadUserData();
                showApp();
                return;
            }
        } catch (error) {
            console.warn('Token inválido, limpando...');
            api.clearToken();
        }
    }
    
    showAuth();
};

const showAuth = () => {
    authSection.classList.remove('hidden');
    appSection.classList.add('hidden');
};

const showApp = () => {
    authSection.classList.add('hidden');
    appSection.classList.remove('hidden');
    userNameEl.textContent = `Olá, ${currentUser.name}!`;
    renderTransactions();
    renderSavings();
    updateSummary();
    initChart();
};

const logout = () => {
    currentUser = null;
    transactions = [];
    savings = [];
    api.clearToken();
    showAuth();
};

// ============ CARREGAMENTO DE DADOS ============

const loadUserData = async () => {
    try {
        isLoading = true;
        
        // Carregar transações
        const transResponse = await api.getTransactions();
        if (transResponse.success) {
            transactions = transResponse.transactions || [];
        }
        
        // Carregar poupanças
        const savingsResponse = await api.getSavings();
        if (savingsResponse.success) {
            savings = savingsResponse.savings || [];
        }
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
        showError(loginError, 'Erro ao carregar seus dados. Tente fazer login novamente.');
    } finally {
        isLoading = false;
    }
};

// ============ TRANSAÇÕES ============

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
};

const updateChart = (incomes, expenses) => {
    if (chart) {
        chart.data.datasets[0].data = [incomes, expenses];
        chart.update();
    }
};

const initChart = () => {
    const incomes = transactions
        .filter(item => item.type === 'income')
        .reduce((sum, item) => sum + Number(item.amount), 0);
    const expenses = transactions
        .filter(item => item.type === 'expense')
        .reduce((sum, item) => sum + Number(item.amount), 0);

    if (chart) {
        chart.destroy();
    }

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
                        font: { size: 14 },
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

const addTransaction = async (description, amount, type, category) => {
    try {
        const response = await api.createTransaction(description, amount, type, category);
        
        if (response.success) {
            transactions.unshift(response.transaction);
            renderTransactions();
            updateSummary();
            return true;
        }
    } catch (error) {
        console.error('Erro ao criar transação:', error);
        alert('Erro ao criar transação. Tente novamente.');
        return false;
    }
};

const removeTransaction = async (id) => {
    try {
        const response = await api.deleteTransaction(id);
        
        if (response.success) {
            transactions = transactions.filter(t => t.id !== id);
            renderTransactions();
            updateSummary();
            return true;
        }
    } catch (error) {
        console.error('Erro ao deletar transação:', error);
        alert('Erro ao deletar transação. Tente novamente.');
        return false;
    }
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

const addSaving = async (description, amount) => {
    try {
        const response = await api.createSaving(description, amount);
        
        if (response.success) {
            savings.unshift(response.saving);
            renderSavings();
            return true;
        }
    } catch (error) {
        console.error('Erro ao criar poupança:', error);
        alert('Erro ao criar poupança. Tente novamente.');
        return false;
    }
};

const removeSaving = async (id) => {
    try {
        const response = await api.deleteSaving(id);
        
        if (response.success) {
            savings = savings.filter(s => s.id !== id);
            renderSavings();
            return true;
        }
    } catch (error) {
        console.error('Erro ao deletar poupança:', error);
        alert('Erro ao deletar poupança. Tente novamente.');
        return false;
    }
};

// ============ EVENT LISTENERS - AUTENTICAÇÃO ============

loginTab.addEventListener('click', () => {
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
    clearError(loginError);
});

registerTab.addEventListener('click', () => {
    registerTab.classList.add('active');
    loginTab.classList.remove('active');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
    clearError(registerError);
});

loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearError(loginError);

    if (isLoading) return;

    const email = loginEmail.value.trim().toLowerCase();
    const password = loginPassword.value;

    try {
        isLoading = true;
        const response = await api.login(email, password);
        
        if (response.success) {
            currentUser = response.user;
            await loadUserData();
            showApp();
            loginForm.reset();
        } else {
            showError(loginError, response.error || 'Erro ao fazer login');
        }
    } catch (error) {
        showError(loginError, error.message || 'Email ou senha incorretos');
    } finally {
        isLoading = false;
    }
});

registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearError(registerError);

    if (isLoading) return;

    const name = registerName.value.trim();
    const email = registerEmail.value.trim().toLowerCase();
    const password = registerPassword.value;
    const confirmPassword = registerConfirmPassword.value;

    try {
        isLoading = true;
        const response = await api.register(name, email, password, confirmPassword);
        
        if (response.success) {
            registerError.textContent = 'Conta criada com sucesso! Faça login.';
            registerError.style.color = '#16a34a';
            
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            loginForm.classList.add('active');
            registerForm.classList.remove('active');
            registerForm.reset();
            
            setTimeout(() => {
                registerError.textContent = '';
                registerError.style.color = '';
            }, 3000);
        } else {
            const errorMsg = Array.isArray(response.errors) 
                ? response.errors.join(', ') 
                : response.error;
            showError(registerError, errorMsg);
        }
    } catch (error) {
        showError(registerError, error.message || 'Erro ao cadastrar');
    } finally {
        isLoading = false;
    }
});

logoutBtn.addEventListener('click', logout);

switchAccountBtn.addEventListener('click', () => {
    if (confirm('Deseja trocar de conta? Você será desconectado.')) {
        logout();
    }
});

clearStorageBtn.addEventListener('click', async () => {
    if (confirm('Deseja realmente apagar todas as transações e reservas?')) {
        try {
            // Deletar todas as transações
            for (const transaction of transactions) {
                await api.deleteTransaction(transaction.id);
            }
            
            // Deletar todas as poupanças
            for (const saving of savings) {
                await api.deleteSaving(saving.id);
            }
            
            transactions = [];
            savings = [];
            renderTransactions();
            renderSavings();
            updateSummary();
        } catch (error) {
            alert('Erro ao limpar dados. Tente novamente.');
        }
    }
});

// ============ EVENT LISTENERS - TRANSAÇÕES ============

receiveForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const description = receiveDescriptionInput.value.trim();
    const amount = receiveAmountInput.value;

    if (!description || !amount || Number(amount) === 0) {
        alert('Preencha a descrição e informe um valor diferente de zero.');
        return;
    }

    if (isLoading) return;

    try {
        isLoading = true;
        const success = await addTransaction(description, amount, 'income', 'salario');
        if (success) {
            receiveForm.reset();
            receiveDescriptionInput.value = 'Salário';
        }
    } finally {
        isLoading = false;
    }
});

payForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const description = payDescriptionInput.value.trim();
    const amount = payAmountInput.value;

    if (!description || !amount || Number(amount) === 0) {
        alert('Preencha a descrição e informe um valor diferente de zero.');
        return;
    }

    if (isLoading) return;

    try {
        isLoading = true;
        const success = await addTransaction(description, amount, 'expense', 'outros');
        if (success) {
            payForm.reset();
        }
    } finally {
        isLoading = false;
    }
});

transactionsList.addEventListener('click', async (event) => {
    if (event.target.matches('.delete-button')) {
        const id = event.target.dataset.id;
        if (confirm('Deseja deletar esta transação?')) {
            await removeTransaction(parseInt(id));
        }
    }
});

savingsForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const description = savingsDescriptionInput.value.trim();
    const amount = savingsAmountInput.value;

    if (!description || !amount || Number(amount) === 0) {
        alert('Preencha a descrição e informe um valor diferente de zero.');
        return;
    }

    if (isLoading) return;

    try {
        isLoading = true;
        const success = await addSaving(description, amount);
        if (success) {
            savingsForm.reset();
        }
    } finally {
        isLoading = false;
    }
});

savingsList.addEventListener('click', async (event) => {
    if (event.target.matches('.delete-button')) {
        const id = event.target.dataset.savingsId;
        if (confirm('Deseja deletar esta reserva?')) {
            await removeSaving(parseInt(id));
        }
    }
});

// ============ INICIALIZAÇÃO ============

// Verificar autenticação ao carregar a página
document.addEventListener('DOMContentLoaded', checkAuth);
