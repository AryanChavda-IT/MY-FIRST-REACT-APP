import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./Auth.css";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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
      const res = await api.post("/auth/register", formData);
      alert(res.data.message);
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong during registration");
    }
  };

  return (
    <main>
      <section className="auth-section">
        <div className="auth-card">
          <h2>Create <em>Account</em></h2>
          <p className="auth-subtitle">
            Join Hideaway Resort and enjoy exclusive benefits.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="auth-input-group">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                onChange={handleChange}
              />
            </div>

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

            <button className="auth-btn">Sign Up</button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Signup;
