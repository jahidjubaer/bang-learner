import { useState } from "react";

import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";
import { FaGoogle, FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";

const Login = () => {
  const { signInUser, signInWithGoogle } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    e.target.reset();

    signInUser(email, password)
      .then(() => {
        toast.success("Login successful!");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        if (error.code === "auth/user-not-found") {
          toast.error("No user found with this email");
        } else if (error.code === "auth/wrong-password") {
          toast.error("Incorrect password");
        } else if (error.code === "auth/invalid-credential") {
          toast.error("Invalid email or password");
        } else {
          toast.error("Login failed. Please try again.");
        }
      });
  };

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then(() => {
        toast.success("Login successful!");
        navigate(from, { replace: true });
      })
      .catch(() => {
        toast.error("Google login failed!");
      });
  };

  return (
    <div className=" flex items-center justify-center  py-12 px-4">
      <div
        className="card w-full max-w-md bg-base-100 shadow-2xl"
        data-aos="fade-up"
      >
        <div className="card-body">
          <h2 className="text-4xl font-bold text-center text-primary mb-6">
            Login
          </h2>

          <form onSubmit={handleLogin}>
            {/* Email */}
            <div className="">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <br />
              <input
                type="email"
                placeholder="Enter your email"
                className="input w-full input-bordered"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className=" mt-4">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="input input-bordered w-full pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* forget pass */}
            <div className="text-right mt-2">
              <Link
                to="/forgot-password"
                state={{ email }}
                className="text-sm text-primary hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <div className="mt-6">
              <button
                type="submit"
                className="btn  w-full  text-lg btn-primary"
              >
                Login
              </button>
            </div>
          </form>

          {/* divider */}
          <div className="divider">OR</div>

          {/* google login*/}
          <button
            onClick={handleGoogleLogin}
            className="btn btn-outline w-full gap-2"
          >
            <FaGoogle className="text-lg" />
            Login with Google
          </button>

          {/* signup */}
          <p className="text-center mt-4">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-primary font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
