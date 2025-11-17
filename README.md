# Lung Cancer Detection System

Full-stack web application for lung cancer detection using AI-powered histopathological image analysis.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        User Browser                          │
│                  http://localhost:5173                       │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Frontend (React + Vite)                    │
│                         Port: 5173                           │
│  • Upload interface                                          │
│  • Results display                                           │
│  • Bootstrap UI                                              │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP Request (multipart/form-data)
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              Backend (Node.js + Express)                     │
│                         Port: 3001                           │
│  • File upload handling (Multer)                             │
│  • Request routing                                           │
│  • CORS management                                           │
└────────────────────────┬────────────────────────────────────┘
                         │ Forward image
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              ML Server (Flask + TensorFlow)                  │
│                         Port: 5000                           │
│  • Image preprocessing (150x150 RGB)                         │
│  • Model inference (lung_cancer_model.h5)                    │
│  • Classification (3 classes)                                │
│  • Confidence calculation                                    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
                   JSON Response
           {prediction, confidence}
```

## Project Structure

```
final_year_project/
├── backend/          # Node.js/Express API server
├── frontend/         # React + Vite frontend
├── ml_server/        # Flask ML prediction server
└── test_sample/      # Sample test images
```

## Quick Start

### 1. Backend Server

```bash
cd backend
npm install
cp .env.example .env
npm start
```

Server runs on: http://localhost:3001

### 2. ML Server

```bash
cd ml_server
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r req.txt
cp .env.example .env
python model_server.py
```

Server runs on: http://localhost:5000

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on: http://localhost:5173

## Architecture

1. **Frontend (React + Vite)** - User interface for image upload and results display
2. **Backend (Node.js + Express)** - Handles file uploads and routes requests
3. **ML Server (Flask + TensorFlow)** - Performs image classification using trained model

## Environment Configuration

Each component has its own `.env` file for configuration:

- `backend/.env` - Backend server configuration
- `frontend/.env` - Frontend application configuration
- `ml_server/.env` - ML server configuration

See individual README files in each directory for detailed configuration options.

## Features

- Upload histopathological lung images
- AI-powered cancer detection
- Three classification types:
  - Lung Adenocarcinoma (lung_aca)
  - Normal Lung Tissue (lung_n)
  - Lung Squamous Cell Carcinoma (lung_scc)
- Confidence score display
- Bootstrap-based responsive UI

## Technologies

- **Frontend**: React 18, Vite, Bootstrap, Axios
- **Backend**: Node.js, Express, Multer, Axios
- **ML**: Python, Flask, TensorFlow/Keras, Pillow

## Author

Bhagaban Paul

## License

ISC
