# Backend Server

Node.js backend server for Lung Cancer Detection System. This server handles file uploads and forwards prediction requests to the ML server.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

   - Copy `.env.example` to `.env`
   - Update the values as needed

3. Start the server:

```bash
npm start
```

## Environment Variables

- `PORT` - Server port (default: 3001)
- `NODE_ENV` - Environment mode (development/production)
- `ML_SERVER_URL` - ML server URL (default: http://localhost:5000)
- `ML_SERVER_PREDICT_ENDPOINT` - ML prediction endpoint (default: /predict)
- `UPLOAD_DIR` - Directory for file uploads (default: uploads/)
- `CORS_ORIGIN` - Allowed CORS origin (default: http://localhost:5173)

## API Endpoints

### POST /predict

Upload an image for lung cancer detection.

**Request:**

- Method: POST
- Content-Type: multipart/form-data
- Body: file (image file)

**Response:**

```json
{
  "prediction": "lung_aca",
  "confidence": "95.67%"
}
```

## Dependencies

- express - Web framework
- cors - CORS middleware
- multer - File upload handling
- axios - HTTP client
- dotenv - Environment variable management
