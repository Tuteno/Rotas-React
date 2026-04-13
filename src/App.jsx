import {BrowserRouter, Routes, Route, NavLink} from 'react-router-dom';
import Home from './pages/home/Home';
import Sobre from './pages/sobre/Sobre';

function App() {
  return(
    <BrowserRouter>
    <div className="layout">
      <nav className="navbar">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '' )}> Home </NavLink>
        <NavLink to="/sobre" className={({ isActive }) => (isActive ? 'active' : '' )}> Sobre </NavLink>
      </nav>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/sobre" element={<Sobre/>} />
        </Routes>
      </main>

    <footer className="footer">
      <p>&copy; 2026 - guia react router</p>
    </footer>
    </div>
    </BrowserRouter>
  );
}

export default App;