import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./Auth.css";

const Signin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", formData);
      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
      window.location.reload(); 
    } catch (error) {

      alert(error.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <main>
      <section className="auth-section">
        <div className="auth-card">
          <h2>Welcome <em>Back</em></h2>
          <form onSubmit={handleSubmit}>
            <div className="auth-input-group">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                onChange={handleChange}
              />
            </div>
            <div className="auth-input-group">
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                onChange={handleChange}
              />
            </div>
            <button className="auth-btn">Sign In</button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Signin;
