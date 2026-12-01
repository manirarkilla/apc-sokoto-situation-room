# APC Sokoto State Situation Room — 2027 General Elections (LIVE)

Official Election Monitoring, Collation & Parallel Vote Tabulation (PVT) Platform for **All Progressives Congress (APC) — Sokoto State (INEC State Code: `33`)**.

## Complete Official INEC Delimitation Registry
* **State:** Sokoto State — Official INEC Code `33`
* **Senatorial Districts:** 3 (Sokoto North, Sokoto South, Sokoto East)
* **Local Government Areas (LGAs):** All **23** official INEC LGAs (`33/01` Binji through `33/23` Yabo)
* **Registration Areas (Wards):** All **244** official INEC Wards (`33/01/01` through `33/23/10`)
* **Polling Units (PUs):** All **3,991** official INEC Polling Units (`33/01/01/001` through `33/23/10/010`)
* **Clean Live Slate:** Zero pre-seeded demo results or demo incidents — ready for live Form EC8A uploads.

## Official Role-Based Logins (4,262 Accounts • Unified Passcode: `sokoto2027`)

| Level | Count | Username Format (Real INEC Codes) | Example | Access Scope |
| :--- | :---: | :--- | :--- | :--- |
| **State Director** | 1 | `state.33` *(or `director.sokoto`)* | `state.33` | Statewide (All 23 LGAs, 244 Wards, 3,991 PUs) |
| **Senatorial Coordinators** | 3 | `sen.33.north` / `sen.33.south` / `sen.33.east` | `sen.33.north` | Assigned Senatorial District only |
| **LGA Coordinators** | 23 | `lga.33/XX` *(or `lga.33-XX`)* | `lga.33/16` (Sokoto North) | All Wards & PUs in assigned LGA only |
| **Ward Coordinators** | 244 | `ward.33/XX/YY` *(or `ward.33-XX-YY`)* | `ward.33/16/01` | All PUs in assigned Ward only |
| **Polling Unit Agents** | 3,991 | `pu.33/XX/YY/ZZZ` *(or `33/XX/YY/ZZZ`)* | `pu.33/16/01/001` | **Result Entry, Form EC8A Upload, 2G SMS & Incident Report ONLY** (locked to assigned PU; zero collation access) |

## How to Run Locally
* **Option 1 (Localhost Server — Port 8090):** Double-click `run-localhost.bat` (or run `powershell -ExecutionPolicy Bypass -File server.ps1`) and open `http://localhost:8090/`.
* **Option 2 (Zero-Server Standalone):** Double-click `standalone.html` directly in Chrome, Edge, or Firefox.
