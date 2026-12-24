
import React, { useState } from "react";
import axios from "axios";
import { Building2, MapPin, Globe, Phone, Heart, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CreateNGO = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    location: "",
    website: "",
    phone: "",
    logo: "",
    coverImage: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/ngos",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("NGO profile created successfully!");
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create NGO profile."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition";

  return (
    <div className="min-h-screen bg-[#f7f9f6]">
      <header className="bg-white border-b border-gray-100 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-xl">
            <Heart className="text-green-800" />
          </div>
          <h1 className="text-2xl font-bold text-green-900">
            NGO Connect<span className="text-green-500">.</span>
          </h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-12">
        <div className="mb-9">
          <p className="text-green-700 font-semibold text-sm uppercase tracking-widest">
            Organization Registration
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Create your NGO profile
          </h2>
          <p className="text-gray-500 mt-3">
            Introduce your organization and connect with people who believe in your mission.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-10"
        >
          <div className="flex items-center gap-3 mb-8">
            <Building2 className="text-green-700" size={25} />
            <h3 className="text-xl font-bold">Organization Details</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">
                NGO Name *
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter organization name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select category</option>
                <option>Education</option>
                <option>Healthcare</option>
                <option>Environment</option>
                <option>Women Empowerment</option>
                <option>Child Welfare</option>
                <option>Animal Welfare</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Location *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 text-gray-400" size={18} />
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, State"
                  className={`${inputClass} pl-10`}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Contact Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 text-gray-400" size={18} />
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Contact number"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Website
              </label>
              <div className="relative">
                <Globe className="absolute left-3 top-3.5 text-gray-400" size={18} />
                <input
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://example.org"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Logo Image URL
              </label>
              <input
                name="logo"
                value={formData.logo}
                onChange={handleChange}
                placeholder="Paste logo image URL"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                Cover Image URL
              </label>
              <input
                name="coverImage"
                value={formData.coverImage}
                onChange={handleChange}
                placeholder="Paste cover image URL"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                About Your Organization *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                placeholder="Tell people about your NGO, its mission and the impact it creates..."
                className={inputClass}
                required
              />
            </div>
          </div>

          {error && (
            <p className="mt-5 text-sm text-red-600">{error}</p>
          )}

          <div className="mt-9 pt-6 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-green-800 hover:bg-green-900 text-white px-7 py-3.5 rounded-xl font-semibold transition disabled:opacity-60"
            >
              {loading ? "Creating..." : "Create NGO Profile"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CreateNGO;
