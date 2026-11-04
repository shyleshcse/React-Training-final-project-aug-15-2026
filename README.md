# 🍽️ Royal Table – Restaurant Web Application

A responsive restaurant web application built with **React 19**, **React Router** and **Vite**. Users can browse a live menu, search, filter and sort dishes, view dish details, add dishes to an order, and reserve a table.

🔗 **Live Demo:** [reacttrainingfinalproject.netlify.app](https://reacttrainingfinalproject.netlify.app/)
📂 **Source Code:** [GitHub Repository](https://github.com/shyleshcse/React-Training-final-project-aug-15-2026)

---

## 📌 About the Project

Royal Table is the final project of my React training. It brings together the main React concepts I learned: components, routing (nested and dynamic routes), Hooks, Context API with `useReducer`, custom Hooks, API integration and form validation.

---

## ✨ Features

### 🏠 Pages
- **Home** – hero section, call-to-action buttons and a "Why Choose Us" section
- **Menu** – browse dishes by category (Seafood, Chicken, Dessert, Vegetarian)
- **Dish Details** – full details of a selected dish with an Add to Order button
- **Reservations** – table booking form
- **Orders** – order summary page
- **About** and **Contact** pages
- **404 Page** for unknown routes

### 🍕 Menu
- Live dish data fetched from [TheMealDB API](https://www.themealdb.com/api.php)
- **Search** dishes by name
- **Filter** by price range (below ₹200, ₹200–300, ₹301–400, above ₹400)
- **Sort** by price (low to high / high to low)
- Search, filter and sort values are stored in the URL (query parameters), so a filtered page can be shared or refreshed
- Loading spinner and error messages while fetching data

### 🛒 Order System
- Add dishes to the order from the menu or the details page
- Increase, decrease or remove items
- Live item count shown in the navbar
- Order total calculated in ₹
- Clear the order or place it with a success confirmation screen

### 📅 Table Reservation
- Fields: name, email, phone, date, time, number of guests, special request
- Form validation:
  - Name: required, minimum 3 characters
  - Email: required, valid format
  - Phone: required, exactly 10 digits
  - Date, time and guests: required
- Error messages shown under each field, and focus moves to the first field on error
- Confirmation screen after a successful reservation

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Library | React 19 |
| Routing | React Router DOM 7 |
| Language | JavaScript (ES6+) |
| Styling | HTML5, CSS3 (custom CSS) |
| Build Tool | Vite |
| Optimization | React Compiler (Babel plugin) |
| Linting | ESLint |
| API | TheMealDB (free public API) |
| Deployment | Netlify |

---

## 🧠 React Concepts Used

- Functional components and reusable components
- Hooks: `useState`, `useEffect`, `useRef`, `useId`, `useContext`, `useReducer`
- **Context API + useReducer** for global order state
- **Custom Hook** (`useMenu`) for API data fetching
- **Nested routes** (`/menu` with index and category child routes)
- **Dynamic routes** (`/menu/item/:itemId`, `/menu/category/:categoryName`)
- `useParams`, `useSearchParams`, `useNavigate`, `NavLink`
- Controlled form inputs with custom validation
- Conditional rendering (loading, error, empty and success states)

---

## 🗺️ Routes

| Route | Page |
|-------|------|
| `/` | Home |
| `/menu` | All dishes (search, filter, sort) |
| `/menu/category/:categoryName` | Dishes by category |
| `/menu/item/:itemId` | Dish details |
| `/reservations` | Table reservation form |
| `/orders` | Order summary |
| `/about` | About us |
| `/contact` | Contact details |
| `*` | 404 Not Found |

---

## 📁 Project Structure

```
React-Training-final-project-aug-15-2026/
├── public/
├── src/
│   ├── assets/          # Images
│   ├── components/      # Navbar, Footer, MenuCard, CategoryCard, OrderItem
│   ├── context/         # OrderContext (Context API + useReducer)
│   ├── hooks/           # useMenu (custom data-fetching hook)
│   ├── pages/           # Home, Menu, MenuAll, MenuCategory, MenuItemDetails,
│   │                    # Reservations, Orders, About, Contact, NotFound
│   ├── utils/           # menuPrice helper
│   ├── App.jsx          # Routes
│   ├── App.css          # Styles
│   └── main.jsx         # Entry point
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v20 or later recommended)
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/shyleshcse/React-Training-final-project-aug-15-2026.git

# 2. Go into the project folder
cd React-Training-final-project-aug-15-2026

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |

---

## 🌐 Deployment

Deployed on **Netlify**.
- **Build command:** `npm run build`
- **Publish directory:** `dist`

---

## 📝 Notes

- Dish data comes from TheMealDB. The API has no prices, so prices are generated by a helper function for demo purposes.
- Orders and reservations are handled on the front end only (no backend or database yet).

---

## 🔮 Future Improvements

- Backend with Node.js / Spring Boot and a database for real orders and reservations
- User login and authentication
- Save the order in local storage
- Payment integration
- Admin dashboard to manage the menu and reservations

---

## 👨‍💻 Author

**Shyleshkanna B**
GitHub: [@shyleshcse](https://github.com/shyleshcse)

---

⭐ If you like this project, give it a star!
