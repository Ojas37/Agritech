"""
Routers package for Sugarcane Farmer Advisory Backend.
"""

from .schemes import router as schemes_router
from .health import router as health_router
from .chat import router as chat_router

__all__ = [
    "schemes_router",
    "health_router",
    "chat_router"
]
