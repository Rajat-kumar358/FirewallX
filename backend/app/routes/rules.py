from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..security import get_current_user
from .. import schemas
from ..utils import add_log

from ..firewall_engine_windows import (
    create_port_ip_rule,
    create_app_rule,
    delete_rule,
    enable_rule,
    list_rules
)

router = APIRouter(prefix="/api/rules", tags=["Rules"])

@router.get("", response_model=list[schemas.FirewallRuleResponse])
def get_rules(db: Session = Depends(get_db), user=Depends(get_current_user)):
    rules = list_rules()
    return [
        schemas.FirewallRuleResponse(
            name=r.get("name",""),
            direction=r.get("direction",""),
            action=r.get("action",""),
            protocol=r.get("protocol",""),
            local_port=r.get("local_port",""),
            remote_ip=r.get("remote_ip",""),
            program_path=r.get("program_path",""),
            rule_type=r.get("rule_type","PORT_IP"),
            enabled=bool(r.get("enabled", False))
        ) for r in rules
    ]

@router.post("/create")
def create_firewall_rule(payload: schemas.FirewallRuleCreate, db: Session = Depends(get_db), user=Depends(get_current_user)):
    try:
        if payload.rule_type == "APP":
            if not payload.program_path:
                raise RuntimeError("program_path is required for APP rule type")

            create_app_rule(
                name=payload.name,
                direction=payload.direction,
                action=payload.action,
                program_path=payload.program_path,
                description=payload.description or "Created via ShieldWall"
            )

            add_log(db, user.username, "Create APP Firewall Rule", f"Rule: {payload.name} | Program: {payload.program_path}", "INFO")
            return {"status": "success", "message": "APP rule created successfully"}

        # Default: PORT/IP
        create_port_ip_rule(
            name=payload.name,
            direction=payload.direction,
            action=payload.action,
            protocol=payload.protocol,
            local_port=payload.local_port,
            remote_ip=payload.remote_ip,
            description=payload.description or "Created via ShieldWall"
        )
        add_log(db, user.username, "Create PORT/IP Firewall Rule", f"Rule: {payload.name}", "INFO")
        return {"status": "success", "message": "Rule created successfully"}

    except Exception as e:
        add_log(db, user.username, "Create Firewall Rule Failed", str(e), "CRITICAL")
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/delete/{name}")
def remove_rule(name: str, db: Session = Depends(get_db), user=Depends(get_current_user)):
    try:
        delete_rule(name)
        add_log(db, user.username, "Delete Firewall Rule", f"Deleted: {name}", "WARN")
        return {"status": "success", "message": "Rule deleted successfully"}
    except Exception as e:
        add_log(db, user.username, "Delete Rule Failed", str(e), "CRITICAL")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/toggle/{name}")
def toggle_rule(name: str, enable: bool, db: Session = Depends(get_db), user=Depends(get_current_user)):
    try:
        enable_rule(name, enable)
        add_log(db, user.username, "Toggle Firewall Rule", f"{name} -> enabled={enable}", "INFO")
        return {"status": "success", "message": "Rule updated"}
    except Exception as e:
        add_log(db, user.username, "Toggle Rule Failed", str(e), "CRITICAL")
        raise HTTPException(status_code=500, detail=str(e))
