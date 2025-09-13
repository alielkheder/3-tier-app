# 3-Tier Application

A modern 3-tier web application built with React frontend, Flask backend, and Docker containerization.

## 🏗️ Architecture

- **Frontend**: React 18 + Material-UI + Nginx
- **Backend**: Flask + SQLAlchemy + Gunicorn
- **Database**: SQLite (local) / PostgreSQL (production)
- **Containerization**: Docker + Docker Compose
- **CI/CD**: GitLab CI/CD pipeline

## 🚀 Quick Start

### Prerequisites

- Docker Desktop
- Git

### Option 1: Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/alielkheder/3-tier-app.git
cd 3-tier-app

# Build and run backend
docker build -t my-backend ./backend
docker run -d --name my-backend -p 5000:5000 -e DATABASE_URL=sqlite:///tasks.db my-backend

# Build and run frontend
docker build -t my-frontend ./frontend
docker run -d --name my-frontend -p 3000:80 my-frontend
```

### Option 2: Docker Compose (3-tier with PostgreSQL)

```bash
# Clone and run with compose
git clone https://github.com/alielkheder/3-tier-app.git
cd 3-tier-app
docker-compose up -d
```

### Option 3: Local Development

```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py

# Frontend (in another terminal)
cd frontend
npm install
npm start
```

## 🌐 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Swagger UI**: http://localhost:5000/api/docs

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |
| GET | `/api/healthz` | Health check |

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest tests/ -v
```

### Frontend Tests
```bash
cd frontend
npm test -- --watchAll=false
```

## 🐳 Docker Commands

```bash
# Build images
docker build -t my-backend ./backend
docker build -t my-frontend ./frontend

# Run containers
docker run -d --name my-backend -p 5000:5000 -e DATABASE_URL=sqlite:///tasks.db my-backend
docker run -d --name my-frontend -p 3000:80 my-frontend

# Stop containers
docker stop my-backend my-frontend
docker rm my-backend my-frontend

# View logs
docker logs my-backend
docker logs my-frontend
```

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | Database connection string | `sqlite:///tasks.db` |
| `REACT_APP_API_URL` | Frontend API base URL | `http://localhost:5000/api` |

## 📁 Project Structure

```
3-tier-app/
├── backend/
│   ├── app.py                 # Flask API
│   ├── requirements.txt       # Python dependencies
│   ├── Dockerfile            # Backend container
│   ├── static/
│   │   └── swagger.json      # API documentation
│   └── tests/
│       └── test_app.py       # Backend tests
├── frontend/
│   ├── package.json          # React dependencies
│   ├── Dockerfile            # Frontend container
│   ├── nginx.conf            # Nginx configuration
│   ├── src/
│   │   ├── App.js            # Main React component
│   │   ├── App.test.js       # Frontend tests
│   │   ├── index.js          # React entry point
│   │   └── index.css         # Styles
│   └── public/
│       └── index.html        # HTML template
├── docker-compose.yml        # 3-tier setup
├── .gitlab-ci.yml           # CI/CD pipeline
└── README.md                # This file
```

## 🚀 CI/CD Pipeline

The project includes a GitLab CI/CD pipeline with:

- **Build**: Docker image building and registry push
- **Test**: Backend (pytest) and Frontend (Jest) testing
- **Scan**: Trivy security scanning
- **Deploy**: Staging (auto) and Production (manual)

## 🛠️ Technologies Used

### Backend
- Flask 2.3.3
- SQLAlchemy 3.0.5
- Flask-CORS 4.0.0
- Gunicorn 21.2.0
- pytest 7.4.0

### Frontend
- React 18.2.0
- Material-UI 5.15.0
- Axios 1.6.7
- Jest + React Testing Library

### DevOps
- Docker & Docker Compose
- Nginx
- GitLab CI/CD
- Trivy security scanning

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📞 Support

For support, please open an issue in the GitHub repository.
