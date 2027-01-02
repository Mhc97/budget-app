import os

from sqlalchemy import create_engine
# ancienne version de sql alchemy
# from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import declarative_base, sessionmaker # nouvelle version de sqlalchemy


# URL de la base de donnée SQLite
SQLALCHEMY_DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "sqlite:///./budget.db"
)

# Configuration spécifique à SQLite
connect_args = {}

if SQLALCHEMY_DATABASE_URL.startswith("sqlite"):
    connect_args = {"check_same_thread": False}
    
# Créer le moteur de la BDD(base de données)
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args=connect_args,
    pool_pre_ping=True
)

# Créer la session 
SessionLocal = sessionmaker(
    autocommit=False, 
    autoflush=False, 
    bind=engine)

# Créer la base pour le modèle de ma base de donnée
BASE = declarative_base()

# Dépendance pour obtenir une session DB
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

