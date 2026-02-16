from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..security import get_current_user
from .. import models, schemas

router = APIRouter(prefix="/api/logs", tags=["Logs"])

@router.get("", response_model=list[schemas.AuditLogResponse])
def get_logs(db: Session = Depends(get_db), user=Depends(get_current_user)):
    logs = db.query(models.AuditLog).order_by(models.AuditLog.created_at.desc()).limit(200).all()
    return logs
