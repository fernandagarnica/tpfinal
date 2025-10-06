import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import styles from './styles.css';
import {BrowserRouter as Router, Route, Routes, BrowserRouter} from 'react-router-dom';
import Navbar from './components/NavbarApp';
import Footer from './components/Footer';
import Home from './pages/Home';
import CrearEditar from './pages/CrearEditar';
import Detalle from './pages/Detalle';
function App() {
  return (
    <Router>
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1 container my-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/crear" element={<CrearEditar />} />
          <Route path="/editar/:id" element={<CrearEditar />} />
          <Route path="/detalle/:id" element={<Detalle />} />
        </Routes>
      </main>
      <Footer />
    </div>
  </Router>
  );
}

export default App;
