from sqlalchemy.orm import Session
from .config import settings
from . import models
from .security import hash_password

def seed_default_admin(db: Session):
    admin = db.query(models.User).filter(models.User.username == settings.DEFAULT_ADMIN_USERNAME).first()
    if admin:
        return

    user = models.User(
        username=settings.DEFAULT_ADMIN_USERNAME,
        password_hash=hash_password(settings.DEFAULT_ADMIN_PASSWORD),
        role="admin"
    )
    db.add(user)
    db.commit()
