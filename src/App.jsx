import { Routes, Route, Link } from "react-router-dom";
import UserList from "./pages/UserList";
import UserDetails from "./pages/UserDetails";
import "./App.css";

function App() {
  return (
    <div className="app-root">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand">
            <span className="logo-icon">UD</span>
            <span className="brand-text">User Dashboard</span>
          </Link>
          <nav className="nav-actions">
            <a className="ghost-btn" href="https://jsonplaceholder.typicode.com" target="_blank" rel="noreferrer">API</a>
          </nav>
        </div>
        <div className="header-wave" aria-hidden="true"></div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/users/:id" element={<UserDetails />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div>Built with ❤️ • Data: JSONPlaceholder</div>
      </footer>
    </div>
  );
}

export default App;
