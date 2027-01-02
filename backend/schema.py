from pydantic import BaseModel
from pydantic import ConfigDict


class ExpenseBase(BaseModel):
    title: str
    amount: float
    category: str
    
class ExpenseCreate(ExpenseBase):
    pass

class Expense(ExpenseBase):
    id: int
    model_config = ConfigDict(from_attributes=True)
    
    # l'ancienne version de pydentic pour la conevsion des objets sqlalchemy en pydantic
    # class Config:
    #     from_attributes = True 
        # Pydabtic v2 -> permet de convertir des objet SQLAlchemy en Pydantic
        # orm_mode = True # Pydantic v1 
#  Pour faire la modification partielle
class ExpenseUpdate(BaseModel):
    title: str | None = None
    amount: float | None = None
    category: str | None = None