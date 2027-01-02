from fastapi.testclient import TestClient
from backend.main import app


client = TestClient(app)

# TESTS 1 GET 

# premier test pour vérifier que l'API fonctionne correctement
def test_read_root():
    response = client.get("/")
    
    assert response.status_code == 200
    assert response.json()["message"] == "Budget API fonctionne 🎉"

def test_get_expenses():
    response = client.get("/expenses")
    
    assert response.status_code == 200
    assert isinstance(response.json(), list)
    

# TESTS 2 POST

def test_create_expense():
    response = client.post(
        "/expenses",
        json={
            "title": "Courses",
            "amount": 100,
            "category": "Alimentation"
        }
    ) 

    assert response.status_code == 201
    assert response.json()["title"] == "Courses"
    
# TESTS 4 PUT

def test_put_expense():
    create = client.post(
        "/expenses",
        json={
            "title": "Courses",
            "amount": 100,
            "category": "Alimentation"
        }
    )
    
    assert create.status_code == 201

    expense_id = create.json()["id"]

    response = client.put(
        f"/expenses/{expense_id}",
        json={
            "title": "Courses modifiées",
            "amount": 777,
            "category": "Alimentation"
        }
    )

    assert response.status_code == 200
    assert response.json()["amount"] == 777
    assert response.json()["title"] == "Courses modifiées"

def test_put_expense_not_found():
    response = client.put(
        "/expenses/9999",
        json={
            "title": "Courses",
            "amount": 5,
            "category": "Alimentation"
        }
    )
    
    assert response.status_code == 404
    
# TEST 5 PATCH

def test_patch_expense():
    # Créer une dépense
    create = client.post(
        "/expenses",
        json={
            "title": "Courses",
            "amount": 777,
            "category": "Alimentation"
        }
    )
    
    expense_id = create.json()["id"]
    
    # Modifier uniquement le montant
    response = client.patch(
        f"/expenses/{expense_id}",
        json={
            "amount": 200
        }
    )
    
    assert response.status_code == 200
    assert response.json()["amount"] == 200
    
    assert response.json()["title"] == "Courses"
    assert response.json()["category"] == "Alimentation"
    # Vérifier que mes autres champs n'ont pas changé
    

# TESTS 5 DELETE

def test_delete_expense():
    # Créer une dépense
    create = client.post(
        "/expenses",
        json={
            "title": "Restaurant",
            "amount": 40,
            "category": "Loisirs"
        }
    )
    
    expense_id = create.json()["id"]
    
    # Supprimer la dépense
    response = client.delete(f"/expense/{expense_id}")

    assert response.status_code == 200
    assert response.json() == {"message": "Expense deleted"}
    
    # Vérifier que la dépense n'existe plus
    
    check = client.get(f"/expenses/{expense_id}")
    
    assert check.status_code == 404

# TESTS 6 ERREURS

def test_get_expense_not_found():
    response = client.get("/expenses/9999")
    
    assert response.status_code == 404
    assert response.json() == {"detail": "Expense not found"}
    
def test_route_not_found():
    response = client.get("/route-inexistante")
    
    assert response.status_code == 404
    assert response.json() == {"detail": "Not Found"}
    
def test_get_expense_invalid_id():
    response = client.get("/expenses/abc")
    
    assert response.status_code == 422
