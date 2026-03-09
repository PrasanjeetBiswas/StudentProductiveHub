import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SignUp.css";
import bg from "../assets/bg4.jpeg";

import { signInWithEmailAndPassword,  
  signInWithPopup,
  FacebookAuthProvider,
  signInWithPhoneNumber,
  TwitterAuthProvider  } from "firebase/auth";
import { auth, googleProvider,setupRecaptcha  } from "../firebaseConfig";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
    const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
    const [showOtpBox, setShowOtpBox] = useState(false);
  const [showPhonePopup, setShowPhonePopup] = useState(false);
  const twitterProvider = new TwitterAuthProvider();





  const validateForm = () => {
    let newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      localStorage.setItem("token", userCredential.user.uid);
      navigate("/student-dashboard");
    } catch (error) {
      if (error.code === "auth/user-not-found") {
        setErrors({ email: "User not found" });
      } else if (error.code === "auth/wrong-password") {
        setErrors({ password: "Incorrect password" });
      } else {
        alert(error.message);
      }
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      localStorage.setItem("token", result.user.uid);
      navigate("/student-dashboard");
    } catch (error) {
      console.error(error.message);
    }
  };
  
  const handleFacebookLogin = async () => {
    try {
      const provider = new FacebookAuthProvider();
      provider.addScope("email");

      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      localStorage.setItem("token", user.uid);

      alert("Facebook login successful!");
      navigate("/student-dashboard");
    } catch (error) {
      console.error("Facebook Login Error:", error);

      if (error.code === "auth/popup-closed-by-user") {
        alert("Popup closed before login.");
      } else if (
        error.code === "auth/account-exists-with-different-credential"
      ) {
        alert("Account exists with a different provider.");
      } else {
        alert(error.message || "Facebook login failed.");
      }
    }
  };

  const handleTwitterLogin = async () => {
  try {
    const result = await signInWithPopup(auth, twitterProvider);
    const user = result.user;

    localStorage.setItem("token", user.uid);

    alert("Twitter login successful!");
    navigate("/student-dashboard");
  } catch (error) {
    console.error("Twitter Login Error:", error);

    if (error.code === "auth/popup-closed-by-user") {
      alert("Popup closed before login.");
    } else if (
      error.code === "auth/account-exists-with-different-credential"
    ) {
      alert("Account already linked with another login method.");
    } else {
      alert(error.message || "Twitter login failed.");
    }
  }
};

 const handleMobilesignup = async () => {
    if (!phone || phone.length < 10) {
      alert("Enter a valid phone number");
      return;
    }

    try {
      setupRecaptcha();
      const appVerifier = window.recaptchaVerifier;

      const formattedPhone = "+91" + phone;

      const confirmationResult = await signInWithPhoneNumber(
        auth,
        formattedPhone,
        appVerifier,
      );
      window.confirmationResult = confirmationResult;

      alert("OTP sent successfully!");
      setShowOtpBox(true);
    } catch (error) {
      console.error("Phone Auth Error:", error);
      alert(error.message);
    }
  };

  const verifyOtp = async () => {
    try {
      const result = await window.confirmationResult.confirm(otp);
      const user = result.user;

      localStorage.setItem("token", user.uid);
      alert("Phone login successful!");
      navigate("/student-dashboard");
    } catch (error) {
      console.error("OTP Error:", error);
      alert("Invalid OTP, try again.");
    }
  };

  return (
    <>
      <div className="sign-up-page">
        <div className="bg">
          <img src={bg} alt="background" />
        </div>

        <div className="signup-form">
          <h1>Log-in-Page</h1>

          <form onSubmit={handleSubmit}>
            <div className="inputs">
              <input
                type="email"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <p className="error">{errors.email}</p>}
            </div>

            <div className="inputs">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
              />
              <div
                className="showHidePassword"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <i className="fa-solid fa-eye-slash"></i>
                ) : (
                  <i className="fa-solid fa-eye"></i>
                )}
              </div>
              {errors.password && <p className="error">{errors.password}</p>}
            </div>
            <div className="forgetPassword">
              <Link to="/forgot-password">Forget password?</Link>
            </div>
            <div className="login-btn">
              <button type="submit">Login</button>
            </div>
          </form>

          <div className="continue">
            <span></span>
            <p>or continue with</p>
            <span></span>
          </div>

                    <div className="signUpIcons">
            <i className="fa-brands fa-google" onClick={handleGoogleLogin}></i>

            <i className="fa-solid fa-phone" onClick={() => setShowPhonePopup(true)}></i>


            <i
              className="fa-brands fa-facebook-f"
              onClick={handleFacebookLogin}
            ></i>

            <i class="fa-brands fa-x-twitter" onClick={handleTwitterLogin}></i>
          </div>

          {/* PHONE AUTH POPUP */}
{showPhonePopup && (
  <div className="popup-overlay">
    <div className="popup-box">

      <button className="popup-close" onClick={() => setShowPhonePopup(false)}>
        ✖
      </button>

      <h2>Phone Login</h2>

      {!showOtpBox ? (
        <>
          <input
            type="text"
            className="popup-input"
            placeholder="Phone Number (10 digits)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <div id="recaptcha-container"></div>

          <button className="popup-btn" onClick={handleMobilesignup}>
            Send OTP
          </button>
        </>
      ) : (
        <>
          <input
            type="text"
            className="popup-input"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <button className="popup-btn" onClick={verifyOtp}>
            Verify OTP
          </button>
        </>
      )}

    </div>
  </div>
)}

          <div className="signUp-footer">
            <p>
              Don’t have an account? <Link to="/signup">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
