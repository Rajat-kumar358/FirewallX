from sqlalchemy import Column, Integer, String, DateTime, Boolean, Text
from datetime import datetime
from .database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)

    username = Column(String(100), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(50), default="admin")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class AuditLog(Base):
    __tablename__ = "audit_logs"
    id = Column(Integer, primary_key=True, index=True)

    action = Column(String(200), nullable=False)
    username = Column(String(100), nullable=False)
    details = Column(Text, default="")
    level = Column(String(20), default="INFO")  # INFO/WARN/CRITICAL
    created_at = Column(DateTime, default=datetime.utcnow)
