# Backend-Frontend Integration Guide

## ✅ Integration Complete!

Your AgriTech website is now connected to the FastAPI backend for real-time scheme recommendations.

## 🚀 What's Running

### Backend (FastAPI)
- **URL**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

### Frontend (Next.js)
- **URL**: http://localhost:3001
- **Schemes Page**: http://localhost:3001/schemes

## 📋 How to Use

### 1. Get Scheme Recommendations

Navigate to the **Schemes** page (http://localhost:3001/schemes) and:

1. Fill in the form with farm details:
   - **Location**: State and District
   - **Crop Type**: Sugarcane, Cotton, etc.
   - **Crop Stage**: Planting, Growing, Harvesting
   - **Field Size**: In hectares
   
2. Click **"Get Scheme Recommendations"**

3. View personalized schemes with:
   - Eligibility status
   - Benefit calculations
   - Application process
   - Required documents

### 2. API Integration Details

The frontend uses:
- **API Client**: `lib/api/client.ts`
- **Type Definitions**: `lib/types/api.ts`
- **Environment Config**: `.env.local`

Key endpoints used:
- `POST /api/recommend` - Get personalized scheme recommendations
- `GET /health` - Check backend status

### 3. Features Implemented

✅ Form-based scheme finder
✅ Real-time backend integration
✅ Personalized recommendations using Groq LLM
✅ Multilingual support (Marathi, Hindi, English)
✅ Priority-based scheme ranking
✅ Benefit calculations for farmer's field size
✅ Step-by-step application guidance

## 🔧 Backend Configuration

The backend uses:
- **LLM**: Groq (llama-3.3-70b-versatile)
- **Database**: Pre-built scheme database (data/schemes.json)
- **API Key**: Already configured in `.env`

## 🎨 UI Features Removed

- ❌ Removed all audio input buttons
- ❌ Removed "Listen in Audio" features
- ✅ Clean, form-based UI for scheme discovery

## 📡 API Response Example

```json
{
  "success": true,
  "farmer_summary": "Farmer from Pune, Maharashtra growing Sugarcane on 1.5 hectares",
  "total_schemes_found": 5,
  "total_potential_benefit": "₹15,000 - ₹25,000",
  "recommendations": [
    {
      "scheme_name": "PM-KISAN",
      "scheme_name_local": "पीएम-किसान योजना",
      "description": "Direct income support scheme",
      "benefit_for_you": "₹6,000 per year",
      "eligibility": "Eligible - You have land holding",
      "how_to_apply": "1. Visit pmkisan.gov.in\n2. Register with Aadhar...",
      "priority": "high"
    }
  ]
}
```

## 🛠️ Troubleshooting

### Backend Not Responding
```bash
# Check if backend is running
curl http://localhost:8000/health
```

### CORS Issues
The backend is configured to allow requests from:
- http://localhost:3000
- http://localhost:3001
- All origins (for development)

### Environment Variables
Make sure `.env.local` exists in the frontend with:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 🎯 Next Steps

### Enhance the Integration:
1. Add loading states and better error handling
2. Implement caching for frequently searched locations
3. Add scheme comparison feature
4. Create user accounts to save favorite schemes
5. Add scheme application tracking

### Production Deployment:
1. Update CORS settings in backend for production domain
2. Update NEXT_PUBLIC_API_URL for production backend URL
3. Add rate limiting and authentication
4. Set up proper logging and monitoring

## 📞 Support

For issues or questions:
- Check API docs: http://localhost:8000/docs
- Review browser console for errors
- Check terminal logs for both backend and frontend

---

**Happy Farming! 🌾**
