import { useEffect, useState } from "react";

import {
  FaStar,
  FaDollarSign,
  FaUser,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";
import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";
import { useParams } from "react-router";

const SkillDetails = () => {
  const { id } = useParams();

  const { user } = useAuth();

  const [skill, setSkill] = useState(null);
  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
  });

  useEffect(() => {
    // Load skill data
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => {
        const foundSkill = data.find((s) => s.skillId === parseInt(id));
        setSkill(foundSkill);
      })
      .catch((error) => console.error("Error loading skill:", error));
  }, [id]);

  useEffect(() => {
    // update form data when have a user
    if (user) {
      setFormData({
        name: user.displayName || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Session booked successfully!");
    setFormData({
      name: "",
      email: "",
    });
  };

  if (!skill) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="w-11/12 lg:w-10/12   mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/*  skill Details */}
        <div data-aos="fade-right  " className="lg:col-span-8">
          <img
            src={skill.image}
            alt={skill.skillName}
            className="w-full h-100 object-cover rounded-lg shadow-xl mb-6"
          />
          <div className="badge badge-primary mb-4">{skill.category}</div>
          <h1 className="text-4xl font-bold mb-4">{skill.skillName}</h1>
          <p className="text-gray-700 text-lg mb-6">{skill.description}</p>

          {/* Provider  */}
          <div className="bg-base-200  rounded-lg p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4">Provider Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <FaUser className="text-primary" />
                <span className="font-medium">{skill.providerName}</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-primary" />
                <span>{skill.providerEmail}</span>
              </div>
            </div>
          </div>

          {/* rating price and other */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-base-200 rounded-lg p-4 text-center">
              <FaStar className="text-yellow-500 text-2xl mx-auto mb-2" />
              <p className="text-2xl font-bold">{skill.rating}</p>
              <p className="text-sm text-gray-600">Rating</p>
            </div>
            <div className="bg-base-200 rounded-lg p-4 text-center">
              <FaDollarSign className="text-green-500 text-2xl mx-auto mb-2" />
              <p className="text-2xl font-bold">${skill.price}</p>
              <p className="text-sm text-gray-600">Per Hour</p>
            </div>
            <div className="bg-base-200 rounded-lg p-4 text-center">
              <FaClock className="text-blue-500 text-2xl mx-auto mb-2" />
              <p className="text-2xl font-bold">{skill.slotsAvailable}</p>
              <p className="text-sm text-gray-600">Slots Left</p>
            </div>
          </div>
        </div>

        {/* booking Form */}
        <div className="lg:col-span-4" data-aos="fade-left">
          <div className="card bg-base-100 shadow-2xl sticky top-4">
            <div className="card-body">
              <h2 className="card-title text-primary text-3xl mb-4">
                Book a Session
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Your Name</span>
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

                <div className="form-control mb-6">
                  <label className="label">
                    <span className="label-text">Your Email</span>
                  </label>
                  <br />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="input w-full input-bordered"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-full">
                  Book Now
                </button>
              </form>

              <div className="divider">Session Details</div>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>Duration:</span>
                  <span className="font-semibold">1 Hour</span>
                </li>
                <li className="flex justify-between">
                  <span>Price:</span>
                  <span className="font-semibold">${skill.price}</span>
                </li>
                <li className="flex justify-between">
                  <span>Available Slots:</span>
                  <span className="font-semibold">{skill.slotsAvailable}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetails;
