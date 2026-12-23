import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ArrowLeft,
  Edit,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

const UserProfileView = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <LoaderCircle className="animate-spin text-green-700" size={40} />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-green-50">
        <p className="text-red-600 mb-4">
          {error || "Profile not found"}
        </p>
        <Link to="/dashboard" className="text-green-700 font-semibold">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const joinedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not available";

  return (
    <div className="min-h-screen bg-green-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Back Button */}
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-green-700 mb-6 font-medium hover:text-green-900"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Header */}
          <div className="bg-green-700 px-8 py-10 text-white">
            <h1 className="text-3xl font-bold">User Profile</h1>
            <p className="text-green-100 mt-2">
              Your personal information and account details
            </p>
          </div>

          {/* Profile Image Section */}
          <div className="px-8 pt-8 pb-5 flex flex-col sm:flex-row items-center gap-5">

            <div className="w-32 h-32 rounded-full overflow-hidden bg-green-100 border-4 border-green-200 flex items-center justify-center">
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt="User Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User size={65} className="text-green-700" />
              )}
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold text-gray-800">
                {user.name}
              </h2>

              <p className="text-gray-500 mt-1 capitalize">
                {user.role} Account
              </p>

              <div className="flex items-center justify-center sm:justify-start gap-2 mt-3 text-green-700">
                <ShieldCheck size={18} />
                <span className="text-sm font-medium">
                  Registered Member
                </span>
              </div>
            </div>

            <div className="sm:ml-auto">
              <Link
                to="/profile"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg transition"
              >
                <Edit size={18} />
                Edit Profile
              </Link>
            </div>
          </div>

          {/* User Information */}
          <div className="px-8 py-6">

            <h3 className="text-xl font-bold text-gray-800 mb-6">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Name */}
              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl">
                <User className="text-green-700 mt-1" size={22} />
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-semibold text-gray-800">
                    {user.name || "Not provided"}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl">
                <Mail className="text-green-700 mt-1" size={22} />
                <div>
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="font-semibold text-gray-800 break-all">
                    {user.email || "Not provided"}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl">
                <Phone className="text-green-700 mt-1" size={22} />
                <div>
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="font-semibold text-gray-800">
                    {user.phone || "Not provided"}
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl">
                <MapPin className="text-green-700 mt-1" size={22} />
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-semibold text-gray-800">
                    {user.address || "Not provided"}
                  </p>
                </div>
              </div>

              {/* Joined Date */}
              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl">
                <CalendarDays className="text-green-700 mt-1" size={22} />
                <div>
                  <p className="text-sm text-gray-500">Joined On</p>
                  <p className="font-semibold text-gray-800">
                    {joinedDate}
                  </p>
                </div>
              </div>

            </div>

            {/* Bio */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                About Me
              </h3>

              <div className="bg-green-50 p-5 rounded-xl">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {user.bio || "No bio added yet."}
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default UserProfileView;
