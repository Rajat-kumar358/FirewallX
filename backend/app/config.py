from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "ShieldWall"
    SECRET_KEY: str = "CHANGE_THIS_SECRET_KEY_SHIELDWALL_2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 120

    DB_URL: str = "sqlite:///./shieldwall.db"

    # Default admin account
    DEFAULT_ADMIN_USERNAME: str = "admin"
    DEFAULT_ADMIN_PASSWORD: str = "admin123"

settings = Settings()
