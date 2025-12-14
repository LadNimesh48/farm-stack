from fastapi import APIRouter, HTTPException, status
from models.Task import Task as TaskModel , trandormTask
# import config.db
import bson

from config.db import db as Mongo_db

route = APIRouter(prefix="/api/v1", tags=["Task"])

taskCollection = Mongo_db['task']

@route.post("/create")
async def addTask(data:TaskModel):
    doc = await taskCollection.insert_one(data.dict())
    
    task = await taskCollection.find_one({"_id" : doc.inserted_id})
    # task['_id'] = str(task['_id'])
    return {
        "msg" : "Task Created Succesfully",
        "data" : trandormTask(task)
    }

@route.get("/getAllTask")
async def getAllTask():
    docs = taskCollection.find({}, {"created_at" : 0})
    tasks = []
    
    async for task in docs:
        # print(task)
        tasks.append(trandormTask(task))
    return tasks

@route.patch("/update/{id}")
async def updateTask(id: str):
    if(not bson.ObjectId.is_valid(id)):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ID is In-Valid")

    await taskCollection.update_one(
        {"_id": bson.ObjectId(id)}, {"$set": {"is_complete": True}}
    )
    return {
        "msg": "Task Updated Succesfully",
    }


@route.delete("/delete/{id}")
async def deleteTask(id: str):
    if not bson.ObjectId.is_valid(id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="ID is In-Valid"
        )
    await taskCollection.delete_one({"_id": bson.ObjectId(id)})
    return {
        "msg": "Task Deleted Succesfully",
    }
