from pydantic import BaseModel, Field
from typing import Optional, Literal, List
from datetime import datetime

class LoginRequest(BaseModel):
    username: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UserProfile(BaseModel):
    username: str
    role: str

# ✅ UPDATED: Added rule_type + program_path for EXE blocking rules
class FirewallRuleCreate(BaseModel):
    name: str = Field(..., min_length=3, max_length=80)

    # ✅ NEW
    rule_type: Literal["PORT_IP", "APP"] = "PORT_IP"

    direction: Literal["Inbound", "Outbound"]
    action: Literal["Allow", "Block"]

    # ✅ protocol still supported for PORT/IP rules
    protocol: Literal["TCP", "UDP", "Any"] = "TCP"

    # ✅ Port/IP options (PORT_IP rules)
    local_port: Optional[str] = None
    remote_ip: Optional[str] = None

    # ✅ NEW (APP rules)
    program_path: Optional[str] = None

    description: Optional[str] = "Created via ShieldWall"

class FirewallRuleResponse(BaseModel):
    name: str
    direction: str
    action: str
    protocol: str
    local_port: str
    remote_ip: str

    # ✅ NEW fields returned (best-effort)
    program_path: str
    rule_type: str

    enabled: bool

class AuditLogResponse(BaseModel):
    id: int
    action: str
    username: str
    details: str
    level: str
    created_at: datetime

class DashboardStats(BaseModel):
    total_rules: int
    active_rules: int
    blocked_rules: int
    allowed_rules: int
    last_actions: List[AuditLogResponse]
