import os
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "")
MONGO_DB = os.getenv("MONGO_DB", "")

client = AsyncIOMotorClient(
    MONGO_URI,
    tls=False,     # ❌ Important: disable SSL
    serverSelectionTimeoutMS=10000
)

db = client[MONGO_DB]
