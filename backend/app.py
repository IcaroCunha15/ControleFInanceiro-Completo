import os
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import config
from models import db
from auth import auth_bp
from transactions import transactions_bp

def create_app(env='development'):
    """Factory function para criar a aplicação Flask"""
    
    app = Flask(__name__)
    
    # Carregue a configuração
    app.config.from_object(config[env])
    
    # Inicializar extensões
    db.init_app(app)
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    jwt = JWTManager(app)
    
    # Registrar blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(transactions_bp)
    
    # Handlers de erro JWT
    @app.errorhandler(401)
    def unauthorized(error):
        return jsonify({
            'success': False,
            'error': 'Token inválido ou expirado'
        }), 401
    
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({
            'success': False,
            'error': 'Recurso não encontrado'
        }), 404
    
    @app.errorhandler(500)
    def server_error(error):
        return jsonify({
            'success': False,
            'error': 'Erro interno do servidor'
        }), 500
    
    # Rota de saúde
    @app.route('/api/health', methods=['GET'])
    def health():
        return jsonify({
            'success': True,
            'message': 'API está funcionando!'
        }), 200
    
    # Criar tabelas
    with app.app_context():
        try:
            db.create_all()
            print('✓ Banco de dados inicializado com sucesso!')
        except Exception as e:
            print(f'✗ Erro ao inicializar banco: {e}')
    
    return app

if __name__ == '__main__':
    app = create_app(env=os.getenv('FLASK_ENV', 'development'))
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=app.config['DEBUG']
    )
