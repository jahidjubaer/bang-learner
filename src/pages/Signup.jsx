import { useState } from "react";
import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";
import { validatePassword } from "../utils/validation";
import { FaGoogle, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router";

const Signup = () => {
  const { createUser, updateUserProfile, signInWithGoogle } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    // password validation
    const validation = validatePassword(password);
    if (!validation.isValid) {
      setPasswordError(validation.errors);
      toast.error("Please fix password errors");
      return;
    }

    setPasswordError([]);

    try {
      // create user
      const result = await createUser(email, password);
      console.log("User created:", result.user);

      // update profile
      await updateUserProfile(name, photoURL);
      console.log("Profile updated");

      // Force reload
      await result.user.reload();

      toast.success("Account created successfully!");
      navigate("/");
    } catch (error) {
      console.error("Signup error:", error);
      if (error.code === "auth/email-already-in-use") {
        toast.error("Email already in use");
      } else if (error.code === "auth/weak-password") {
        toast.error("Password is too weak");
      } else if (error.code === "auth/invalid-email") {
        toast.error("Invalid email address");
      } else {
        toast.error("Signup failed: " + error.message);
      }
    }
  };

  const handleGoogleSignup = async () => {
    try {
      await signInWithGoogle();
      toast.success("Account created successfully!");
      navigate("/");
    } catch (error) {
      console.error("Google signup error:", error);
      toast.error("Google signup failed!");
    }
  };

  return (
    <div className="flex items-center justify-center py-12 px-4">
      <div
        className="card w-full max-w-md bg-base-100 shadow-2xl"
        data-aos="fade-up"
      >
        <div className="card-body">
          <h2 className="text-4xl font-bold text-center text-primary mb-6">
            Sign Up
          </h2>

          <form onSubmit={handleSignup}>
            {/* Name */}
            <div>
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="input w-full input-bordered"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Email */}
            <div className="mt-4">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="input w-full input-bordered"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Photo */}
            <div className="mt-4">
              <label className="label">
                <span className="label-text">Photo URL</span>
              </label>
              <input
                type="url"
                placeholder="Enter photo URL"
                className="input w-full input-bordered"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="form-control mt-4">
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

              {/* password errors */}
              {passwordError.length > 0 && (
                <div className="mt-2">
                  {passwordError.map((error, index) => (
                    <p key={index} className="text-red-500 text-sm">
                      • {error}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* register Button */}
            <div className="mt-6">
              <button type="submit" className="btn w-full btn-primary">
                Register
              </button>
            </div>
          </form>

          {/* divider */}
          <div className="divider">OR</div>

          {/* google Signup */}
          <button
            onClick={handleGoogleSignup}
            className="btn btn-outline w-full gap-2"
          >
            <FaGoogle className="text-lg" />
            Sign up with Google
          </button>

          {/* Login Link */}
          <p className="text-center mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
