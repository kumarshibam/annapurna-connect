# 🥗 Annapurna Connect — Pure Veg Surplus Food Rescue & Disaster Relief Grid

![Next.js](https://img.shields.io/badge/Next.js-16_App_Router-black?logo=next.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas_%26_Mongoose-47A248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Modern_Glass_UI-38B2AC?logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/Focus-India_Civic--Tech-orange)

**Annapurna Connect** is a full-stack civic-tech web application built for India to connect **100% Pure Vegetarian** surplus food donors with verified local NGOs while enabling transparent, auditable **INR (`₹`) disaster relief crowdfunding** with instant **Section 80G tax receipts**.

---

## ✨ Key Features

- **🥗 100% Pure Veg Surplus Food Rescue (`/donate`):** Restaurants, banquets, temples, and individuals can list freshly prepared Pure Veg meals with FSSAI hygiene checks, safe consumption windows, and instant tracking IDs (`AC-FOOD-2026-...`).
- **🚨 Disaster Relief Crowdfunding & 80G Bills (`/donate?tab=relief`):** Zero-login INR (`₹`) UPI/card donations for regional relief drives with instant downloadable **Section 80G tax-exemption receipts** (`AC-FUND-2026-...`).
- **🔍 Public Chain-of-Custody Tracker (`/track`):** Real-time 4-stage milestone tracking and an **NDMA-format Live Public Feed** with downloadable audit vouchers.
- **🔐 Role-Based Portals (`/portal` & `/admin`):**
  - **Donor Portal:** Track food listings, filter personal contributions, and download 80G bills.
  - **NGO Pickup Desk:** Claim Admin-approved Pure Veg pickups, mark deliveries complete, and publish field fund utilization proofs.
  - **Admin Control Dashboard:** Approve NGO Darpan IDs, approve/cancel food listings by location coverage, launch/restore relief campaigns, and manage support tickets.
- **🏛️ Verified Indian NGO Directory (`/ngos`):** Searchable state-wise directory of verified NGOs with NITI Aayog Darpan IDs.

---

## 🛠️ Tech Stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend:** Next.js REST API Routes (`/api/bootstrap`, `/api/auth`, `/api/food`, `/api/donations`, `/api/campaigns`, `/api/ngos`, `/api/contact`)
- **Database & Auth:** MongoDB Atlas, Mongoose ODM, `bcryptjs` password hashing

---

## 🚀 Quick Local Setup

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/annapurna-connect.git
cd annapurna-connect
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory and add your MongoDB Atlas connection string:
```env
MONGODB_URI=mongodb+srv://<db_username>:<db_password>@<cluster-url>/annapurna_connect?retryWrites=true&w=majority
```

### 4. Run the Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser. On first load, `/api/bootstrap` automatically seeds sample Indian campaigns, NGOs, food listings, and a default Admin account.

---

## 🔑 Default Demo Credentials

| Role | Portal URL | Email | Password |
| :--- | :--- | :--- | :--- |
| **Admin** | `/admin` | `admin@annapurna.in` | `admin123` |
| **Donor / NGO** | `/portal?role=donor` or `/portal?role=ngo` | Create an account via **Sign Up** tab | Your chosen password |

---

## 📁 Project Structure

```text
annapurna-connect/
├── public/images/            # Campaign & relief visuals
└── src/
    ├── app/
    │   ├── page.js           # Home page & live impact overview
    │   ├── donate/page.js    # Pure Veg food form & relief campaigns
    │   ├── track/page.js     # Public Track ID lookup & NDMA feed
    │   ├── ngos/page.js      # Verified Indian NGO directory
    │   ├── portal/page.js    # Donor Portal & NGO Pickup Desk
    │   ├── admin/page.js     # Admin Control Dashboard
    │   ├── about/page.js     # Project overview & creator profile
    │   ├── contact/page.js   # 24/7 India Disaster Helpline form
    │   └── api/              # Next.js backend REST endpoints
    ├── components/           # Navbar, Footer, Donation & Auth Modals
    ├── context/AppContext.js # Global state synced with MongoDB
    ├── lib/                  # MongoDB connection & initial data seeder
    ├── models/index.js       # Mongoose schemas (7 collections)
    └── utils/                # Printable 80G receipt & voucher generator
```

---

## 👨‍💻 Author

**Shibam Ku. Behera**  
Full Stack Web Developer • Master of Computer Applications (MCA)  
[Connect on LinkedIn](https://www.linkedin.com/in/shibam-behera-b652251b6/)
