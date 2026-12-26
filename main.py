"""
FastAPI Backend for Akshata Bhoje's Full-Stack Portfolio
Run locally: uvicorn main:app --reload
"""
from datetime import datetime, timedelta
import os
from typing import List, Optional

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from passlib.context import CryptContext
from pydantic import BaseModel, EmailStr
from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text, create_engine
from sqlalchemy.orm import Session, declarative_base, sessionmaker

# --- Configuration ---
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./portfolio.db")
SECRET_KEY = os.getenv("SECRET_KEY", "change-this-secret-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 12

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {},
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

# --- Database Models ---
class AdminUser(Base):
    __tablename__ = "admin_users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(64), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)


class Project(Base):
    __tablename__ = "projects"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(120), nullable=False)
    subtitle = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    tech_stack = Column(String(300), nullable=False)
    github_url = Column(String(300), nullable=True)
    highlight = Column(Boolean, default=False)


class ContactMessage(Base):
    __tablename__ = "contact_messages"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(150), nullable=False)
    subject = Column(String(200), nullable=False)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class Certificate(Base):
    __tablename__ = "certificates"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    issuer = Column(String(200), nullable=False)
    issue_date = Column(String(64), nullable=False)
    credential_id = Column(String(120), nullable=True)
    category = Column(String(64), nullable=False, default="Other")
    verify_url = Column(String(300), nullable=True)


class Achievement(Base):
    __tablename__ = "achievements"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    organization = Column(String(200), nullable=False)
    date = Column(String(64), nullable=False)
    description = Column(Text, nullable=False)
    badge = Column(String(64), nullable=False, default="Achievement")


Base.metadata.create_all(bind=engine)

# --- Schemas ---
class ProjectCreate(BaseModel):
    title: str
    subtitle: str
    description: str
    tech_stack: str
    github_url: Optional[str] = None
    highlight: bool = False


class ProjectOut(ProjectCreate):
    id: int

    class Config:
        from_attributes = True


class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str


class ContactOut(ContactCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class CertificateCreate(BaseModel):
    title: str
    issuer: str
    issue_date: str
    credential_id: Optional[str] = None
    category: str = "Other"
    verify_url: Optional[str] = None


class CertificateOut(CertificateCreate):
    id: int

    class Config:
        from_attributes = True


class AchievementCreate(BaseModel):
    title: str
    organization: str
    date: str
    description: str
    badge: str = "Achievement"


class AchievementOut(AchievementCreate):
    id: int

    class Config:
        from_attributes = True


# --- Dependencies ---
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


def get_current_admin(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_error
    except JWTError:
        raise credentials_error
    user = db.query(AdminUser).filter(AdminUser.username == username).first()
    if user is None:
        raise credentials_error
    return user


# --- App Setup ---
app = FastAPI(title="Akshata Bhoje Portfolio API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/auth/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(AdminUser).filter(AdminUser.username == form_data.username).first()
    if not user or not pwd_context.verify(form_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    token = create_access_token({"sub": user.username})
    return {"access_token": token, "token_type": "bearer"}


@app.get("/api/projects", response_model=List[ProjectOut])
def list_projects(db: Session = Depends(get_db)):
    return db.query(Project).order_by(Project.id.desc()).all()


@app.post("/api/projects", response_model=ProjectOut, status_code=201)
def create_project(
    payload: ProjectCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = Project(**payload.dict())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.delete("/api/projects/{project_id}", status_code=204)
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = db.query(Project).filter(Project.id == project_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(item)
    db.commit()


@app.post("/api/contact", response_model=ContactOut, status_code=201)
def submit_contact(payload: ContactCreate, db: Session = Depends(get_db)):
    msg = ContactMessage(**payload.dict())
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return msg


@app.get("/api/contact", response_model=List[ContactOut])
def list_messages(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return db.query(ContactMessage).order_by(ContactMessage.created_at.desc()).all()


@app.delete("/api/contact/{message_id}", status_code=204)
def delete_message(
    message_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    msg = db.query(ContactMessage).filter(ContactMessage.id == message_id).first()
    if not msg:
        raise HTTPException(status_code=404, detail="Message not found")
    db.delete(msg)
    db.commit()


# --- Certificates Endpoints ---
@app.get("/api/certificates", response_model=List[CertificateOut])
def list_certificates(db: Session = Depends(get_db)):
    return db.query(Certificate).order_by(Certificate.id.desc()).all()


@app.post("/api/certificates", response_model=CertificateOut, status_code=201)
def create_certificate(
    payload: CertificateCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = Certificate(**payload.dict())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.delete("/api/certificates/{cert_id}", status_code=204)
def delete_certificate(
    cert_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = db.query(Certificate).filter(Certificate.id == cert_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Certificate not found")
    db.delete(item)
    db.commit()


# --- Achievements Endpoints ---
@app.get("/api/achievements", response_model=List[AchievementOut])
def list_achievements(db: Session = Depends(get_db)):
    return db.query(Achievement).order_by(Achievement.id.desc()).all()


@app.post("/api/achievements", response_model=AchievementOut, status_code=201)
def create_achievement(
    payload: AchievementCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = Achievement(**payload.dict())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.delete("/api/achievements/{achievement_id}", status_code=204)
def delete_achievement(
    achievement_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    item = db.query(Achievement).filter(Achievement.id == achievement_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Achievement not found")
    db.delete(item)
    db.commit()