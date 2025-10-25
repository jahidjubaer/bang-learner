import React from "react";
import { FaBookReader } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import { NavLink, Link } from "react-router";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logOut } = useAuth();

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logged out successfully!");
      })
      .catch(() => {
        toast.error("Logout failed!");
      });
  };

  const navLink = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-primary font-bold" : "font-medium"
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/skills"
          className={({ isActive }) =>
            isActive ? "text-primary font-bold" : "font-medium"
          }
        >
          Skills Course
        </NavLink>
      </li>
      {user && (
        <li>
          <NavLink
            to="/my-profile"
            className={({ isActive }) =>
              isActive ? "text-primary font-bold" : "font-medium"
            }
          >
            My Profile
          </NavLink>
        </li>
      )}
    </>
  );

  return (
    <div className=" bg-base-100 shadow-sm">
      <div className="navbar lg:w-10/12  mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn p-0 text-primary  btn-ghost lg:hidden"
            >
              <MdMenu size={24}></MdMenu>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {/* dynamic list */}
              {navLink}
            </ul>
          </div>
          <Link
            to="/"
            className="btn pl-1  btn-ghost hover:btn-primary hover:text-white duration-1000 font-bold lg:text-2xl text-xl text-primary "
          >
            <FaBookReader size={26}></FaBookReader> Bang Learner
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal text-lg text-gray-500 font-medium px-1">
            {/* dynamic list */}
            {navLink}
          </ul>
        </div>
        <div className="navbar-end flex gap-2 lg:gap-6">
          {user ? (
            <>
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="lg:w-10  rounded-full">
                    <img
                      alt={user.displayName || "User"}
                      src={
                        user.photoURL ||
                        "https://cdn-icons-png.flaticon.com/512/3675/3675805.png"
                      }
                    />
                  </div>
                </div>
                <div
                  tabIndex={0}
                  className="dropdown-content bg-base-100 rounded-box mt-3 p-4 shadow-lg min-w-48"
                >
                  <p className="font-semibold text-center">
                    {user.displayName || "User"}
                  </p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="btn btn-primary lg:px-10 lg:py-4 btn-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="btn  btn-primary lg:px-10 ">Login</button>
              </Link>
              <Link to="/signup">
                <button className="btn btn-secondary lg:px-10  ">
                  Sign Up
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
