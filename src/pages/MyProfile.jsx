import { Link } from "react-router";
import useAuth from "../hooks/useAuth";
import { FaUser, FaEnvelope, FaEdit } from "react-icons/fa";

const MyProfile = () => {
  const { user } = useAuth();

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="card bg-base-100 shadow-2xl" data-aos="zoom-in">
          <div className="card-body">
            {/* profile Header */}
            <div className="flex flex-col items-center text-center mb-8">
              <div className="avatar mb-4">
                <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img
                    src={
                      user?.photoURL ||
                      "https://i.postimg.cc/0yXqJz7v/avatar.png"
                    }
                    alt={user?.displayName}
                  />
                </div>
              </div>
              <h2 className="text-3xl text-primary font-bold mb-2">
                {user?.displayName || "User"}
              </h2>
              <p className="text-gray-600">{user?.email}</p>
            </div>

            <div className="divider"></div>

            {/* profile information */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-base-200 rounded-lg">
                <FaUser className="text-2xl text-primary" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Display Name</p>
                  <p className="font-semibold  text-lg">
                    {user?.displayName || "Not set"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-base-200 rounded-lg">
                <FaEnvelope className="text-2xl text-primary" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Email Address</p>
                  <p className="font-semibold text-lg">{user?.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-base-200 rounded-lg">
                <div className="avatar">
                  <div className="w-12 rounded">
                    <img
                      src={
                        user?.photoURL ||
                        "https://cdn-icons-png.flaticon.com/512/3675/3675805.png"
                      }
                      alt="Profile"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Profile Picture</p>
                  <p className="font-semibold text-sm truncate">
                    {user ? user.displayName : "Default avatar"}
                  </p>
                </div>
              </div>
            </div>

            {/* update profile */}
            <div className="card-actions justify-center mt-8">
              <Link
                to="/update-profile"
                className="btn btn-primary btn-wide gap-2"
              >
                <FaEdit />
                Update Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
