from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from models import db, User
from functools import wraps

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

def validate_registration_data(data):
    """Valida dados de cadastro"""
    errors = []
    
    if not data.get('name') or len(data.get('name', '').strip()) < 3:
        errors.append('Nome deve ter pelo menos 3 caracteres')
    
    if not data.get('email') or '@' not in data.get('email', ''):
        errors.append('Email inválido')
    
    if not data.get('password') or len(data.get('password', '')) < 6:
        errors.append('Senha deve ter pelo menos 6 caracteres')
    
    if data.get('password') != data.get('confirm_password'):
        errors.append('As senhas não coincidem')
    
    return errors

@auth_bp.route('/register', methods=['POST'])
def register():
    """Cadastro de novo usuário"""
    data = request.get_json()
    
    # Validação
    errors = validate_registration_data(data)
    if errors:
        return jsonify({'success': False, 'errors': errors}), 400
    
    # Verifica se email já existe
    if User.query.filter_by(email=data['email'].lower()).first():
        return jsonify({
            'success': False,
            'error': 'Este email já está cadastrado'
        }), 409
    
    try:
        # Cria novo usuário
        new_user = User(
            name=data['name'].strip(),
            email=data['email'].lower().strip()
        )
        new_user.set_password(data['password'])
        
        db.session.add(new_user)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Usuário cadastrado com sucesso!',
            'user': new_user.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': f'Erro ao cadastrar usuário: {str(e)}'
        }), 500

@auth_bp.route('/login', methods=['POST'])
def login():
    """Login de usuário"""
    data = request.get_json()
    
    if not data.get('email') or not data.get('password'):
        return jsonify({
            'success': False,
            'error': 'Email e senha são obrigatórios'
        }), 400
    
    # Busca usuário
    user = User.query.filter_by(email=data['email'].lower()).first()
    
    if not user or not user.check_password(data['password']):
        return jsonify({
            'success': False,
            'error': 'Email ou senha incorretos'
        }), 401
    
    # Gera token JWT
    access_token = create_access_token(identity=user.id)
    
    return jsonify({
        'success': True,
        'message': 'Login realizado com sucesso!',
        'access_token': access_token,
        'user': user.to_dict()
    }), 200

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    """Retorna dados do usuário autenticado"""
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user:
        return jsonify({'success': False, 'error': 'Usuário não encontrado'}), 404
    
    return jsonify({
        'success': True,
        'user': user.to_dict()
    }), 200

@auth_bp.route('/update-profile', methods=['PUT'])
@jwt_required()
def update_profile():
    """Atualiza perfil do usuário"""
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user:
        return jsonify({'success': False, 'error': 'Usuário não encontrado'}), 404
    
    data = request.get_json()
    
    if 'name' in data and data['name'].strip():
        user.name = data['name'].strip()
    
    if 'new_password' in data and data['new_password']:
        if len(data['new_password']) < 6:
            return jsonify({
                'success': False,
                'error': 'Nova senha deve ter pelo menos 6 caracteres'
            }), 400
        
        # Verifica senha atual
        if not data.get('current_password') or not user.check_password(data['current_password']):
            return jsonify({
                'success': False,
                'error': 'Senha atual incorreta'
            }), 401
        
        user.set_password(data['new_password'])
    
    try:
        db.session.commit()
        return jsonify({
            'success': True,
            'message': 'Perfil atualizado com sucesso!',
            'user': user.to_dict()
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': f'Erro ao atualizar perfil: {str(e)}'
        }), 500
