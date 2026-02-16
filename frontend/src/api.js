const API_BASE = "http://127.0.0.1:8000";

export async function apiRequest(path, method = "GET", body = null, token = null) {
    const headers = {};

    // Only set JSON header when body is JSON
    headers["Content-Type"] = "application/json";

    if (token) {
        headers["Authorization"] = "Bearer " + token;
    }

    const options = {
        method: method,
        headers: headers
    };

    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const res = await fetch(API_BASE + path, options);

    const text = await res.text();
    let data = null;

    try {
        data = text ? JSON.parse(text) : null;
    } catch (e) {
        data = text;
    }

    // ✅ IMPORTANT FIX: no optional chaining confusion
    if (!res.ok) {
        if (data && typeof data === "object" && data.detail) {
            throw new Error(data.detail);
        }
        throw new Error("API Request Failed");
    }

    return data;
}

export const API = {
    login: function(payload) {
        return apiRequest("/api/auth/login", "POST", payload, null);
    },

    getRules: function(token) {
        return apiRequest("/api/rules", "GET", null, token);
    },

    createRule: function(token, payload) {
        return apiRequest("/api/rules/create", "POST", payload, token);
    },

    deleteRule: function(token, name) {
        return apiRequest("/api/rules/delete/" + encodeURIComponent(name), "DELETE", null, token);
    },

    toggleRule: function(token, name, enable) {
        return apiRequest(
            "/api/rules/toggle/" + encodeURIComponent(name) + "?enable=" + enable,
            "POST",
            null,
            token
        );
    },

    getLogs: function(token) {
        return apiRequest("/api/logs", "GET", null, token);
    },

    downloadCSV: function() {
        return API_BASE + "/api/reports/download-csv";
    },

    downloadPDF: function() {
        return API_BASE + "/api/reports/download-pdf";
    }
};