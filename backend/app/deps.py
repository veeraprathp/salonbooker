"""
Shared dependencies and utilities
"""
from fastapi import Header, HTTPException
from typing import Annotated
import uuid


def generate_request_id() -> str:
    """Generate unique request ID for tracking"""
    return str(uuid.uuid4())


async def get_current_user(authorization: Annotated[str, Header()] = None):
    """
    Verify Supabase JWT and return user
    
    This is a placeholder that will be implemented in Phase 5
    when we integrate Supabase Auth properly.
    """
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing authorization header")
    
    # TODO: Implement JWT verification with Supabase
    # For now, this is a stub
    token = authorization.replace("Bearer ", "")
    
    return {"id": "placeholder-user-id", "token": token}
