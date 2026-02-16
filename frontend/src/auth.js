export function saveToken(token) {
    localStorage.setItem("shieldwall_token", token);
}

export function getToken() {
    return localStorage.getItem("shieldwall_token");
}

export function logout() {
    localStorage.removeItem("shieldwall_token");
}