import os
from datetime import datetime, timedelta, timezone

import jwt
from bson import ObjectId
from bson.errors import InvalidId
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pwdlib import PasswordHash
from pydantic import BaseModel, Field
from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError

load_dotenv()

MONGO_URL = os.getenv("MONGO_URL")
DB_NAME = os.getenv("DB_NAME", "test_db")
SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret")
ALGORITHM = "HS256"
EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))

client = MongoClient(MONGO_URL)
db = client[DB_NAME]
courses = db["courses"]
users = db["users"]
users.create_index("username", unique=True)

password_hash = PasswordHash.recommended()
bearer = HTTPBearer()

app = FastAPI(title="Courses CRUD API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class UserIn(BaseModel):
    username: str = Field(min_length=3)
    password: str = Field(min_length=4)


class CourseIn(BaseModel):
    title: str = Field(min_length=1)
    description: str = ""
    duration: str = ""
    price: float = Field(ge=0, default=0)


def fmt(doc):
    doc["id"] = str(doc.pop("_id"))
    return doc


def oid(course_id: str) -> ObjectId:
    try:
        return ObjectId(course_id)
    except InvalidId:
        raise HTTPException(400, "Invalid course id")


def create_token(username: str) -> str:
    exp = datetime.now(timezone.utc) + timedelta(minutes=EXPIRE_MINUTES)
    return jwt.encode({"sub": username, "exp": exp}, SECRET_KEY, algorithm=ALGORITHM)


def verify_token(cred: HTTPAuthorizationCredentials = Depends(bearer)) -> str:
    try:
        payload = jwt.decode(cred.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        return payload["sub"]
    except jwt.ExpiredSignatureError:
        raise HTTPException(401, "Token expired")
    except jwt.PyJWTError:
        raise HTTPException(401, "Invalid token")


# ---------- Auth ----------
@app.post("/register", status_code=201)
def register(user: UserIn):
    try:
        users.insert_one({"username": user.username, "password": password_hash.hash(user.password)})
    except DuplicateKeyError:
        raise HTTPException(409, "Username already exists")
    return {"message": "User registered"}


@app.post("/login")
def login(user: UserIn):
    found = users.find_one({"username": user.username})
    if not found or not password_hash.verify(user.password, found["password"]):
        raise HTTPException(401, "Invalid username or password")
    return {"access_token": create_token(user.username), "token_type": "bearer"}


# ---------- Courses (protected) ----------
@app.get("/courses")
def get_courses(_: str = Depends(verify_token)):
    return [fmt(c) for c in courses.find()]


@app.get("/courses/{course_id}")
def get_course(course_id: str, _: str = Depends(verify_token)):
    c = courses.find_one({"_id": oid(course_id)})
    if not c:
        raise HTTPException(404, "Course not found")
    return fmt(c)


@app.post("/courses", status_code=201)
def create_course(course: CourseIn, _: str = Depends(verify_token)):
    res = courses.insert_one(course.model_dump())
    return fmt(courses.find_one({"_id": res.inserted_id}))


@app.put("/courses/{course_id}")
def update_course(course_id: str, course: CourseIn, _: str = Depends(verify_token)):
    res = courses.update_one({"_id": oid(course_id)}, {"$set": course.model_dump()})
    if res.matched_count == 0:
        raise HTTPException(404, "Course not found")
    return fmt(courses.find_one({"_id": oid(course_id)}))


@app.delete("/courses/{course_id}")
def delete_course(course_id: str, _: str = Depends(verify_token)):
    res = courses.delete_one({"_id": oid(course_id)})
    if res.deleted_count == 0:
        raise HTTPException(404, "Course not found")
    return {"message": "Course deleted"}
