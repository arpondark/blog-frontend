import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/NavBar";
import Blogs from "./pages/Blogs";
import Register from "./pages/Register";
import Login from "./pages/Login";
import CreateBlog from "./pages/CreateBlog";
import { setAuthToken } from "./api/api";
import { useEffect, useState } from "react";

const token = localStorage.getItem("token");
if (token) setAuthToken(token);

const LoadingBar = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    setProgress(30);
    const timer = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 400);
    }, 100);

    return () => clearTimeout(timer);
  }, [location]);

  if (!visible) return null;

  return (
    <div
      className="fixed top-0 left-0 h-1 bg-blue-500 transition-all duration-500 ease-out z-50"
      style={{ width: `${progress}%` }}
    />
  );
};

function App() {
  return (
    <BrowserRouter>
      <LoadingBar />
      <Navbar />
      <Routes>
        <Route path="/" element={<Blogs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create" element={<CreateBlog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
