from pydantic import BaseModel, Field
from datetime import datetime
from typing import Union

class Task(BaseModel):
    title: str = Field(...)
    desc: str = Field(...)
    is_complete: Union[bool, None] = False
    created_at: datetime = Field(default=datetime.now())

def trandormTask(Task):
    Task["_id"] = str(Task['_id'])
    return Task