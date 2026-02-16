import subprocess
from typing import List, Dict, Optional

APP_RULE_PREFIX = "ShieldWall"  # Only show ShieldWall rules

def _run_ps(command: str) -> str:
    completed = subprocess.run(
        ["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", command],
        capture_output=True,
        text=True
    )
    if completed.returncode != 0:
        err = (completed.stderr or "").strip()
        out = (completed.stdout or "").strip()
        raise RuntimeError(err if err else (out if out else "PowerShell execution failed"))
    return completed.stdout.strip()

def create_port_ip_rule(
    name: str,
    direction: str,
    action: str,
    protocol: str,
    local_port: Optional[str],
    remote_ip: Optional[str],
    description: str
):
    """
    PORT/IP rule creation
    """
    name = (name or "").strip()
    direction = (direction or "Inbound").strip()
    action = (action or "Block").strip()
    protocol = (protocol or "Any").strip()
    description = (description or "Created via ShieldWall").replace('"', "'").strip()

    local_port = (local_port or "").strip()
    remote_ip = (remote_ip or "").strip()

    cmd = f'New-NetFirewallRule -DisplayName "{name}" -Direction {direction} -Action {action} -Profile Any -Description "{description}"'

    if protocol.upper() in ["TCP", "UDP"]:
        cmd += f" -Protocol {protocol.upper()}"
        if local_port:
            cmd += f' -LocalPort "{local_port}"'
    else:
        # Any: safest
        pass

    if remote_ip:
        cmd += f' -RemoteAddress "{remote_ip}"'

    _run_ps(cmd)
    return True

def create_app_rule(
    name: str,
    direction: str,
    action: str,
    program_path: str,
    description: str
):
    """
    APP/EXE rule creation (block program)
    """
    name = (name or "").strip()
    direction = (direction or "Outbound").strip()
    action = (action or "Block").strip()
    program_path = (program_path or "").strip()
    description = (description or "Created via ShieldWall").replace('"', "'").strip()

    if not program_path:
        raise RuntimeError("Program path is required for APP rule.")

    # ✅ Must escape quotes inside program path
    safe_path = program_path.replace('"', "'")

    cmd = (
        f'New-NetFirewallRule -DisplayName "{name}" '
        f'-Direction {direction} '
        f'-Action {action} '
        f'-Program "{safe_path}" '
        f'-Profile Any '
        f'-Description "{description}"'
    )

    _run_ps(cmd)
    return True

def delete_rule(name: str):
    name = (name or "").strip()
    cmd = f'Get-NetFirewallRule -DisplayName "{name}" | Remove-NetFirewallRule'
    _run_ps(cmd)
    return True

def enable_rule(name: str, enable: bool):
    name = (name or "").strip()
    state = "True" if enable else "False"
    cmd = f'Set-NetFirewallRule -DisplayName "{name}" -Enabled:{state}'
    _run_ps(cmd)
    return True

def list_rules() -> List[Dict]:
    """
    ✅ Industry listing:
    - Only ShieldWall rules
    - Try to also fetch Program path (when it exists)
    """
    ps = f"""
    $rules = Get-NetFirewallRule |
      Where-Object {{ $_.DisplayName -like "{APP_RULE_PREFIX}*" }} |
      Select-Object DisplayName, Enabled, Direction, Action

    $out = @()

    foreach ($r in $rules) {{
        $pf = Get-NetFirewallPortFilter -AssociatedNetFirewallRule $r -ErrorAction SilentlyContinue
        $af = Get-NetFirewallAddressFilter -AssociatedNetFirewallRule $r -ErrorAction SilentlyContinue
        $appf = Get-NetFirewallApplicationFilter -AssociatedNetFirewallRule $r -ErrorAction SilentlyContinue

        $localPort = ""
        $protocol = ""
        $remoteIP = ""
        $program = ""

        if ($pf) {{
            $localPort = $pf.LocalPort
            $protocol = $pf.Protocol
        }}

        if ($af) {{
            $remoteIP = $af.RemoteAddress
        }}

        if ($appf) {{
            $program = $appf.Program
        }}

        $ruleType = "PORT_IP"
        if ($program -and $program -ne "") {{
            $ruleType = "APP"
        }}

        $out += [PSCustomObject]@{{
            name = $r.DisplayName
            enabled = [bool]$r.Enabled
            direction = "$($r.Direction)"
            action = "$($r.Action)"
            protocol = "$protocol"
            local_port = "$localPort"
            remote_ip = "$remoteIP"
            program_path = "$program"
            rule_type = "$ruleType"
        }}
    }}

    $out | ConvertTo-Json -Depth 3
    """

    raw = _run_ps(ps)

    import json
    if not raw:
        return []

    try:
        data = json.loads(raw)
        if isinstance(data, dict):
            return [data]
        return data
    except Exception:
        return []
