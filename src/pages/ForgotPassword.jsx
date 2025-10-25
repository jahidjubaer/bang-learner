import { useState } from "react";
import { useLocation, Link } from "react-router";
import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const location = useLocation();
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState(location.state?.email || "");

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    resetPassword(email)
      .then(() => {
        toast.success("Password reset email sent! Check your inbox.");
        // redirect to Gmail
        window.open("https://mail.google.com", "_blank");
      })
      .catch((error) => {
        if (error.code === "auth/user-not-found") {
          toast.error("No user found with this email");
        } else {
          toast.error("Failed to send reset email");
        }
      });
  };

  return (
    <div className="flex items-center justify-center  py-12 px-4">
      <div
        className="card w-full max-w-md bg-base-100 shadow-2xl"
        data-aos="fade-up"
      >
        <div className="card-body">
          <h2 className="text-4xl text-primary font-bold text-center mb-2">
            Forgot Password
          </h2>
          <p className="text-center  text-gray-600 mb-6">
            Enter your email to receive a password reset link
          </p>

          <form onSubmit={handleResetPassword}>
            {/* email */}
            <div>
              <label className="label">
                <span className="label-text">Email</span>
              </label>{" "}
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

            {/* reset button */}
            <div className="mt-6">
              <button type="submit" className="btn w-full btn-primary">
                Reset Password
              </button>
            </div>
          </form>

          {/* back to login */}
          <p className="text-center mt-4">
            Remember your password?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold hover:underline"
            >
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
