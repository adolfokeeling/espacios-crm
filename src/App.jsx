import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Users from "./pages/Users";
import Posts from "./pages/Posts";
import UserDetail from "./pages/UserDetail";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/usuarios" element={<Users />} />

        <Route path="/publicaciones" element={<Posts />} />

        <Route path="/usuarios/:id" element={<UserDetail />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;