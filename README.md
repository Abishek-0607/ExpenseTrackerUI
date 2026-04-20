
---

# 📁 Frontend README (React UI)

```md
# 💰 Expense Tracker Frontend

A modern React-based UI for tracking personal expenses with a clean dashboard and form-based input system.

---

## 🚀 Features
- Add new expenses
- View all expenses in table/card format
- Delete expenses
- Form validation handling
- Responsive UI
- API integration with Flask backend

---

## 🛠️ Tech Stack
- React.js (Vite or CRA)
- Axios (API calls)
- CSS / Tailwind (if used)
- React Hooks

---

## 📦 Installation

### 1. Clone repository
```bash
git clone https://github.com/Abishek-0607/ExpenseTrackerUI.git
cd expense-tracker-frontend

### 2. Install dependencies
npm install

### 3. Run Application
npm run dev
App runs on:
http://localhost:5173

📂 Project Structure
src/
│
├── api/
│   └── expenseApi.js
│
├── components/
│   ├── ExpenseForm.jsx
│   └── ExpenseList.jsx
│
├── styles/
│   └── styles.css
│
├── App.jsx
└── README.md

LIVE DEPLOYMENT

Frontend URL:
http://expense-tracker-ui-zeta.vercel.app/

Connected Backend API:
https://expense-tracker-api-uni6.onrender.com/

### Backend Cold Start Behavior
The API is deployed on a free hosting platform.
If the server has been idle, the first request may take ~30–50 seconds to respond due to cold start.
After initialization, responses will be significantly faster.

## TRADE-OFFS AND LIMITATIONS

    UI Enhancements: Advanced UI improvements such as analytics dashboards, charts, and animations were intentionally skipped to focus on core expense management functionality.
    Authentication UI: No login/signup screens were implemented since authentication was not included in the backend for this version.
    State Management: Kept simple using React Hooks (useState/useEffect) instead of introducing complex state management libraries like Redux, to reduce scope and complexity.
    Error/Loading UX: Basic loading and error handling is implemented, but not enhanced with advanced UX patterns like skeleton loaders or toast notifications.
