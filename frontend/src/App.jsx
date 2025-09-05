import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import NewUser from "./pages/NewUser";
import UserDetails from "./pages/UserDetails";
import Weather from "./pages/Weather";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/new">Novo Usuário</Link> | <Link to="/weather">Clima</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<NewUser />} />
        <Route path="/user/:id" element={<UserDetails />} />
        <Route path="/weather" element={<Weather />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
