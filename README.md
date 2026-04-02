# FinanceOS — Finance Dashboard

A clean, interactive finance dashboard built with React. Dark-mode first, fully responsive, with role-based UI and rich data visualizations.

## Features

### Dashboard Overview
- **Summary cards** — Total Balance, Income, Expenses, Transaction count
- **Monthly comparison bar chart** — Income vs Expenses per month
- **Spending breakdown** — Category-wise horizontal progress bars
- **Balance trend line chart** — SVG-drawn trend across months

### Transactions Section
- Full transaction table with date, description, category, amount, type
- **Search** by description
- **Filter** by type (income/expense) and category
- **Sort** by any column (asc/desc toggle)
- **Admin**: Add, edit, and delete transactions via modal forms

### Role-Based UI
- Toggle between **Admin** and **Viewer** using the header dropdown
- `Viewer`: read-only, no add/edit/delete controls
- `Admin`: full CRUD access to transactions
- Viewer mode shown via a persistent bottom banner

### Insights Section
- Highest spending category
- Best savings month
- Overall savings rate with benchmark
- Most active month by transaction count
- Food & dining analysis
- Income vs expense narrative
- Monthly net summary table with savings %

### UX Touches
- **Dark/Light mode toggle** (dark by default)
- Fully responsive layout with CSS grid auto-fit
- Empty state handling in transaction table
- Color-coded amounts (green = income, red = expense)
- Category color badges
- Smooth bar chart transitions

## Setup

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## Tech Stack
- **React 18** with hooks (useState, useMemo, useEffect)
- **Inline styles** with a centralized `getStyles()` function for theming
- **SVG** for the balance trend line chart
- **Mock data** — 30 pre-seeded transactions across Jan–Mar 2024 (Indian Rupees)
- No external charting or state management libraries — keeps it lean and dependency-free

## Project Structure

```
src/
  App.jsx       — Full app: state, components, styles
  index.js      — React root entry
public/
  index.html
package.json
README.md
```

## Assumptions
- Indian Rupee (₹) used as currency
- 3-month data window (Jan–Mar 2024) for demo purposes
- Role switching is client-side only (no auth backend)
- All state is in-memory (resets on refresh) — add localStorage persistence optionally

## Optional Enhancements (not implemented, easy to add)
- `localStorage` persistence for transactions
- CSV export via `Blob` + `URL.createObjectURL`
- Date range filter
- Recharts or Chart.js for richer visualizations
