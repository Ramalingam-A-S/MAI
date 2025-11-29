# MedCentric AI - System Workflow Description

**Project Name:** MedCentric AI
**Goal:** AI-powered hospital resource management and optimization system.

## 1. High-Level Architecture
The system consists of a **Next.js Frontend** (Dashboard, Data Entry), a **Node.js/Express Backend** (API Routes), and a **MongoDB Database**. It integrates with **Google Gemini AI** for analysis and **OpenStreetMap** for logistics.

## 2. Core Workflows

### A. Data Ingestion & Validation
1.  **Input**: Hospital Administrator enters data via **Voice Command** ("Set free beds to 15") or **Web Form**.
2.  **Validation**: Frontend checks constraints (e.g., `Free Beds <= Total Beds`).
3.  **Submission**: Data is sent to the `/api/analyze` endpoint.
4.  **Offline Fallback**: If the network is down, data is saved to a local **Offline Queue** and synced when online.
5.  **Storage**: Validated data is stored in **MongoDB** (`Snapshots` collection).

### B. AI Analysis & Risk Assessment
1.  **Trigger**: New snapshot creation triggers the AI Analyst.
2.  **Processing**:
    *   System fetches recent history and external factors (AQI, Festivals).
    *   Prompts **Gemini AI** (or fallback mock) to analyze risk.
3.  **Output**: AI returns:
    *   **Risk Level** (Low/Medium/High).
    *   **Predictions** (Expected patient inflow in 6h).
    *   **Action Plan** (Recommended steps for staff).
4.  **Storage**: Analysis results are linked to the snapshot and stored in the `Analysis` collection.

### C. Dashboard & Monitoring
1.  **Data Fetching**: Dashboard polls `/api/dashboard` for real-time updates.
2.  **Visualization**:
    *   **Status Cards**: Real-time bed/oxygen counts.
    *   **Inflow Chart**: Historical bar chart of emergency cases.
    *   **Map**: Geographic view of the hospital and transfer candidates.
3.  **Alerts**: If stock (Oxygen/Meds) drops below critical thresholds, the **Background Worker** generates an `Alert` and simulates an SMS notification (Twilio).

### D. Inter-Hospital Transfer (Logistics)
1.  **Trigger**: Admin selects "Transfer Suggestions" for a patient.
2.  **Routing**:
    *   System calculates distance/ETA to nearby hospitals using **Leaflet/OSM**.
    *   Filters hospitals based on **Bed Availability** and **Risk Level**.
3.  **Ranking**: Candidates are ranked by a composite score (Distance + Availability).
4.  **Display**: Best options are shown on the map with routes and ETA.

## 3. Data Models
*   **Hospital**: Static details (Name, Location, Total Capacity).
*   **Snapshot**: Time-series data (Beds Free, Oxygen, Staff, Inflow).
*   **Stock**: Inventory items (Medicine, Equipment) with thresholds.
*   **Analysis**: AI-generated insights and predictions.

## 4. Key Technologies
*   **Frontend**: Next.js, React, Tailwind CSS, Recharts, React-Leaflet.
*   **Backend**: Next.js API Routes, Mongoose (MongoDB).
*   **AI**: Google Gemini Pro (Generative AI).
*   **Tools**: TypeScript, Zod (Validation), Sentry (Monitoring).
