from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, Transaction, Saving, User
from datetime import datetime, timedelta
from decimal import Decimal

transactions_bp = Blueprint('transactions', __name__, url_prefix='/api/transactions')

# ============ TRANSAÇÕES ============

@transactions_bp.route('', methods=['GET'])
@jwt_required()
def get_transactions():
    """Retorna todas as transações do usuário"""
    user_id = get_jwt_identity()
    
    # Parâmetros opcionais para filtro
    transaction_type = request.args.get('type')  # 'income' ou 'expense'
    category = request.args.get('category')
    start_date = request.args.get('start_date')
    end_date = request.args.get('end_date')
    
    query = Transaction.query.filter_by(user_id=user_id)
    
    # Aplicar filtros
    if transaction_type and transaction_type in ['income', 'expense']:
        query = query.filter_by(type=transaction_type)
    
    if category:
        query = query.filter_by(category=category)
    
    if start_date:
        try:
            start = datetime.fromisoformat(start_date)
            query = query.filter(Transaction.created_at >= start)
        except ValueError:
            return jsonify({'success': False, 'error': 'Data inválida'}), 400
    
    if end_date:
        try:
            end = datetime.fromisoformat(end_date)
            query = query.filter(Transaction.created_at <= end)
        except ValueError:
            return jsonify({'success': False, 'error': 'Data inválida'}), 400
    
    transactions = query.order_by(Transaction.created_at.desc()).all()
    
    return jsonify({
        'success': True,
        'count': len(transactions),
        'transactions': [t.to_dict() for t in transactions]
    }), 200

@transactions_bp.route('/<int:transaction_id>', methods=['GET'])
@jwt_required()
def get_transaction(transaction_id):
    """Retorna uma transação específica"""
    user_id = get_jwt_identity()
    transaction = Transaction.query.filter_by(
        id=transaction_id,
        user_id=user_id
    ).first()
    
    if not transaction:
        return jsonify({'success': False, 'error': 'Transação não encontrada'}), 404
    
    return jsonify({
        'success': True,
        'transaction': transaction.to_dict()
    }), 200

@transactions_bp.route('', methods=['POST'])
@jwt_required()
def create_transaction():
    """Cria uma nova transação"""
    user_id = get_jwt_identity()
    data = request.get_json()
    
    # Validação
    if not data.get('description') or not data.get('description').strip():
        return jsonify({'success': False, 'error': 'Descrição é obrigatória'}), 400
    
    if not data.get('amount') or float(data['amount']) <= 0:
        return jsonify({'success': False, 'error': 'Valor deve ser maior que zero'}), 400
    
    if data.get('type') not in ['income', 'expense']:
        return jsonify({'success': False, 'error': 'Tipo deve ser "income" ou "expense"'}), 400
    
    try:
        transaction = Transaction(
            user_id=user_id,
            description=data['description'].strip(),
            amount=Decimal(str(data['amount'])),
            type=data['type'],
            category=data.get('category', 'outros')
        )
        
        db.session.add(transaction)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Transação criada com sucesso!',
            'transaction': transaction.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': f'Erro ao criar transação: {str(e)}'
        }), 500

@transactions_bp.route('/<int:transaction_id>', methods=['PUT'])
@jwt_required()
def update_transaction(transaction_id):
    """Atualiza uma transação"""
    user_id = get_jwt_identity()
    transaction = Transaction.query.filter_by(
        id=transaction_id,
        user_id=user_id
    ).first()
    
    if not transaction:
        return jsonify({'success': False, 'error': 'Transação não encontrada'}), 404
    
    data = request.get_json()
    
    if 'description' in data and data['description'].strip():
        transaction.description = data['description'].strip()
    
    if 'amount' in data and float(data['amount']) > 0:
        transaction.amount = Decimal(str(data['amount']))
    
    if 'type' in data and data['type'] in ['income', 'expense']:
        transaction.type = data['type']
    
    if 'category' in data:
        transaction.category = data['category']
    
    try:
        db.session.commit()
        return jsonify({
            'success': True,
            'message': 'Transação atualizada com sucesso!',
            'transaction': transaction.to_dict()
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': f'Erro ao atualizar transação: {str(e)}'
        }), 500

@transactions_bp.route('/<int:transaction_id>', methods=['DELETE'])
@jwt_required()
def delete_transaction(transaction_id):
    """Deleta uma transação"""
    user_id = get_jwt_identity()
    transaction = Transaction.query.filter_by(
        id=transaction_id,
        user_id=user_id
    ).first()
    
    if not transaction:
        return jsonify({'success': False, 'error': 'Transação não encontrada'}), 404
    
    try:
        db.session.delete(transaction)
        db.session.commit()
        return jsonify({
            'success': True,
            'message': 'Transação deletada com sucesso!'
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': f'Erro ao deletar transação: {str(e)}'
        }), 500

# ============ RESUMO/ANÁLISE ============

@transactions_bp.route('/summary', methods=['GET'])
@jwt_required()
def get_summary():
    """Retorna resumo de entradas, saídas e saldo"""
    user_id = get_jwt_identity()
    
    transactions = Transaction.query.filter_by(user_id=user_id).all()
    
    total_income = sum(
        float(t.amount) for t in transactions if t.type == 'income'
    )
    total_expense = sum(
        float(t.amount) for t in transactions if t.type == 'expense'
    )
    balance = total_income - total_expense
    
    return jsonify({
        'success': True,
        'summary': {
            'total_income': total_income,
            'total_expense': total_expense,
            'balance': balance,
            'transaction_count': len(transactions)
        }
    }), 200

@transactions_bp.route('/summary/monthly', methods=['GET'])
@jwt_required()
def get_monthly_summary():
    """Retorna resumo mensal"""
    user_id = get_jwt_identity()
    year = request.args.get('year', datetime.now().year, type=int)
    month = request.args.get('month', datetime.now().month, type=int)
    
    transactions = Transaction.query.filter_by(user_id=user_id).filter(
        db.extract('year', Transaction.created_at) == year,
        db.extract('month', Transaction.created_at) == month
    ).all()
    
    total_income = sum(
        float(t.amount) for t in transactions if t.type == 'income'
    )
    total_expense = sum(
        float(t.amount) for t in transactions if t.type == 'expense'
    )
    
    return jsonify({
        'success': True,
        'month': month,
        'year': year,
        'summary': {
            'total_income': total_income,
            'total_expense': total_expense,
            'balance': total_income - total_expense
        }
    }), 200

# ============ RESERVAS/POUPANÇA ============

@transactions_bp.route('/savings', methods=['GET'])
@jwt_required()
def get_savings():
    """Retorna todas as reservas do usuário"""
    user_id = get_jwt_identity()
    savings = Saving.query.filter_by(user_id=user_id).order_by(
        Saving.created_at.desc()
    ).all()
    
    total = sum(float(s.amount) for s in savings)
    
    return jsonify({
        'success': True,
        'count': len(savings),
        'total': total,
        'savings': [s.to_dict() for s in savings]
    }), 200

@transactions_bp.route('/savings', methods=['POST'])
@jwt_required()
def create_saving():
    """Cria uma nova reserva"""
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if not data.get('description') or not data.get('description').strip():
        return jsonify({'success': False, 'error': 'Descrição é obrigatória'}), 400
    
    if not data.get('amount') or float(data['amount']) <= 0:
        return jsonify({'success': False, 'error': 'Valor deve ser maior que zero'}), 400
    
    try:
        saving = Saving(
            user_id=user_id,
            description=data['description'].strip(),
            amount=Decimal(str(data['amount']))
        )
        
        db.session.add(saving)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Reserva criada com sucesso!',
            'saving': saving.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': f'Erro ao criar reserva: {str(e)}'
        }), 500

@transactions_bp.route('/savings/<int:saving_id>', methods=['DELETE'])
@jwt_required()
def delete_saving(saving_id):
    """Deleta uma reserva"""
    user_id = get_jwt_identity()
    saving = Saving.query.filter_by(id=saving_id, user_id=user_id).first()
    
    if not saving:
        return jsonify({'success': False, 'error': 'Reserva não encontrada'}), 404
    
    try:
        db.session.delete(saving)
        db.session.commit()
        return jsonify({
            'success': True,
            'message': 'Reserva deletada com sucesso!'
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': f'Erro ao deletar reserva: {str(e)}'
        }), 500
