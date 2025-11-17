# Google Gemini API Integration Guide

## 🚀 Overview

This backend integrates **Google's Gemini 1.5 Flash AI** to provide comprehensive medical analysis and recommendations based on lung cancer detection results.

## 📋 Features

The AI analysis provides:

- ✅ **Immediate Actions** - What to do right away
- ✅ **Medical Consultation** - Which doctors/specialists to see
- ✅ **Initial Steps** - Step-by-step action plan
- ✅ **Top 10 World-Class Hospitals** - Best lung cancer treatment centers worldwide
- ✅ **Additional Resources** - Support, helplines, and guidance

## 🔑 Getting Your Gemini API Key

### Step 1: Visit Google AI Studio

1. Go to: **https://makersuite.google.com/app/apikey**
2. Sign in with your Google account

### Step 2: Create API Key

1. Click **"Create API Key"** button
2. Select or create a Google Cloud project
3. Copy the generated API key

### Step 3: Add to Environment

1. Open `.env` file in the backend folder:

   ```bash
   cd backend
   notepad .env
   ```

2. Add your API key:

   ```env
   GEMINI_API_KEY=AIzaSyD...your_actual_api_key_here...XYZ
   ```

3. Save the file

4. **Important:** Never commit your `.env` file to Git!

## 🛠️ Installation

### Backend Dependencies

```bash
cd backend
npm install @google/generative-ai
```

### Frontend Dependencies

```bash
cd frontend
npm install react-markdown
```

## 📡 API Endpoint

### POST `/analysis`

Generates comprehensive medical analysis based on prediction results.

**Request:**

```bash
POST http://localhost:3001/analysis
Content-Type: application/json

{
  "prediction": "lung_aca",
  "confidence": "95.67%",
  "className": "Lung Adenocarcinoma"
}
```

**Response:**

```json
{
  "success": true,
  "analysis": "## 1. **Immediate Actions:**\n\n- **Schedule an urgent appointment...",
  "metadata": {
    "prediction": "lung_aca",
    "confidence": "95.67%",
    "className": "Lung Adenocarcinoma",
    "timestamp": "2025-11-17T10:30:00.000Z"
  }
}
```

## 🧪 Testing

### Test Health Endpoint

```bash
curl http://localhost:3001/health
```

**Response:**

```json
{
  "status": "OK",
  "timestamp": "2025-11-17T10:30:00.000Z",
  "geminiConfigured": true
}
```

### Test Analysis Endpoint

```bash
curl -X POST http://localhost:3001/analysis \
  -H "Content-Type: application/json" \
  -d '{
    "prediction": "lung_aca",
    "confidence": "95.67%",
    "className": "Lung Adenocarcinoma"
  }'
```

## 📊 Analysis Structure

The AI generates structured analysis with the following sections:

### 1. Immediate Actions

- What the patient should do immediately
- Urgency level and timeline
- Important precautions

### 2. Medical Consultation

- Prioritized list of specialists (Oncologists, Pulmonologists, etc.)
- Recommended medical tests (CT scans, biopsies, PET scans)
- Questions to ask the doctor

### 3. Initial Steps

- Step-by-step action plan
- Lifestyle modifications
- Medical appointment preparation

### 4. Top World-Class Hospitals

List of 10 renowned hospitals including:

- **MD Anderson Cancer Center** (Houston, USA)
- **Memorial Sloan Kettering** (New York, USA)
- **Mayo Clinic** (Rochester, USA)
- **Cleveland Clinic** (Cleveland, USA)
- **Johns Hopkins Hospital** (Baltimore, USA)
- And 5 more international centers

### 5. Additional Information

- Support resources and helplines
- Important considerations
- Hope and positive outlook

## ⚙️ Configuration

### Environment Variables

```env
# Google Gemini API Configuration
GEMINI_API_KEY=your_api_key_here
```

### Model Settings

The integration uses **Gemini 1.5 Flash** model:

- ⚡ Fast response times (3-10 seconds)
- 💰 Cost-effective for production
- 🎯 Accurate medical information
- 📊 Large context window

## 🔒 Security & Privacy

### API Key Security

- ✅ API key stored in `.env` (not committed to Git)
- ✅ `.env` is in `.gitignore`
- ✅ Use environment variables in production

### Data Privacy

- ✅ No patient data stored
- ✅ Analysis generated on-demand
- ✅ No logging of sensitive information

## ⚠️ Important Notes

### Medical Disclaimer

All responses include a disclaimer:

> "This analysis is AI-generated and for informational purposes only. Always consult with qualified healthcare professionals for medical advice, diagnosis, and treatment decisions."

### Free Tier Limits

- **Gemini API Free Tier:**
  - 15 requests per minute
  - 1,500 requests per day
  - 1 million requests per month

### Error Handling

The endpoint handles:

- ✅ Missing API key
- ✅ Invalid request data
- ✅ Gemini API failures
- ✅ Network timeouts
- ✅ Rate limiting

## 🎨 Frontend Integration

### Component Usage

```jsx
import { AnalysisResult } from "../component/AnalysisResult";

<AnalysisResult
  predictionResult={{
    prediction: "lung_aca",
    confidence: "95.67%",
  }}
/>;
```

### Features

- 📱 Responsive design with Bootstrap
- 📄 Markdown rendering for formatted output
- ⏳ Loading states with spinner
- ❌ Error handling and retry
- 🖨️ Print functionality
- 💾 Download report as text file

## 🐛 Troubleshooting

### API Key Not Working

1. Check if key is correctly set in `.env`
2. Restart the backend server
3. Verify key at: https://makersuite.google.com/app/apikey

### 503 Error - Service Unavailable

- Gemini API is not configured
- Add `GEMINI_API_KEY` to `.env` file

### Slow Response Times

- Normal: 3-10 seconds for comprehensive analysis
- Check internet connection
- Verify Gemini API status

### Rate Limit Errors

- You've exceeded free tier limits
- Wait 1 minute and retry
- Consider upgrading to paid tier

## 💰 Cost Optimization

### Gemini 1.5 Flash Pricing

- **Free Tier:** 1,500 requests/day
- **Paid Tier:** $0.075 per 1M input tokens

### Best Practices

- ✅ Cache results when possible
- ✅ Use Gemini Flash (cheaper than Pro)
- ✅ Optimize prompts for conciseness
- ✅ Implement request rate limiting

## 📚 Additional Resources

- **Google AI Studio:** https://makersuite.google.com
- **Gemini API Docs:** https://ai.google.dev/docs
- **API Reference:** https://ai.google.dev/api/rest
- **Pricing:** https://ai.google.dev/pricing

## 🤝 Support

### For Issues With:

- **Gemini API:** https://ai.google.dev/docs
- **Backend Integration:** Check `backend/server.js`
- **Frontend Display:** Check `frontend/src/component/AnalysisResult.jsx`

### Common Questions

**Q: Is this free to use?**
A: Yes! Gemini API has a generous free tier (1,500 requests/day).

**Q: How accurate is the analysis?**
A: Very accurate for informational purposes, but always consult real doctors.

**Q: Can I use this in production?**
A: Yes, but ensure you have proper medical disclaimers and user consent.

**Q: What about HIPAA compliance?**
A: This is for educational purposes. For HIPAA compliance, consult legal experts.

## 🎉 Quick Start

1. Get API key from Google AI Studio
2. Add to `backend/.env`:
   ```env
   GEMINI_API_KEY=your_key_here
   ```
3. Restart backend server:
   ```bash
   cd backend
   npm start
   ```
4. Upload an image and see the AI analysis!

---

**Version:** 1.0.0  
**Last Updated:** November 17, 2025  
**Author:** Bhagaban Paul
