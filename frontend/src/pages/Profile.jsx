import React, { useState,useEffect} from "react";
import axios from "axios";
import {
  User, Mail, Phone, MapPin, Camera, Save, ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";


const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    bio: "",
  });

  const [image, setImage] = useState("");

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

      const userData = response.data;

      setProfile({
        name: userData.name || "",
        email: userData.email || "",
        phone: userData.phone || "",
        address: userData.address || "",
        bio: userData.bio || "",
      });

      setImage(userData.profileImage || "");

    } 
    catch (error) {
      console.error("Profile loading failed:", error);
     }
       };

       fetchProfile();
    }, []);

      
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleSave = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const response = await axios.put(
      "http://localhost:5000/api/profile",
      {
        name: profile.name,
        phone: profile.phone,
        address: profile.address,
        bio: profile.bio,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(response.data.message);

    const oldUser = JSON.parse(localStorage.getItem("user") || "{}");

    localStorage.setItem(
      "user",
      JSON.stringify({
        ...oldUser,
        ...response.data.user,
      })
    );
  } catch (error) {
    alert(error.response?.data?.message || "Profile update failed");
  }
};

//1. User selects a profile photo.
//2. Image uploads to Cloudinary.
//3. Cloudinary returns its image URL.
//4. MongoDB saves that URL in profileImage.
//5. The photo preview appears on your Profile page.

 const handleImage = async (e) => {
  const file = e.target.files[0];

  if (!file) return;

  // Show selected image immediately
  setImage(URL.createObjectURL(file));

  try {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("image", file);

    const response = await axios.post(
      "http://localhost:5000/api/profile/upload-image",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(response.data.message);

    const oldUser = JSON.parse(localStorage.getItem("user") || "{}");

    localStorage.setItem(
      "user",
      JSON.stringify({
        ...oldUser,
        ...response.data.user,
      })
    );

  } catch (error) {
    alert(error.response?.data?.message || "Image upload failed");
  }
};
 
  return (
    <div className="min-h-screen bg-green-50 py-10 px-4">

      <div className="max-w-3xl mx-auto">

        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-green-700 mb-6"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="bg-green-700 text-white p-7">
            <h1 className="text-3xl font-bold">My Profile</h1>
            <p className="text-green-100 mt-2">
              Manage your personal information
            </p>
          </div>

          <form onSubmit={handleSave} className="p-7">

            {/* Profile Image */}
            <div className="flex flex-col items-center mb-8">

              <div className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center overflow-hidden border-4 border-green-200">

                {image ? (
                  <img
                    src={image}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={55} className="text-green-700" />
                )}

              </div>

              <label className="mt-4 flex items-center gap-2 text-green-700 font-semibold cursor-pointer hover:text-green-900">
                <Camera size={18} />
                Upload Profile Photo

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  className="hidden"
                />
              </label>

            </div>

            {/* Name */}
            <div className="mb-5">
              <label className="block font-medium mb-2">
                Full Name
              </label>

              <div className="relative">
                <User className="absolute left-3 top-3 text-gray-400" size={20} />

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-5">
              <label className="block font-medium mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={20} />

                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  readOnly
                  required
                  className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="mb-5">
              <label className="block font-medium mb-2">
                Phone Number
              </label>

              <div className="relative">
                <Phone className="absolute left-3 top-3 text-gray-400" size={20} />

                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
            </div>

            {/* Address */}
            <div className="mb-5">
              <label className="block font-medium mb-2">
                Address
              </label>

              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />

                <input
                  type="text"
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                  className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
            </div>

            {/* Bio */}
            <div className="mb-6">
              <label className="block font-medium mb-2">
                About Me
              </label>

              <textarea
                name="bio"
                value={profile.bio}
                onChange={handleChange}
                rows="4"
                placeholder="Tell us something about yourself..."
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
            >
              <Save size={20} />
              Save Profile
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
