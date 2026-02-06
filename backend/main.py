"""
Sugarcane Farmer Advisory API - Main Application Entry Point

A personal AI guide for farmers to discover government schemes and subsidies
tailored to their specific situation (location, crop, field size, crop stage).

Features:
- Personalized scheme recommendations using Groq LLM
- Real-time search of government schemes using Firecrawl
- Multilingual support (Marathi, Hindi, English)
- Fallback data when APIs are unavailable
"""

import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

from routers import schemes_router, health_router, chat_router
from config import get_settings

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan events."""
    # Startup
    logger.info("🚀 Starting Sugarcane Farmer Advisory API...")
    try:
        settings = get_settings()
        logger.info(f"✅ Configuration loaded successfully")
        logger.info(f"   - Default language: {settings.default_language}")
        logger.info(f"   - Groq model: {settings.groq_model}")
        logger.info(f"   - Debug mode: {settings.debug}")
    except Exception as e:
        logger.error(f"⚠️ Configuration warning: {e}")
        logger.info("   Using fallback configuration...")
    
    yield
    
    # Shutdown
    logger.info("👋 Shutting down Sugarcane Farmer Advisory API...")


# Create FastAPI application
app = FastAPI(
    title="Sugarcane Farmer Advisory API",
    description="""
## 🌾 Personal AI Guide for Farmers

This API helps farmers discover government schemes and subsidies tailored to their specific situation.

### Features
- **Personalized Recommendations**: Based on location, crop, field size, and crop stage
- **Multilingual Support**: Marathi (मराठी), Hindi (हिंदी), English
- **Real-time Search**: Searches government portals for latest scheme information
- **Accurate Benefits**: Calculates exact benefits for farmer's field size

### Main Endpoints
- `POST /api/recommend` - Get personalized scheme recommendations
- `GET /api/schemes/popular` - Get list of popular schemes
- `GET /health` - Check API health

### Supported Crops
Sugarcane, Cotton, Soybean, Rice, Wheat, Onion

### Supported States
Maharashtra (primary), Karnataka, Gujarat, Madhya Pradesh, Uttar Pradesh
    """,
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",      # React dev server
        "http://localhost:5173",      # Vite dev server
        "http://127.0.0.1:5173",
        "http://localhost:8080",
        "*"  # Allow all origins for development (restrict in production)
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(health_router)
app.include_router(schemes_router)
app.include_router(chat_router)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
