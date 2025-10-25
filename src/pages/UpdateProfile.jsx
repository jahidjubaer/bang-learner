import { useState } from "react";
import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

const UpdateProfile = () => {
  const { user, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    photoURL: user?.photoURL || "",
  });

  const handleUpdate = (e) => {
    e.preventDefault();

    updateUserProfile(formData.name, formData.photoURL)
      .then(() => {
        toast.success("Profile updated successfully!");
        navigate("/my-profile");
      })
      .catch(() => {
        toast.error("Failed to update profile!");
      });
  };

  return (
    <div className=" py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="card bg-base-100 shadow-2xl" data-aos="fade-up">
          <div className="card-body">
            <h2 className="text-3xl font-bold text-center mb-6">
              Update Profile
            </h2>

            <form onSubmit={handleUpdate}>
              {/* current profile  */}
              <div className="flex justify-center mb-6">
                <div className="avatar">
                  <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    <img
                      src={
                        formData.photoURL ||
                        "https://i.postimg.cc/0yXqJz7v/avatar.png"
                      }
                      alt="Profile Preview"
                    />
                  </div>
                </div>
              </div>

              {/* Name */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Name</span>
                </label>
                <br />
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="input w-full input-bordered"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>

              {/* Photo url  */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Photo URL</span>
                </label>
                <br />
                <input
                  type="url"
                  placeholder="Enter photo URL"
                  className="input w-full input-bordered"
                  value={formData.photoURL}
                  onChange={(e) =>
                    setFormData({ ...formData, photoURL: e.target.value })
                  }
                  required
                />
              </div>

              {/* Email (Read Only) */}
              <div className="form-control mb-6">
                <label className="label">
                  <span className="label-text">Email (Cannot be changed)</span>
                </label>
                <br />
                <input
                  type="email"
                  className="input w-full input-bordered"
                  value={user?.email}
                  disabled
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <button type="submit" className="btn btn-primary flex-1">
                  Update Profile
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/my-profile")}
                  className="btn btn-outline flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;
