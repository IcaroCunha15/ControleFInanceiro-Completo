/**
 * Configuração da API - Controle de Finanças
 * Este arquivo centraliza as chamadas à API backend
 */

const API_BASE_URL = 'http://localhost:5000/api';

class FinancialAPI {
    constructor() {
        this.token = localStorage.getItem('access_token');
    }

    /**
     * Define o token de autenticação
     */
    setToken(token) {
        this.token = token;
        localStorage.setItem('access_token', token);
    }

    /**
     * Limpa o token
     */
    clearToken() {
        this.token = null;
        localStorage.removeItem('access_token');
    }

    /**
     * Faz requisições à API com tratamento de erros
     */
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        const config = {
            method: options.method || 'GET',
            headers,
            ...options
        };

        if (options.body) {
            config.body = JSON.stringify(options.body);
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || `Erro ${response.status}`);
            }

            return data;
        } catch (error) {
            console.error('Erro na requisição:', error);
            throw error;
        }
    }

    // ========== AUTENTICAÇÃO ==========

    /**
     * Cadastro de novo usuário
     */
    async register(name, email, password, confirmPassword) {
        return this.request('/auth/register', {
            method: 'POST',
            body: {
                name,
                email,
                password,
                confirm_password: confirmPassword
            }
        });
    }

    /**
     * Login do usuário
     */
    async login(email, password) {
        const response = await this.request('/auth/login', {
            method: 'POST',
            body: { email, password }
        });

        if (response.success && response.access_token) {
            this.setToken(response.access_token);
        }

        return response;
    }

    /**
     * Obter dados do usuário atual
     */
    async getCurrentUser() {
        return this.request('/auth/me');
    }

    /**
     * Atualizar perfil do usuário
     */
    async updateProfile(name, currentPassword, newPassword) {
        return this.request('/auth/update-profile', {
            method: 'PUT',
            body: {
                name,
                current_password: currentPassword,
                new_password: newPassword
            }
        });
    }

    // ========== TRANSAÇÕES ==========

    /**
     * Listar transações do usuário
     */
    async getTransactions(filters = {}) {
        let endpoint = '/transactions';
        const params = new URLSearchParams();

        if (filters.type) params.append('type', filters.type);
        if (filters.category) params.append('category', filters.category);
        if (filters.startDate) params.append('start_date', filters.startDate);
        if (filters.endDate) params.append('end_date', filters.endDate);

        if (params.toString()) {
            endpoint += `?${params.toString()}`;
        }

        return this.request(endpoint);
    }

    /**
     * Criar nova transação
     */
    async createTransaction(description, amount, type, category) {
        return this.request('/transactions', {
            method: 'POST',
            body: {
                description,
                amount: parseFloat(amount),
                type,
                category
            }
        });
    }

    /**
     * Atualizar transação
     */
    async updateTransaction(id, data) {
        return this.request(`/transactions/${id}`, {
            method: 'PUT',
            body: data
        });
    }

    /**
     * Deletar transação
     */
    async deleteTransaction(id) {
        return this.request(`/transactions/${id}`, {
            method: 'DELETE'
        });
    }

    /**
     * Obter resumo de transações
     */
    async getSummary() {
        return this.request('/transactions/summary');
    }

    /**
     * Obter resumo mensal
     */
    async getMonthlySummary(year, month) {
        const endpoint = `/transactions/summary/monthly?year=${year}&month=${month}`;
        return this.request(endpoint);
    }

    // ========== POUPANÇA ==========

    /**
     * Listar reservas/poupanças
     */
    async getSavings() {
        return this.request('/transactions/savings');
    }

    /**
     * Criar nova reserva
     */
    async createSaving(description, amount) {
        return this.request('/transactions/savings', {
            method: 'POST',
            body: {
                description,
                amount: parseFloat(amount)
            }
        });
    }

    /**
     * Deletar reserva
     */
    async deleteSaving(id) {
        return this.request(`/transactions/savings/${id}`, {
            method: 'DELETE'
        });
    }

    /**
     * Obter total de poupanças
     */
    async getSavingsTotal() {
        const response = await this.getSavings();
        return response.total || 0;
    }
}

// Instância global da API
const api = new FinancialAPI();
