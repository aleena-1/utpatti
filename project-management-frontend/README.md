# Utpatti: Enterprise SDLC & Task Orchestration System

Utpatti is a comprehensive project management solution architected to facilitate the end-to-end Software Development Life Cycle (SDLC). The platform provides a centralized environment for cross-functional teams to collaborate while maintaining a high standard of data integrity and operational transparency.

## Core Architectural Pillars

### 1. Advanced Role-Based Access Control (RBAC)

The system implements a granular permission model to ensure organizational security:

* **Administrative Tier (Managers):** Exclusive access to team composition, user lifecycle management, and high-level project oversight.
* **Technical Tier (Developers, Designers, Testers):** Streamlined interfaces focused on task execution and phase transitions within the SDLC.

### 2. Immutable Audit Logging

To ensure accountability, Utpatti features a robust **Task History** mechanism. Every state transition is recorded as an immutable log entry, capturing:

* Original and subsequent SDLC phases.
* The identity of the modifying agent.
* Precise UTC timestamps of the transition.

### 3. Secure Authentication & API Infrastructure

Security is integrated into the core service layer:

* **One-Way Cryptographic Hashing:** User credentials are secured using `bcryptjs` before persistence.
* **Stateless API Protection:** All backend endpoints are guarded by custom header-based middleware (`x-api-key`) to prevent unauthorized cross-origin requests.

---

## Technical Specifications

 Layer        | Technologies 
 **Frontend** | React 18, Tailwind CSS, React Router, Recharts 
 **Backend**  | Node.js, Express.js 
 **Database** | MongoDB, Mongoose ODM 
 **Security** | BcryptJS, API-Key Middleware 

---

## Deployment & Configuration

### Prerequisites

* Node.js Environment (LTS)
* MongoDB Instance (Community Server or Atlas)

### Backend Configuration

1. Navigate to the `/project-management-backend` directory.
2. Install required dependencies via `npm install`.
3. Configure the environment variables in a `.env` file:
```env
MONGO_URI=your_mongodb_connection_string
API_KEY=utpatti-secret-api-key-2024
PORT=5000

```


4. Execute `npm start` to initialize the server and auto-seed the administrative account.

### Frontend Configuration

1. Navigate to the `/project-management-frontend` directory.
2. Install dependencies via `npm install`.
3. Launch the development server using `npm run dev`.

---

## Reviewer Documentation

To evaluate the administrative and team management functionalities, please utilize the following pre-seeded credentials:

* **Administrative Identity:** `admin@utpatti.com`
* **Credential:** `admin123`

*Note: Public registration is restricted to technical roles to preserve the integrity of the administrative hierarchy.*


### Final Repository Push

Run these commands in your VS Code terminal to finalize the repository:

```bash
git add .
git commit -m "Deployment: Implemented RBAC, Bcrypt hashing, and Task Audit infrastructure"
git push -u origin main

```