# UniMarket Hub

## 📖 Overview
The **UniMarket Hub** project is a full‑stack web application that offers a modern marketplace for events and products. It features a **React** frontend (styled with Chakra UI) and a **Node.js/Express** backend backed by MongoDB.

---

## ✨ Features
- **Product Marketplace** – Create, read, update, and delete product listings via a clean UI.
- **Responsive Design** – Works on desktop, tablet, and mobile devices.
- **Dark/Light Mode** – Powered by Chakra UI’s `useColorModeValue`.
- **API‑Driven Architecture** – Backend exposes RESTful endpoints for product management.
- **Modern UI** – Glass‑morphism cards, subtle micro‑animations, and the *Outfit* font for a premium look.

---

## 🛠️ Tech Stack
| Layer | Technology |
|-------|------------|
| **Frontend** | React (Vite), Chakra UI, React Router, JavaScript, CSS (Vanilla) |
| **Backend** | Node.js, Express, MongoDB (Mongoose), JWT (optional) |
| **Utilities** | ESLint, Prettier |

---

## 📂 Project Structure
```
UniMarket-Hub/
├── backend/                # Express API
│   ├── config/            # DB connection (config/db.js)
│   ├── controllers/       # product.controller.js (CRUD logic)
│   ├── models/            # product.model.js (Mongoose schema)
│   ├── routes/            # product.route.js (API routes)
│   ├── .env               # Environment variables (MONGO_URI, PORT)
│   └── server.js          # Entry point
│
├── frontend/               # React application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Navbar.jsx, ProductCard.jsx
│   │   ├── pages/         # HomePage.jsx, CreatePage.jsx
│   │   ├── App.jsx        # Root component with routing
│   │   └── main.jsx       # ReactDOM render
│   └── vite.config.js
│
└── README.md              # This file
```

---

## 🚀 Getting Started
### Prerequisites
- **Node.js** (v18 or later)
- **npm** (v9+)
- **MongoDB** instance (local or Atlas)

### Installation
```bash
# Clone the repo
git clone https://github.com/your-username/UniMarket-Hub.git
cd UniMarket-Hub

# Backend setup
cd backend
npm install
# Create a .env file (see below) and then start the server
npm run dev   # or node server.js

# Frontend setup (in a new terminal)
cd ../frontend
npm install
npm run dev   # Vite dev server, usually http://localhost:5173
```

### Environment Variables (`backend/.env`)
```dotenv
MONGO_URI=<your-mongodb-connection-string>
PORT=5000   # optional, defaults to 5000
```

---

## 📡 Backend API Endpoints
| Method | Path | Description |
|--------|------|-------------|
| **GET** | `/api/products/` | Retrieve all products |
| **POST** | `/api/products/` | Create a new product (requires `name`, `price`, `image` fields) |
| **PUT** | `/api/products/:id` | Update an existing product by its MongoDB `_id` |
| **DELETE** | `/api/products/:id` | Delete a product by its `_id` |

All responses are JSON with a `success` flag and either `data` or `message`.

---

## 🎨 Frontend Overview
- **`App.jsx`** – Sets up Chakra UI theming, routing, and renders the `Navbar`.
- **`Navbar.jsx`** – Top navigation bar with links to the marketplace and product creation page.
- **`HomePage.jsx`** – Displays a list of products fetched from the backend.
- **`CreatePage.jsx`** – Form for adding a new product.
- **`ProductCard.jsx`** – Card component that shows product image, name, price, and actions.

---

## 🤝 Contributing
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/awesome-feature`).
3. Commit your changes with clear messages.
4. Open a Pull Request describing the changes.
5. Ensure linting passes (`npm run lint`) and that the app runs locally.

---

## 📄 License
This project is licensed under the **MIT License** – see the `LICENSE` file for details.

---

## 📞 Contact
For questions or suggestions, open an issue or contact the maintainer at **your.email@example.com**.
