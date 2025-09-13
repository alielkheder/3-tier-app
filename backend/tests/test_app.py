import pytest
import json
from app import app, db, Task

@pytest.fixture
def client():
    app.config['TESTING'] = True
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
    
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
            yield client
            db.drop_all()

def test_health_check(client):
    """Test the health check endpoint"""
    response = client.get('/api/healthz')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['status'] == 'healthy'

def test_get_tasks_empty(client):
    """Test getting tasks when none exist"""
    response = client.get('/api/tasks')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data == []

def test_create_task(client):
    """Test creating a new task"""
    task_data = {
        'title': 'Test Task',
        'description': 'Test Description',
        'completed': False
    }
    
    response = client.post('/api/tasks', 
                          data=json.dumps(task_data),
                          content_type='application/json')
    
    assert response.status_code == 201
    data = json.loads(response.data)
    assert data['title'] == 'Test Task'
    assert data['description'] == 'Test Description'
    assert data['completed'] == False
    assert 'id' in data
    assert 'created_at' in data

def test_create_task_missing_title(client):
    """Test creating a task without title"""
    task_data = {
        'description': 'Test Description'
    }
    
    response = client.post('/api/tasks',
                          data=json.dumps(task_data),
                          content_type='application/json')
    
    assert response.status_code == 400
    data = json.loads(response.data)
    assert 'error' in data

def test_get_tasks_with_data(client):
    """Test getting tasks when they exist"""
    # Create a task first
    task = Task(title='Test Task', description='Test Description')
    with app.app_context():
        db.session.add(task)
        db.session.commit()
    
    response = client.get('/api/tasks')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert len(data) == 1
    assert data[0]['title'] == 'Test Task'

def test_update_task(client):
    """Test updating a task"""
    # Create a task first
    task = Task(title='Original Title', description='Original Description')
    with app.app_context():
        db.session.add(task)
        db.session.commit()
        task_id = task.id
    
    update_data = {
        'title': 'Updated Title',
        'description': 'Updated Description',
        'completed': True
    }
    
    response = client.put(f'/api/tasks/{task_id}',
                         data=json.dumps(update_data),
                         content_type='application/json')
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['title'] == 'Updated Title'
    assert data['description'] == 'Updated Description'
    assert data['completed'] == True

def test_delete_task(client):
    """Test deleting a task"""
    # Create a task first
    task = Task(title='Test Task', description='Test Description')
    with app.app_context():
        db.session.add(task)
        db.session.commit()
        task_id = task.id
    
    response = client.delete(f'/api/tasks/{task_id}')
    assert response.status_code == 204
    
    # Verify task is deleted
    response = client.get('/api/tasks')
    data = json.loads(response.data)
    assert len(data) == 0

def test_delete_nonexistent_task(client):
    """Test deleting a task that doesn't exist"""
    response = client.delete('/api/tasks/999')
    assert response.status_code == 404
