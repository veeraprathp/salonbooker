"""
FastAPI main application
"""
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import logging
from datetime import datetime

from app.config import settings
from app.deps import generate_request_id

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Salon Booking API",
    description="WhatsApp-based salon booking system",
    version="0.1.0",
    docs_url="/docs" if settings.is_development else None,
    redoc_url="/redoc" if settings.is_development else None,
)

# CORS middleware for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Vite + React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def add_request_id(request: Request, call_next):
    """Add request ID to all requests for tracking"""
    request_id = generate_request_id()
    request.state.request_id = request_id
    
    response = await call_next(request)
    response.headers["X-Request-ID"] = request_id
    
    return response


@app.get("/health")
async def health_check():
    """
    Health check endpoint
    
    Returns the status of the API and basic system information.
    """
    return {
        "status": "ok",
        "timestamp": datetime.utcnow().isoformat(),
        "environment": settings.environment,
        "version": "0.1.0"
    }


@app.post("/webhook/whatsapp")
async def whatsapp_webhook(request: Request):
    """
    WhatsApp webhook endpoint
    
    Receives incoming messages from WhatsApp BSP.
    This is a stub implementation that will be enhanced in Phase 6.
    """
    request_id = request.state.request_id
    body = await request.json()
    
    logger.info(f"[{request_id}] Received WhatsApp webhook: {body}")
    
    # Log the payload for now
    logger.info(f"Webhook payload: {body}")
    
    return {"status": "ok", "request_id": request_id}


@app.get("/webhook/whatsapp")
async def verify_whatsapp_webhook(
    hub_mode: str = None,
    hub_challenge: str = None,
    hub_verify_token: str = None
):
    """
    WhatsApp webhook verification endpoint
    
    Used by WhatsApp Cloud API to verify the webhook URL.
    Will be fully implemented in Phase 6.
    """
    logger.info(f"Webhook verification attempt: mode={hub_mode}, token={hub_verify_token}")
    
    # For now, just log it
    # In Phase 6, we'll verify the token matches our configured token
    if hub_mode == "subscribe" and hub_verify_token:
        logger.info("Webhook verification successful")
        return int(hub_challenge) if hub_challenge else {"status": "ok"}
    
    return {"status": "error", "message": "Verification failed"}


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """Global exception handler"""
    request_id = getattr(request.state, "request_id", "unknown")
    logger.error(f"[{request_id}] Unhandled exception: {exc}", exc_info=True)
    
    return JSONResponse(
        status_code=500,
        content={
            "status": "error",
            "message": "Internal server error",
            "request_id": request_id
        }
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.is_development
    )
