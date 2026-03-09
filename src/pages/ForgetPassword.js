import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebaseConfig";
import bg from "../assets/bg4.jpeg";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // ✅ Form Validation
  const validateForm = () => {
    let newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
      alert("❌ Email is required");
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email";
      alert("❌ Enter a valid email");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Handle Reset Password
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await sendPasswordResetEmail(auth, email);

      alert("✅ Password reset link sent! Check your email.If u can't find it check spam section");
    } catch (error) {
      if (error.code === "auth/user-not-found") {
        setErrors({ email: "No account found with this email" });
        alert("❌ No account found with this email");
      } else {
        setErrors({ email: error.message });
        alert("❌ " + error.message);
      }
    }
  };

  return (
    <>
      <div className="sign-up-page">
        <div className="bg">
          <img src={bg} alt="background" />
        </div>

        <div className="signup-form">
          <h1>Forgot Password</h1>

          <form onSubmit={handleSubmit}>
            <div className="inputs">
              <input
                type="email"
                placeholder="Enter your email"
                onChange={(e) => {
                  const value = e.target.value;
                  setEmail(value);

                  if (!value) {
                    setErrors({ ...errors, email: "Email is required" });
                  } else if (!/\S+@\S+\.\S+/.test(value)) {
                    setErrors({ ...errors, email: "Invalid email" });
                  } else {
                    setErrors({ ...errors, email: "" });
                  }
                }}
              />

              <div className="emailIcon">
                <i className="fa-regular fa-message"></i>
              </div>
            </div>

            <div className="signUp-btn">
              <button type="submit">Get Reset Link</button>
            </div>
          </form>

          <div className="signUp-footer">
            <p>
              <span
                style={{
                  color: "#00f",
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
                onClick={() => navigate("/")}
              >
                Back to Login
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default ForgotPassword;
