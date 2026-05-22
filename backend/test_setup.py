#!/usr/bin/env python
"""
Script de teste para validar a instalação do backend
Executa verificações básicas antes de iniciar a aplicação
"""

import os
import sys

def print_section(title):
    print(f"\n{'='*50}")
    print(f"  {title}")
    print(f"{'='*50}\n")

def check_python_version():
    """Verifica versão do Python"""
    print_section("Verificando Python")
    version = sys.version_info
    print(f"✓ Python {version.major}.{version.minor}.{version.micro}")
    
    if version.major < 3 or (version.major == 3 and version.minor < 8):
        print("✗ Python 3.8+ é necessário")
        return False
    
    return True

def check_environment_file():
    """Verifica se arquivo .env existe"""
    print_section("Verificando arquivo .env")
    
    if os.path.exists('.env'):
        print("✓ Arquivo .env encontrado")
        return True
    else:
        print("✗ Arquivo .env não encontrado")
        print("  Criando arquivo .env padrão...")
        
        env_template = """FLASK_ENV=development
FLASK_DEBUG=True

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=cashhealth
DB_PORT=3306

JWT_SECRET_KEY=sua_chave_secreta_super_segura_aqui_2025

FLASK_APP=app.py
"""
        try:
            with open('.env', 'w') as f:
                f.write(env_template)
            print("  ✓ Arquivo .env criado!")
            print("  ⚠️  Edite o arquivo .env com suas credenciais do MySQL")
            return True
        except Exception as e:
            print(f"  ✗ Erro ao criar .env: {e}")
            return False

def check_dependencies():
    """Verifica se todas as dependências estão instaladas"""
    print_section("Verificando dependências")
    
    required_packages = [
        'flask',
        'flask_sqlalchemy',
        'flask_jwt_extended',
        'werkzeug',
        'dotenv'
    ]
    
    missing = []
    
    for package in required_packages:
        try:
            __import__(package.replace('_', '-').replace('-', '_'))
            print(f"✓ {package}")
        except ImportError:
            print(f"✗ {package} - NÃO INSTALADO")
            missing.append(package)
    
    if missing:
        print(f"\n⚠️  Faltam pacotes. Execute:")
        print(f"   pip install -r requirements.txt")
        return False
    
    return True

def check_mysql():
    """Verifica se MySQL pode ser importado"""
    print_section("Verificando MySQL")
    
    try:
        import pymysql
        print("✓ PyMySQL instalado")
        return True
    except ImportError:
        print("✗ PyMySQL não encontrado")
        print("  Executando: pip install PyMySQL")
        os.system("pip install PyMySQL")
        return True

def check_flask_cors():
    """Verifica se Flask-CORS está instalado"""
    print_section("Verificando Flask-CORS")
    
    try:
        import flask_cors
        print("✓ Flask-CORS instalado")
        return True
    except ImportError:
        print("✗ Flask-CORS não encontrado")
        print("  Executando: pip install Flask-CORS")
        os.system("pip install Flask-CORS")
        return True

def main():
    print("\n" + "="*50)
    print("  🔍 Validação do Backend - Controle de Finanças")
    print("="*50)
    
    checks = [
        ("Python", check_python_version),
        (".env", check_environment_file),
        ("Dependências Python", check_dependencies),
        ("MySQL", check_mysql),
        ("Flask-CORS", check_flask_cors),
    ]
    
    results = []
    for name, check_func in checks:
        try:
            result = check_func()
            results.append((name, result))
        except Exception as e:
            print(f"✗ Erro ao verificar {name}: {e}")
            results.append((name, False))
    
    # Resumo
    print_section("Resumo")
    
    all_passed = all(result for _, result in results)
    
    for name, result in results:
        status = "✓ OK" if result else "✗ ERRO"
        print(f"{status} - {name}")
    
    print()
    
    if all_passed:
        print("✅ Todos os testes passaram! Sistema pronto para iniciar.\n")
        print("Para iniciar o servidor, execute:")
        print("  python app.py\n")
        return 0
    else:
        print("❌ Alguns testes falharam. Corrija os problemas acima.\n")
        return 1

if __name__ == '__main__':
    sys.exit(main())
