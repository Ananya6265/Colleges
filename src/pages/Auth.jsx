import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { registerAPI, loginAPI } from "../services/allAPI";

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const insideRegister = location.pathname === "/register";

  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setUserData({
      username: "",
      email: "",
      password: "",
      role: "user",
    });
  }, [insideRegister]);

  const handleRegister = async () => {
    const { username, email, password } = userData;

    if (!username || !email || !password) {
      return toast.warning("Please fill all fields");
    }

    setLoading(true);
    try {
      const response = await registerAPI({
        username,
        email,
        password,
        role: "user", e
      });

      if (response?.status === 201) {
        toast.success("Registration Successful!");
        navigate("/login");
        return;
      }

      toast.error(response?.data?.message || "Registration failed");
    } catch (err) {
      toast.error(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

 const handleLogin = async (e) => {
  e.preventDefault();
  const { email, password } = userData;

  if (!email || !password) {
    return toast.warning("Please fill all fields");
  }

  setLoading(true);
  try {
    const response = await loginAPI({ email, password });

    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      toast.success("Login successful");
      navigate("/dashboard");
    } else {
      toast.error("Login failed");
    }
  } catch (err) {
    toast.error(err.response?.data?.message || "Login error");
  } finally {
    setLoading(false);
  }
};


  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
       
        padding: "25px",
        fontFamily: "Poppins",
      }}
    >
      <div
        style={{
          width: "95%",
          maxWidth: "26rem",
          padding: "3rem 2.5rem",
          borderRadius: "35px",
          background: "rgba(255, 255, 255, 0.75)",
          backdropFilter: "blur(12px)",
          border: "2px solid rgba(255, 255, 255, 0.5)",
          boxShadow: "0 20px 45px rgba(0,0,0,0.15)",
        }}
      >
        <h2
          className="text-center fw-bold mb-4"
          style={{ color: "rgb(224, 88, 43)", fontSize: "32px" }}
        >
          {insideRegister ? "CREATE ACCOUNT" : "WELCOME"}
        </h2>

        <form>
          {insideRegister && (
            <input
              type="text"
              placeholder="Username"
              className="form-control mb-3"
              value={userData.username}
              onChange={(e) =>
                setUserData({ ...userData, username: e.target.value })
              }
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            className="form-control mb-3"
            value={userData.email}
            onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            value={userData.password}
            onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
          />

          <button
            type="button"
            onClick={insideRegister ? handleRegister : handleLogin}
            className="btn w-100"
            style={{
              background: "linear-gradient(135deg, rgb(224, 88, 43), #ff7b4a)",
              color: "white",
              borderRadius: "14px",
              padding: "12px",
              fontSize: "18px",
            }}
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : insideRegister
              ? "Sign Up"
              : "Login"}
          </button>

          <p className="text-center mt-4">
            {insideRegister ? (
              <>
                Already have an account?
                <Link to="/login" style={{ color: "rgb(224, 88, 43)" }}>
                  {" "}
                  Login
                </Link>
              </>
            ) : (
              <>
                Don’t have an account?
                <Link to="/register" style={{ color: "rgb(224, 88, 43)" }}>
                  {" "}
                  Register
                </Link>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
