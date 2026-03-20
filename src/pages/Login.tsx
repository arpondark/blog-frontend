import { useState } from "react";
import { API, setAuthToken } from "../api/api";
import { useNavigate } from "react-router-dom";
import type { AuthRequest } from "../types";

const Login = () => {
  const [data, setData] = useState<AuthRequest>({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" | null }>({
    text: "",
    type: null,
  });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const login = async () => {
    setLoading(true);
    setMessage({ text: "", type: null });
    try {
      const res = await API.post("/auth/login", data);
      
      // Handle response that might be an object { token: "..." } or a raw string
      const token = typeof res.data === "string" ? res.data : res.data.token;
      
      if (!token) {
        throw new Error("No token received from server");
      }

      localStorage.setItem("token", token);
      setAuthToken(token);
      setMessage({ text: "Login successful! Redirecting...", type: "success" });
      setTimeout(() => navigate("/"), 1500);
    } catch (err: any) {
      console.error(err);
      setMessage({
        text: err.response?.data?.message || "Login failed. Please check your credentials.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gray-100 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded shadow-xl w-80 text-black transform transition-all duration-300 hover:scale-105">
        <h2 className="font-bold text-xl mb-4 text-center">Login</h2>

        {message.type && (
          <div
            className={`p-2 mb-4 text-sm rounded animate-bounce ${
              message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        <input
          placeholder="Email"
          className="w-full mb-2 p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          disabled={loading}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          disabled={loading}
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button
          onClick={login}
          disabled={loading}
          className={`w-full text-white p-2 rounded transition-all active:scale-95 ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-md"
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Logging in...</span>
            </div>
          ) : (
            "Login"
          )}
        </button>

        <p className="mt-4 text-sm text-center">
          Don't have an account?{" "}
          <button onClick={() => navigate("/register")} className="text-blue-600 hover:underline">
            Register
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;