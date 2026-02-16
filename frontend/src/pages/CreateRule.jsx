import React, { useMemo, useState } from "react";
import { API } from "../api.js";
import { getToken } from "../auth.js";
import { useToast } from "../components/Toast.jsx";

export default function CreateRule() {
  const token = getToken();
  const { showToast } = useToast();

  const getDefaultName = () => {
    const now = new Date();
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
      now.getDate()
    ).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;
    return `ShieldWall Rule ${stamp}`;
  };

  const [ruleType, setRuleType] = useState("PORT_IP"); // PORT_IP | APP
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: getDefaultName(),
    direction: "Inbound",
    action: "Block",
    protocol: "TCP",
    local_port: "4444",
    remote_ip: "",
    program_path: "",
    description: "Created via ShieldWall"
  });

  const isPortIp = useMemo(() => ruleType === "PORT_IP", [ruleType]);
  const isApp = useMemo(() => ruleType === "APP", [ruleType]);

  const validate = () => {
    if (!form.name || form.name.trim().length < 3) {
      showToast({
        type: "warning",
        title: "Validation Error",
        message: "Rule name must be at least 3 characters."
      });
      return false;
    }

    if (isApp) {
      if (!form.program_path || form.program_path.trim().length < 3) {
        showToast({
          type: "warning",
          title: "Validation Error",
          message: "Program path is required for APP rule."
        });
        return false;
      }
    }

    if (isPortIp) {
      if (form.protocol === "Any" && form.local_port && form.local_port.trim().length > 0) {
        showToast({
          type: "warning",
          title: "Protocol Mismatch",
          message: "Local Port is only valid with TCP/UDP. Select TCP or UDP."
        });
        return false;
      }
    }

    return true;
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!token) {
      showToast({
        type: "error",
        title: "Session Expired",
        message: "Please login again."
      });
      return;
    }

    if (!validate()) return;

    setLoading(true);

    try {
      const payload = {
        name: form.name.trim(),
        rule_type: ruleType,
        direction: form.direction,
        action: form.action,
        protocol: form.protocol,
        local_port: form.local_port?.trim() || null,
        remote_ip: form.remote_ip?.trim() || null,
        program_path: form.program_path?.trim() || null,
        description: form.description?.trim() || "Created via ShieldWall"
      };

      await API.createRule(token, payload);

      showToast({
        type: "success",
        title: "Rule Created",
        message: `${ruleType === "APP" ? "APP" : "PORT/IP"} rule created successfully.`
      });

      setForm({
        name: getDefaultName(),
        direction: "Inbound",
        action: "Block",
        protocol: "TCP",
        local_port: "",
        remote_ip: "",
        program_path: "",
        description: "Created via ShieldWall"
      });
    } catch (err) {
      showToast({
        type: "error",
        title: "Create Rule Failed",
        message: err.message
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 900, color: "#00e5ff" }}>➕ Create Firewall Rule</div>
            <div className="helper">
              Create rules for Ports/IP or block Programs (EXE) using ShieldWall Windows Firewall Engine.
            </div>
          </div>

          <button className="btn" disabled={loading}>
            {loading ? "Creating..." : "Create Rule"}
          </button>
        </div>

        {/* Rule Type Selector */}
        <div className="formGrid">
          <div>
            <label>Rule Type</label>
            <select className="input" value={ruleType} onChange={(e) => setRuleType(e.target.value)}>
              <option value="PORT_IP">PORT / IP Rule</option>
              <option value="APP">APP (EXE) Rule</option>
            </select>
            <div className="helper">APP rules can block apps like chrome.exe, anydesk.exe etc.</div>
          </div>

          <div>
            <label>Rule Name</label>
            <input
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Example: ShieldWall Block RDP"
            />
            <div className="helper">Must be unique in Windows Firewall</div>
          </div>
        </div>

        {/* Common Settings */}
        <div className="formGrid">
          <div>
            <label>Direction</label>
            <select
              className="input"
              value={form.direction}
              onChange={(e) => setForm({ ...form, direction: e.target.value })}
            >
              <option value="Inbound">Inbound</option>
              <option value="Outbound">Outbound</option>
            </select>
          </div>

          <div>
            <label>Action</label>
            <select className="input" value={form.action} onChange={(e) => setForm({ ...form, action: e.target.value })}>
              <option value="Allow">Allow</option>
              <option value="Block">Block</option>
            </select>
          </div>
        </div>

        {/* PORT/IP Rule Controls */}
        {isPortIp && (
          <>
            <div className="formGrid">
              <div>
                <label>Protocol</label>
                <select
                  className="input"
                  value={form.protocol}
                  onChange={(e) => setForm({ ...form, protocol: e.target.value })}
                >
                  <option value="TCP">TCP</option>
                  <option value="UDP">UDP</option>
                  <option value="Any">Any</option>
                </select>
              </div>

              <div>
                <label>Local Port</label>
                <input
                  className="input"
                  placeholder='Example: "80" or "80-90" or "80,443"'
                  value={form.local_port}
                  onChange={(e) => setForm({ ...form, local_port: e.target.value })}
                />
                <div className="helper">Leave empty for any port</div>
              </div>

              <div>
                <label>Remote IP</label>
                <input
                  className="input"
                  placeholder='Example: "1.2.3.4" or "1.2.3.0/24"'
                  value={form.remote_ip}
                  onChange={(e) => setForm({ ...form, remote_ip: e.target.value })}
                />
                <div className="helper">Leave empty for any IP</div>
              </div>
            </div>
          </>
        )}

        {/* APP Rule Controls */}
        {isApp && (
          <>
            <div>
              <label>Program Path (EXE)</label>
              <input
                className="input"
                placeholder='Example: C:\Program Files\Google\Chrome\Application\chrome.exe'
                value={form.program_path}
                onChange={(e) => setForm({ ...form, program_path: e.target.value })}
              />
              <div className="helper">
                Tip: Use full path of EXE. Example: chrome.exe / anydesk.exe / python.exe
              </div>
            </div>
          </>
        )}

        <div>
          <label>Description</label>
          <textarea
            rows="3"
            className="input"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="helper" style={{ marginTop: 6, lineHeight: 1.7 }}>
          ⚠️ Run Backend as <b>Administrator</b> to create/delete rules.
          <br />
          ✅ APP rules block a specific program using Windows Defender Firewall.
        </div>
      </form>
    </div>
  );
}
