import { useState } from "react";
import { API } from "../api/api";
import { useNavigate } from "react-router-dom";
import type { AuthRequest } from "../types/index";

const Register = () => {
  const [data, setData] = useState<AuthRequest>({
    email: "",
    password: "",
    username: "",
  });
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" | null }>({
    text: "",
    type: null,
  });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const register = async () => {
    setLoading(true);
    setMessage({ text: "", type: null });
    try {
      await API.post("/auth/register", data);
      setMessage({ text: "Registration successful! Redirecting to login...", type: "success" });
      setTimeout(() => navigate("/login"), 2000);
    } catch (err: any) {
      console.error(err);
      setMessage({
        text: err.response?.data?.message || "Registration failed. Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gray-100 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded shadow-xl w-80 text-black transform transition-all duration-300 hover:scale-105">
        <h2 className="font-bold text-xl mb-4 text-center">Register</h2>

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
          placeholder="Username"
          className="w-full mb-2 p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
          disabled={loading}
          onChange={(e) => setData({ ...data, username: e.target.value })}
        />

        <input
          placeholder="Email"
          className="w-full mb-2 p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
          disabled={loading}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        <input
          type="password"
          className="w-full mb-4 p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
          placeholder="Password"
          disabled={loading}
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button
          onClick={register}
          disabled={loading}
          className={`w-full text-white p-2 rounded transition-all active:scale-95 ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700 shadow-md"
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Registering...</span>
            </div>
          ) : (
            "Register"
          )}
        </button>

        <p className="mt-4 text-sm text-center">
          Already have an account?{" "}
          <button onClick={() => navigate("/login")} className="text-blue-600 hover:underline">
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;