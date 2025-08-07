import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";

const generateOTP = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

const Register = () => {
  const form = useRef();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setMessage("Please enter a valid email.");
      setMessageType("error");
      return;
    }

    if (!agreed) {
      setMessage("You must agree to the terms and privacy policy.");
      setMessageType("error");
      return;
    }

    const users = JSON.parse(localStorage.getItem("dryfruitsuser")) || [];
    const duplicate = users.find((user) => user.email === email);

    if (duplicate) {
      setMessage("User with this email already exists.");
      setMessageType("error");
      setTimeout(() => {
        navigate("/login");
      }, 1000);
      return;
    }

    const otp = generateOTP();
    setGeneratedOtp(otp);

    setTimeout(() => {
      emailjs
        .sendForm("service_a6grxsl", "template_gi7vneo", form.current, {
          publicKey: "isAR5Sy8Y4PABFBmC",
        })
        .then(() => {
          setOtpSent(true);
          setMessage(`OTP sent to ${email}`);
          setMessageType("success");
        })
        .catch(() => {
          setMessage("Failed to send OTP. Try again.");
          setMessageType("error");
        });
    }, 200);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();

    if (enteredOtp === generatedOtp) {
      const users = JSON.parse(localStorage.getItem("dryfruitsuser")) || [];
      const newUser = {
        username: `${firstName} ${lastName}`,
        email,
        password,
        isAdmin: false,
      };

      localStorage.setItem(
        "dryfruitsuser",
        JSON.stringify([...users, newUser])
      );
      setMessage("OTP verified! Registration successful.");
      setMessageType("success");

      setTimeout(() => navigate("/login"), 1000);
    } else {
      setMessage("Incorrect OTP.");
      setMessageType("error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex max-w-6xl w-full bg-white rounded-xl border border-green-600 overflow-hidden">
        {/* Left Image */}
        <div className="w-1/2 hidden md:block">
          <img
            src="/src/assets/images/images/register.jpg"
            alt="Fruits"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-green-700">Register</h2>
            <p className="text-sm text-gray-600">
              Fill your information below or register with your social account.
            </p>
          </div>

          {message && (
            <div
              className={`mb-4 p-2 rounded text-sm ${
                messageType === "error"
                  ? "bg-red-100 text-red-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {message}
            </div>
          )}

          <form ref={form} onSubmit={handleSendOtp} className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                name="first_name"
                placeholder="Enter first name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                readOnly={otpSent}
                className="w-1/2 border border-green-400 rounded-md px-3 py-2"
              />
              <input
                type="text"
                name="last_name"
                placeholder="Enter last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                readOnly={otpSent}
                className="w-1/2 border border-green-400 rounded-md px-3 py-2"
              />
            </div>

            <input
              type="email"
              name="user_email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              readOnly={otpSent}
              className="w-full border border-green-400 rounded-md px-3 py-2"
            />

            <input
              type="password"
              name="user_password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              readOnly={otpSent}
              className="w-full border border-green-400 rounded-md px-3 py-2"
            />

            <textarea
              name="otp"
              value={`Your OTP is: ${generatedOtp}`}
              readOnly
              hidden
            />

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={agreed}
                onChange={() => setAgreed(!agreed)}
              />
              <label className="text-sm">
                Agree with{" "}
                <a href="#" className="underline text-green-600">
                  Terms & Condition
                </a>{" "}
                and{" "}
                <a href="#" className="underline text-green-600">
                  Privacy Policy
                </a>
              </label>
            </div>

            {!otpSent && (
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700"
              >
                Register
              </button>
            )}
          </form>

          {otpSent && (
            <form onSubmit={handleVerifyOtp} className="space-y-4 mt-4">
              <input
                type="text"
                placeholder="Enter OTP"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                required
                className="w-full border border-green-400 rounded-md px-3 py-2"
              />
              <button
                type="submit"
                className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
              >
                Verify OTP & Register
              </button>
            </form>
          )}

          <div className="mt-4 flex items-center justify-center">
            <div className="w-full border-t border-gray-300" />
            <span className="px-0 w-full text-center text-gray-400 text-sm">
              or Sign in with
            </span>
            <div className="w-full border-t border-gray-300" />
          </div>

          <button className="mt-4 w-full border border-green-400 py-2 rounded flex justify-center items-center gap-2 hover:bg-green-50">
            <img
              src="https://img.icons8.com/color/16/google-logo.png"
              alt="Google"
            />
            <span className="font-semibold">Sign in with Google</span>
          </button>

          <p className="text-sm mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-green-600 underline">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
