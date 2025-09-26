# Mobile-Tracker-Application
# 📱 Mobile Tracker Application (Dashboard Clone)

A full-stack **Mobile Tracker Application** inspired by [Mobile Tracker Free](https://mobile-tracker-free.com/).  
This project replicates the **dashboard interface and device management flow** to demonstrate UI/UX cloning, authentication, and scalable backend integration.

---

## 🚀 Features

- **Dashboard Interface**
  - Dark sidebar navigation with all key modules (SMS, MMS, Calls, Locations, Pictures, etc.)
  - Responsive design (desktop, tablet, and mobile)

- **Device Management**
  - Add, edit, and remove devices
  - Warning banners and guided installation instructions
  - Device list with search, filters, and pagination

- **Authentication**
  - Secure login & signup with JWT
  - Role-based access for different users
  - Account management dashboard

- **Interactive UI**
  - Real-time navigation with active menu highlighting
  - State management for smooth transitions
  - Form validation with error and success states

---

## 🛠️ Tech Stack

- **Frontend:** React.js (Hooks, Router, Component-based design)  
- **Backend:** Node.js + Express.js  
- **Database:** Firebase / MongoDB (configurable)  
- **Auth:** JWT-based authentication  
- **Styling:** TailwindCSS / CSS Modules  
- **Other:** RESTful APIs, state management, form validation

---

## 📂 Project Structure

```bash
project-root/
├─ src/
│  ├─ components/
│  │  ├─ Header.tsx
│  │  └─ Sidebar.tsx
│  ├─ pages/
│  │  ├─ SMS/
│  │  │  ├─ SMSAlert.tsx
│  │  │  └─ SMSData.tsx
│  │  ├─ AddDevice.tsx
│  │  ├─ Apps.tsx
│  │  ├─ Calendar.tsx
│  │  ├─ Calls.tsx
│  │  ├─ Clipboard.tsx
│  │  ├─ Contacts.tsx
│  │  ├─ Dashboard.tsx
│  │  ├─ FileExplorer.tsx
│  │  ├─ InstantMessaging.tsx
│  │  ├─ LiveViewing.tsx
│  │  ├─ Locations.tsx
│  │  ├─ MMS.tsx
│  │  ├─ MyAccount.tsx
│  │  ├─ Pictures.tsx
│  │  ├─ RemoteControl.tsx
│  │  ├─ ScheduleRestriction.tsx
│  │  ├─ Screenshot.tsx
│  │  ├─ SiteWeb.tsx
│  │  ├─ SMSCommands.tsx
│  │  └─ Statistics.tsx
│  ├─ App.tsx
│  ├─ index.css
│  ├─ main.tsx
│  └─ vite-env.d.ts
├─ .gitignore
├─ index.html
├─ package.json
├─ package-lock.json
├─ eslint.config.js
├─ postcss.config.js
├─ tailwind.config.js
├─ tsconfig.json
├─ tsconfig.node.json
└─ vite.config.ts
