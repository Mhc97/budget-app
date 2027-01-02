from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    
    
def test_create_expense():
    response = client.post("/expenses", json={
        "title":"Test",
        "amount": 10.0,
        "category": "Test"
    })
# changer le port 200 en 201 pour la création j'ai du chercher mes j'ai réussi sans ia
    assert response.status_code == 201
    assert response.json()["title"] == "Test"
    
def test_get_expenses():
    response = client.get("/expenses")
    assert response.status_code == 200
    assert isinstance(response.json(), list)
    
