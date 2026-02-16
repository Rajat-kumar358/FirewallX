import React, { createContext, useContext, useEffect, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const showToast = ({ type = "info", title = "ShieldWall", message = "", duration = 3000 }) => {
    const id = Date.now() + Math.random();

    const toast = { id, type, title, message, duration };
    setToasts((prev) => [toast, ...prev]);

    setTimeout(() => removeToast(id), duration);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Toast UI Container */}
      <div style={styles.container}>
        {toasts.map((t) => (
          <div key={t.id} style={{ ...styles.toast, ...getToastStyle(t.type) }}>
            <div style={styles.titleRow}>
              <div style={styles.title}>
                {getIcon(t.type)} {t.title}
              </div>
              <button style={styles.closeBtn} onClick={() => removeToast(t.id)}>
                ✖
              </button>
            </div>
            <div style={styles.message}>{t.message}</div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

/* Helpers */
function getIcon(type) {
  if (type === "success") return "✅";
  if (type === "error") return "❌";
  if (type === "warning") return "⚠️";
  return "ℹ️";
}

function getToastStyle(type) {
  if (type === "success") return styles.success;
  if (type === "error") return styles.error;
  if (type === "warning") return styles.warning;
  return styles.info;
}

const styles = {
  container: {
    position: "fixed",
    top: 18,
    right: 18,
    display: "grid",
    gap: 10,
    zIndex: 9999
  },
  toast: {
    width: "min(360px, 90vw)",
    padding: "12px 14px",
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,.08)",
    background: "rgba(10, 16, 30, .92)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 20px 70px rgba(0,0,0,.55)"
  },
  titleRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12
  },
  title: {
    fontWeight: 800,
    fontSize: 14,
    color: "#e8f0ff"
  },
  message: {
    marginTop: 6,
    fontSize: 13,
    color: "#94a3b8",
    lineHeight: 1.4
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#94a3b8",
    fontSize: 14
  },

  info: {
    border: "1px solid rgba(0,229,255,.22)"
  },
  success: {
    border: "1px solid rgba(43,255,136,.22)"
  },
  warning: {
    border: "1px solid rgba(255,204,0,.22)"
  },
  error: {
    border: "1px solid rgba(255,77,109,.25)"
  }
};
