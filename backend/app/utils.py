from sqlalchemy.orm import Session
from . import models

def add_log(db: Session, username: str, action: str, details: str = "", level: str = "INFO"):
    log = models.AuditLog(
        username=username,
        action=action,
        details=details,
        level=level
    )
    db.add(log)
    db.commit()
    db.refresh(log)
    return log
