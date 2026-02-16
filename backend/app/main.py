from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .database import Base, engine, SessionLocal
from .seed_admin import seed_default_admin

from .routes import auth, rules, logs, reports

app = FastAPI(title=settings.APP_NAME)

# ✅ SUPER SAFE CORS (Development)
# This will allow ALL origins during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # ✅ allow any origin for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ DB init
Base.metadata.create_all(bind=engine)

# ✅ Seed admin
db = SessionLocal()
seed_default_admin(db)
db.close()

# ✅ Routers
app.include_router(auth.router)
app.include_router(rules.router)
app.include_router(logs.router)
app.include_router(reports.router)

@app.get("/")
def root():
    return {"message": "ShieldWall Backend Running ✅"}

# ✅ Debug route to confirm CORS headers exist
@app.get("/cors-test")
def cors_test():
    return {"cors": "working ✅"}
