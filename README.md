# 🛡️ ShieldWall – Industry Level Windows Firewall Manager (FastAPI + React)

ShieldWall is an **industry-grade Windows Firewall Management Software** built using:

✅ **FastAPI (Backend API + JWT Authentication)**  
✅ **React + Vite (Frontend Dashboard)**  
✅ **Windows Defender Firewall PowerShell Engine**  
✅ **SQLite Audit Logs (Action History)**  
✅ **Reports Export (PDF + CSV)**  
✅ **Dark Cyber Security UI Theme**  

This tool provides a professional dashboard to create, view, enable/disable, and delete firewall rules in real-time.

---

## 📌 Key Features

### ✅ Core Firewall Features
- ✅ Create **Inbound/Outbound firewall rules**
- ✅ Allow / Block rules
- ✅ Protocol support: **TCP / UDP / Any**
- ✅ Port blocking: **single port**, **ranges**, **multiple ports**
- ✅ Remote IP blocking support
- ✅ Enable / Disable any rule
- ✅ Delete firewall rule instantly

### ✅ APP / EXE Based Blocking (Industry Feature)
- ✅ Block applications using EXE path (e.g., `chrome.exe`, `anydesk.exe`)
- ✅ Works using Windows Defender Firewall `-Program` rule type
- ✅ Can apply to inbound/outbound traffic

### ✅ Dashboard
- ✅ Total rules count
- ✅ Active rules count
- ✅ Blocked / Allowed rules statistics
- ✅ ShieldWall status display

### ✅ Audit Logging (SIEM Style)
- ✅ Every critical action is logged:
  - Login activity
  - Rule creation
  - Rule deletion
  - Enable/Disable updates
- ✅ Stored in **SQLite database**
- ✅ View logs inside ShieldWall UI

### ✅ Reports (Export)
- ✅ Download firewall rules in **CSV**
- ✅ Download security report in **PDF**

### ✅ Secure Authentication
- ✅ JWT Token-based authentication
- ✅ Protected API endpoints
- ✅ Admin-only access model (demo-ready)

---

## 🧰 Technology Stack

### ✅ Frontend
- React + Vite
- CSS (Dark Cyber Theme)
- React Router

### ✅ Backend
- FastAPI
- JWT Authentication
- SQLAlchemy (SQLite)
- PowerShell Engine integration

---

## 📂 Project Structure

```
ShieldWall/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── security.py
│   │   ├── utils.py
│   │   ├── seed_admin.py
│   │   ├── firewall_engine_windows.py
│   │   └── routes/
│   │       ├── auth.py
│   │       ├── rules.py
│   │       ├── logs.py
│   │       └── reports.py
│   ├── requirements.txt
│   └── run_backend.bat
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    ├── run_frontend.bat
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── api.js
        ├── auth.js
        ├── styles/
        │   └── shieldwall.css
        ├── components/
        │   ├── Sidebar.jsx
        │   ├── Topbar.jsx
        │   ├── StatCard.jsx
        │   ├── DataTable.jsx
        │   └── Toast.jsx
        └── pages/
            ├── Login.jsx
            ├── Dashboard.jsx
            ├── Rules.jsx
            ├── CreateRule.jsx
            ├── Logs.jsx
            ├── Reports.jsx
            └── Settings.jsx
```

---

## ✅ Installation & Setup (Windows)

### ✅ Requirements
- Windows 10/11
- Python **3.11 or 3.12**
- Node.js **18+**
- PowerShell enabled
- VS Code (optional but recommended)

---

## ▶️ Run Backend (FastAPI)

⚠️ IMPORTANT: Run backend as **Administrator** because Windows Firewall needs admin privileges.

### ✅ Step 1: Open Terminal (Admin)
Open **PowerShell / Windows Terminal** as Administrator.

### ✅ Step 2: Go to backend folder
```powershell
cd "D:\Projects of cyber security\FirewallX\backend"
```

### ✅ Step 3: Create virtual environment (first time)
```powershell
python -m venv venv
```

### ✅ Step 4: Activate venv
```powershell
venv\Scripts\activate
```

### ✅ Step 5: Install dependencies
```powershell
pip install --upgrade pip setuptools wheel
pip install passlib==1.7.4 bcrypt==4.0.1
pip install -r requirements.txt
```

### ✅ Step 6: Start backend server
```powershell
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL:
✅ http://127.0.0.1:8000

Swagger Docs:
✅ http://127.0.0.1:8000/docs

---

## ▶️ Run Frontend (React + Vite)

### ✅ Step 1: Open New Terminal
(No admin required)

### ✅ Step 2: Go to frontend folder
```powershell
cd "D:\Projects of cyber security\FirewallX\frontend"
```

### ✅ Step 3: Install dependencies (first time)
```powershell
npm install
```

### ✅ Step 4: Start frontend
```powershell
npm run dev
```

Frontend URL:
✅ http://localhost:5173

---

## 🔐 Default Admin Login

✅ Username: `admin`  
✅ Password: `admin123`

⚠️ For security, change it in:
`backend/app/config.py`

---

## 🧪 Example Rules

### ✅ Block Port Rule
- Rule Type: `PORT / IP`
- Action: `Block`
- Direction: `Inbound`
- Protocol: `TCP`
- Local Port: `4444`

### ✅ Block App Rule (EXE)
- Rule Type: `APP (EXE)`
- Action: `Block`
- Direction: `Outbound`
- Program Path:  
  `C:\Program Files\Google\Chrome\Application\chrome.exe`

---

## ⚠️ Common Issues & Fixes

### ✅ 1) Access is denied while creating rule
✅ Solution: Run backend as **Administrator**

### ✅ 2) CORS error on login
✅ Solution: Restart backend and ensure CORS is enabled inside `app/main.py`

### ✅ 3) bcrypt / passlib error
✅ Solution: Install compatible versions:
```powershell
pip install passlib==1.7.4 bcrypt==4.0.1
```

---

## 🚀 Future Enhancements (Industry Upgrades)
- ✅ Rule scheduling (auto-expiry)
- ✅ Import/Export rules (JSON)
- ✅ Advanced filters and sorting
- ✅ Risk scoring and alerts
- ✅ Windows firewall log monitoring (real-time)
- ✅ Multiple users + roles system
- ✅ Desktop app packaging (Electron)

---

## 📜 License
This project is created for educational + cybersecurity learning purposes.

⚠️ Use responsibly. Do not deploy on production without proper testing.

---

## 👨‍💻 Author
Made with ❤️ for Cybersecurity Projects (PortIntelX-style Industry UI).
