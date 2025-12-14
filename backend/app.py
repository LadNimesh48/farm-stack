from fastapi import FastAPI
from routes.Task import route as Taskroute
from fastapi.middleware.cors import CORSMiddleware

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

app.include_router(Taskroute)

@app.get("/")
def indexView():
    return {"msg" : "Application Running"}