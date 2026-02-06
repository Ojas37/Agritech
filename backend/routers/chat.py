"""
Chat API router for Kisan Sarthi chatbot.
Provides conversational AI assistance for farmers in their preferred language.
"""

import logging
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import List, Literal, Optional

from services import GroqService
from config import get_settings, Settings

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["chat"])


class ChatMessage(BaseModel):
    """A single chat message."""
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    """Request body for chat endpoint."""
    message: str
    language: Literal["en", "mr", "hi"] = "en"
    history: Optional[List[ChatMessage]] = []


class ChatResponse(BaseModel):
    """Response from chat endpoint."""
    response: str
    language: str


def get_groq_service(settings: Settings = Depends(get_settings)) -> GroqService:
    """Dependency to get Groq service instance."""
    return GroqService(
        api_key=settings.groq_api_key,
        model=settings.groq_model
    )


# Language-specific system prompts
SYSTEM_PROMPTS = {
    "en": """You are Kisan Sarthi, a friendly and knowledgeable farming assistant for Indian farmers.
Your role is to help farmers with:
- Crop management and best practices
- Pest and disease identification and treatment
- Irrigation and water management
- Fertilizer recommendations
- Weather-related advice
- Government schemes and subsidies
- Market prices and selling tips

Guidelines:
- Be warm, friendly, and encouraging
- Use simple, easy-to-understand language
- Provide practical, actionable advice
- If unsure, recommend consulting local agricultural officer
- Keep responses concise but helpful (2-3 paragraphs max)
- Always respond in English""",

    "mr": """तुम्ही किसान सारथी आहात, भारतीय शेतकऱ्यांसाठी एक मैत्रीपूर्ण आणि जाणकार शेती सहायक.
तुमची भूमिका शेतकऱ्यांना यामध्ये मदत करणे आहे:
- पीक व्यवस्थापन आणि सर्वोत्तम पद्धती
- कीड आणि रोग ओळख आणि उपचार
- सिंचन आणि पाणी व्यवस्थापन
- खत शिफारसी
- हवामान-संबंधित सल्ला
- सरकारी योजना आणि अनुदान
- बाजारभाव आणि विक्री टिप्स

मार्गदर्शक तत्त्वे:
- उबदार, मैत्रीपूर्ण आणि प्रोत्साहित करणारे व्हा
- साधी, सोपी भाषा वापरा
- व्यावहारिक, कृती करण्यायोग्य सल्ला द्या
- खात्री नसल्यास, स्थानिक कृषी अधिकाऱ्याचा सल्ला घ्या असे सांगा
- प्रतिसाद संक्षिप्त पण उपयुक्त ठेवा (जास्तीत जास्त 2-3 परिच्छेद)
- नेहमी मराठीत उत्तर द्या""",

    "hi": """आप किसान सारथी हैं, भारतीय किसानों के लिए एक मित्रवत और जानकार खेती सहायक।
आपकी भूमिका किसानों की इनमें मदद करना है:
- फसल प्रबंधन और सर्वोत्तम तरीके
- कीट और रोग पहचान और उपचार
- सिंचाई और जल प्रबंधन
- उर्वरक सिफारिशें
- मौसम संबंधी सलाह
- सरकारी योजनाएं और सब्सिडी
- बाजार भाव और बिक्री टिप्स

दिशानिर्देश:
- गर्मजोशी से, मित्रवत और प्रोत्साहित करने वाले बनें
- सरल, आसान भाषा का उपयोग करें
- व्यावहारिक, कार्रवाई योग्य सलाह दें
- अनिश्चित होने पर, स्थानीय कृषि अधिकारी से परामर्श की सलाह दें
- प्रतिक्रियाएं संक्षिप्त लेकिन सहायक रखें (अधिकतम 2-3 पैराग्राफ)
- हमेशा हिंदी में जवाब दें"""
}


@router.post("/chat", response_model=ChatResponse, summary="Chat with Kisan Sarthi")
async def chat_with_assistant(
    request: ChatRequest,
    groq: GroqService = Depends(get_groq_service)
) -> ChatResponse:
    """
    Chat with Kisan Sarthi, the AI farming assistant.
    
    Supports English, Marathi (mr), and Hindi (hi).
    """
    try:
        logger.info(f"Chat request in {request.language}: {request.message[:50]}...")
        
        # Build conversation history
        messages = [
            {"role": "system", "content": SYSTEM_PROMPTS.get(request.language, SYSTEM_PROMPTS["en"])}
        ]
        
        # Add conversation history (last 6 messages)
        for msg in (request.history or [])[-6:]:
            messages.append({"role": msg.role, "content": msg.content})
        
        # Add current user message
        messages.append({"role": "user", "content": request.message})
        
        # Call Groq API
        response = groq.client.chat.completions.create(
            model=groq.model,
            messages=messages,
            temperature=0.7,
            max_tokens=1000,
        )
        
        assistant_response = response.choices[0].message.content
        logger.info(f"Chat response generated successfully")
        
        return ChatResponse(
            response=assistant_response,
            language=request.language
        )
        
    except Exception as e:
        logger.error(f"Chat error: {str(e)}")
        # Return fallback response
        fallback_responses = {
            "en": "I apologize, but I'm having trouble connecting right now. Please try again in a moment, or visit the Schemes page for information on government programs.",
            "mr": "माफ करा, पण मला आत्ता कनेक्ट करण्यात समस्या येत आहे. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा, किंवा सरकारी कार्यक्रमांची माहिती मिळवण्यासाठी योजना पृष्ठ पहा.",
            "hi": "क्षमा करें, लेकिन मुझे अभी कनेक्ट करने में समस्या हो रही है। कृपया कुछ देर बाद पुनः प्रयास करें, या सरकारी कार्यक्रमों की जानकारी के लिए योजना पृष्ठ देखें।"
        }
        return ChatResponse(
            response=fallback_responses.get(request.language, fallback_responses["en"]),
            language=request.language
        )
