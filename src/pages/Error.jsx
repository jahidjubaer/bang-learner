import { Link, useNavigate, useRouteError } from "react-router";
import { FaHome, FaArrowLeft, FaExclamationTriangle } from "react-icons/fa";

const Error = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-primary/10 to-green/10 px-4">
      <div className="text-center max-w-2xl mx-auto" data-aos="fade-up">
        <div className="mb-6 pt-10 animate-bounce">
          <FaExclamationTriangle className="text-8xl md:text-9xl text-error mx-auto opacity-80" />
        </div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-primary mb-4 ">
          404
        </h1>

        {/* error Message */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-600 text-base md:text-lg max-w-md mx-auto">
          {error?.statusText ||
            error?.message ||
            "The page you're looking for doesn't exist or has been moved."}
        </p>

        <div className="mb-8"></div>

        {/* action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-outline btn-primary gap-2 w-full sm:w-auto"
          >
            <FaArrowLeft />
            Go Back
          </button>

          <Link to="/" className="btn btn-primary gap-2 w-full sm:w-auto">
            <FaHome />
            Back to Home
          </Link>
        </div>

        {/* Additional Help */}
        <div className="mt-12 pt-8 border-t border-gray-300">
          <p className="text-gray-600 text-sm mb-4">
            Need help? Try these popular pages:
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/" className="link link-primary text-sm">
              Home
            </Link>
            <span className="text-gray-400">•</span>
            <Link to="/login" className="link link-primary text-sm">
              Login
            </Link>
            <span className="text-gray-400">•</span>
            <Link to="/signup" className="link link-primary text-sm">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Error;
