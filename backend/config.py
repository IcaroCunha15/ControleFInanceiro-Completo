import os
from datetime import timedelta
from dotenv import load_dotenv

load_dotenv()

# Nome do banco de dados
DATABASE_NAME = 'cashhealth'

class Config:
    """Configurações gerais da aplicação - Controle de Finanças (CashHealth)"""
    
    # Flask
    FLASK_ENV = os.getenv('FLASK_ENV', 'development')
    DEBUG = os.getenv('FLASK_DEBUG', False)
    
    # Banco de Dados MySQL
    DB_USER = os.getenv('DB_USER', 'root')
    DB_PASSWORD = os.getenv('DB_PASSWORD', '')  # Vazio se MySQL não tem senha
    DB_HOST = os.getenv('DB_HOST', 'localhost')
    DB_PORT = os.getenv('DB_PORT', '3306')
    DB_NAME = os.getenv('DB_NAME', 'cashhealth')
    
    # Construir URI com ou sem senha
    if DB_PASSWORD:
        SQLALCHEMY_DATABASE_URI = (
            f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
        )
    else:
        SQLALCHEMY_DATABASE_URI = (
            f"mysql+pymysql://{DB_USER}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
        )
    
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # JWT
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'seu-segredo-super-seguro')
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(days=1)
    
    # CORS
    JSON_SORT_KEYS = False

class DevelopmentConfig(Config):
    """Configurações para desenvolvimento - CashHealth"""
    DEBUG = True

class ProductionConfig(Config):
    """Configurações para produção - CashHealth"""
    DEBUG = False

config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}
