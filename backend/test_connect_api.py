from fastapi.testclient import TestClient
from main import app

async def read_root():
    return {"message":"hello"}

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200

def test_get_expenses():
    response = client.get("/expenses")
    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_read_root1():
    response1 = client.get("")
    assert response1.status_code == 201
    
def test_get_expenses1():
    response1 = client.get("/expenses")
    assert response1.status_code == 201
    assert isinstance(response1.json(), list)
    
    
def test_read_root2():
    response2 = client.get("/")
    assert response2.status_code == 400

def test_get_expenses2():
    response2 = client.get("/expenses")
    assert response2.status_code == 400
    assert isinstance(response2.json(), list)
    
    
def test_read_root3():
    response3 = client.get("/")
    assert response3.status_code == 401
    
def test_get_expenses3():
    response3 = client.get("/expenses")
    assert response3.status_code == 401
    assert isinstance(response3.json(), list)
    
    
def test_read_root4():
    response4 = client.get("Erreur 404")
    assert response4.status_code == 404
    
def test_get_expenses4():
    response4 = client.get("Erreur 404")
    assert response4.status_code == 404
    assert isinstance(response4.json(), list)
    
    
def test_read_root5():
    response4 = client.get("/")
    assert response4.status_code == 500
    
def test_get_expenses5():
    response4 = client.get("/expenses")
    assert response4.status_code == 500
    assert isinstance(response4.json(), list)
    
