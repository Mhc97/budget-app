from pydantic import BaseModel, ConfigDict


class ExpenseBase(BaseModel):
    title: str
    amount: float
    category: str
    
class ExpenseCreate(ExpenseBase):
    pass

class Expense(ExpenseBase):
    id: int
    # model_config = ConfigDict(from_attributes=True)
    
    class Config:
        from_attributes = True 
        # Pydabtic v2 -> permet de convertir des objet SQLAlchemy en Pydantic
        # orm_mode = True # Pydantic v1 
    