# Developer Portfolio Pro

Developer Portfolio Pro is a premium, personal developer portfolio website and complete administration suit built using **React (Vite)**, **Node.js, Express**, and high-res reactive styled layouts under **Tailwind CSS**. 

Features an interactive frontend timeline, active search and filter matrices for projects, certificate validation links, testimonial sliders, developer blog logs, and a fully functional secure **Admin Dashboard** allowing admins to write, insert, edit, and delete elements in real time.

---

## 🚀 Key Architectural Strengths

- **Cohesive visual identity**: High-contrast, custom light/dark design theme powered by Tailwind with smooth transitions and glassmorphic panels.
- **Fail-safe, Zero-Crash Backend Database**: Integrates a file-system persistent local JSON database, allowing direct full-CRUD state operations without needing an external cluster online. Configured to scale seamlessly to a production **MongoDB Atlas** ledger via environment connection bounds.
- **Standard security filters**: Features password hashing via `bcryptjs`, secure state validations matching RegEx, and token signatures using `jsonwebtoken` (JWT).

---

## 📂 Structural Tree Overview

```text
portfolio-app/
├── data/
│   └── db.json                   # Local persistent Database (pre-seeded with masterclass data)
├── src/
│   ├── components/
│   │   ├── Header.tsx            # Sticky desktop/mobile navigation & theme controller
│   │   ├── Hero.tsx              # Display visual frame & typing carousel strings
│   │   ├── About.tsx             # Bento columns for educational & career timelines
│   │   ├── Skills.tsx            # Animated matrices for technical languages
│   │   ├── Projects.tsx          # Searchable, filterable, and paginated project gallery
│   │   ├── Certifications.tsx    # List credentials & institution validations
│   │   ├── Achievements.tsx      # Merit summaries & competitive awards
│   │   ├── Services.tsx          # Service offerings & SLA metric indicators
│   │   ├── Testimonials.tsx      # Client reviews carousel and rating stars
│   │   ├── Blog.tsx              # Article feeds & scroll-prose reader modal
│   │   ├── Contact.tsx           # Contact form with email format confirmations
│   │   ├── AdminLoginModal.tsx   # Secured administrator authorization credentials gate
│   │   └── AdminDashboard.tsx    # Complete workspace managing stats & items (CRUD)
│   ├── constants.ts              # Global masterclass timeline constants data
│   ├── types.ts                  # Shared compile-safe interfaces
│   ├── index.css                 # Import tailwind, web fonts & fluid animations
│   ├── main.tsx                  # Core mounting point
│   └── App.tsx                   # Master global router holding core dark/light state
├── server.ts                     # Full-stack express routing handler & API maps proxies
├── server_db.ts                  # Local database management class layer
├── metadata.json                 # AI Studio package metadata
└── package.json                  # Managed dependency packages and scripts
```

---

## 🔒 Security Gate & Admin Credentials

Administrators can login by clicking on the **Admin Login** button in the header bar.

- **Admin Email**: `admin@portfolio.pro`
- **Password**: `admin123`

*Upon successful login, a JWT token is generated and cached inside the browser's local storage. This authorizes CRUD operations over API paths by automatically wrapping headers behind `Authorization: Bearer <token>`.*

---

## 🛰️ Secured REST API Specifications

### 🔑 Authentication Gate
| Name | Route | Method | Access | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Login** | `/api/auth/login` | `POST` | Public | Authenticator verifying credentials, issuing signed token |
| **Register** | `/api/auth/register` | `POST` | Public | Register a secondary administrator account |
| **Verify Session**| `/api/auth/verify` | `GET` | Authenticated | Decodes JWT token in headers, returning validation flag |

### 🛠️ Projects catalog ledgers
| Name | Route | Method | Access | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Fetch All** | `/api/projects` | `GET` | Public | Retrieve entire project catalogue |
| **Item Detail** | `/api/projects/:id` | `GET` | Public | Retrieve detailed descriptions for an individual project |
| **Compile New** | `/api/projects` | `POST` | Authenticated | Create a new project card reference in database |
| **Overwrite** | `/api/projects/:id` | `PUT` | Authenticated | Overwrite details for an existing project card |
| **Delete** | `/api/projects/:id` | `DELETE`| Authenticated | Permanently delete project record from database |

### 📜 Certificate validator references
| Name | Route | Method | Access | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Fetch All** | `/api/certificates` | `GET` | Public | Retrieve list of validated authorizations |
| **Audit New** | `/api/certificates` | `POST` | Authenticated | Register a new audited certification |
| **Edit/Update** | `/api/certificates/:id`| `PUT`| Authenticated | Overwrite issuing dates, organizations or image links |
| **Delete** | `/api/certificates/:id`| `DELETE`| Authenticated | Delete certification records |

### 🖋️ Developer journal logs
| Name | Route | Method | Access | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Fetch All** | `/api/blogs` | `GET` | Public | Retrieve chronological engineering journal logs |
| **Read Log** | `/api/blogs/:id` | `GET` | Public | Feed single detailed blog content to reader modal |
| **Compose Log** | `/api/blogs` | `POST` | Authenticated | Write and publish a new engineering blog post |
| **Edit Log** | `/api/blogs/:id` | `PUT` | Authenticated | Overwrite paragraph contents or article metadata |
| **Delete Log** | `/api/blogs/:id` | `DELETE`| Authenticated | Remove blog post reference |

### 📥 Client feedback inquiries
| Name | Route | Method | Access | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Transmit inquiry**| `/api/messages` | `POST` | Public | Transmit custom contact form content |
| **Retrieve Inbox** | `/api/messages` | `GET` | Authenticated | Retrieve lists of accumulated contact forms |
| **Mark as Read** | `/api/messages/:id/read`| `PUT` | Authenticated | Toggle message read status |

---

## ⚙️ Development & Compilations

### 1. Requirements
Ensure you have **Node.js (v18+)** and **npm** installed on your machine.

### 2. Live Dev Server
Start the Express API server and the Vite React frontend concurrently locally:
```bash
npm run dev
```
Navigate to `http://localhost:3000` inside your browser to inspect or operate the suite.

### 3. Build & Test compilation
Verify TypeScript syntax consistency and bundle optimal static code elements into `/dist/` using:
```bash
npm run build
```

---

## 🚢 Production Deployment Blueprints

### 1. Database (MongoDB Atlas)
1. Register a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Deploy a free cluster and copy your **connection URI** string.
3. Configure the `MONGODB_URI` environment variable inside your production hosting environment.

### 2. Backend API Hosting (Render / Heroku)
1. Commit the codebase to a GitHub repository.
2. Register at [Render](https://render.com) and click **New > Web Service**.
3. Select your repository and set these parameters:
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `node dist/server.cjs` or `npm run start`
4. Declare your environment variables:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = `(Your Secure Encryption String)`
   - `MONGODB_URI` = `(Your MongoDB URI copied from Atlas)`

### 3. Frontend Web Hosting (Vercel / Netlify / Cloudflare)
1. Standard Node hosting serves the build assets from the single unified express port cleanly.
2. If you prefer to split the architecture (static React decoupled from the Node API):
   - Import the repository root inside [Vercel](https://vercel.com).
   - Define output compilation path as `dist` and build query as `npm run build`.
   - Update `fetch()` endpoints in `src/App.tsx` and related sub-components to point directly to your deployed backend domain (e.g. `https://my-portfolio-backend.onrender.com`).
