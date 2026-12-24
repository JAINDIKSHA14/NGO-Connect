import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Globe,
  Phone,
  Heart,
  Users,
  HandHeart,
  ShieldCheck,
  LoaderCircle,
  Building2,
  Handshake,
} from "lucide-react";

const NGODetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ngo, setNgo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
const [purpose, setPurpose] = useState("");
const [message, setMessage] = useState("");
const [sending, setSending] = useState(false);
const [formError, setFormError] = useState("");
const [success, setSuccess] = useState("");

const loggedInUser = JSON.parse(
  localStorage.getItem("user") || "null"
);

const canCollaborate =
  loggedInUser?.role === "ngo" &&
  ngo?.user?._id &&
  String(ngo.user._id) !== String(loggedInUser.id || loggedInUser._id);

const sendCollaboration = async (e) => {
  e.preventDefault();
  setFormError("");
  setSuccess("");

  const token = localStorage.getItem("token");
  if (!token) {
    setFormError("Please log in again.");
    return;
  }

  if (!purpose.trim() || !message.trim()) {
    setFormError("Please fill in both fields.");
    return;
  }

  try {
    setSending(true);
    await axios.post(
      "http://localhost:5000/api/collaborations",
      {
        receiverNGO: id,
        purpose: purpose.trim(),
        message: message.trim(),
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setSuccess("Collaboration request sent successfully.");
    setShowForm(false);
    setPurpose("");
    setMessage("");
  } catch (err) {
    setFormError(
      err.response?.data?.message || "Unable to send request."
    );
  } finally {
    setSending(false);
  }
};

  useEffect(() => {
    const fetchNGO = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/ngos/${id}`
        );
        setNgo(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load NGO details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNGO();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7f9f6]">
        <LoaderCircle className="animate-spin text-green-700" size={40} />
      </div>
    );
  }

  if (error || !ngo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f7f9f6] px-5">
        <Building2 size={45} className="text-green-700 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800">
          NGO not found
        </h2>
        <p className="text-gray-500 mt-2">
          {error || "This organization does not exist."}
        </p>
        <button
          onClick={() => navigate("/explore-ngos")}
          className="mt-6 bg-green-800 text-white px-6 py-3 rounded-xl"
        >
          Back to Explore NGOs
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f9f6] text-gray-800">

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-800">
            NGO<span className="text-green-500">Connect.</span>
          </h1>

          <button
            onClick={() => navigate("/explore-ngos")}
            className="flex items-center gap-2 text-gray-600 hover:text-green-700 font-medium"
          >
            <ArrowLeft size={18} />
            Explore NGOs
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-5 py-10">

        {/* Cover Image */}
        <section className="h-64 md:h-80 rounded-3xl overflow-hidden bg-gradient-to-br from-green-800 to-green-500 relative">
          {ngo.coverImage && (
            <img
              src={ngo.coverImage}
              alt={`${ngo.name} cover`}
              className="w-full h-full object-cover"
            />
          )}

          {!ngo.coverImage && (
            <div className="absolute inset-0 flex items-center justify-center">
              <HandHeart size={100} className="text-white/30" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </section>

        {/* Organization Header */}
        <section className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-9 -mt-12 relative mx-4">

          <div className="flex flex-col md:flex-row md:items-center gap-5">

            <div className="w-24 h-24 rounded-2xl bg-green-50 border-4 border-white shadow-md flex items-center justify-center overflow-hidden shrink-0">
              {ngo.logo ? (
                <img
                  src={ngo.logo}
                  alt={`${ngo.name} logo`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Heart size={40} className="text-green-700" />
              )}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {ngo.name}
                </h2>

                {ngo.verified && (
                  <span className="flex items-center gap-1 text-blue-600 text-sm font-medium">
                    <ShieldCheck size={18} />
                    Verified
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin size={16} />
                  {ngo.location}
                </span>

                <span className="bg-green-50 text-green-800 px-3 py-1 rounded-full font-medium">
                  {ngo.category}
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate("/explore-ngos")}
              className="bg-green-800 hover:bg-green-900 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Explore More
            </button>

          </div>
        </section>

           {canCollaborate && (
  <div className="mx-4 mt-6">
    <button
      type="button"
      onClick={() => {
        setShowForm(!showForm);
        setSuccess("");
        setFormError("");
      }}
      className="flex items-center gap-2 bg-green-800 text-white px-5 py-3 rounded-xl"
    >
      <Handshake size={20} />
      {showForm ? "Close Form" : "Collaborate"}
    </button>

    {showForm && (
      <form
        onSubmit={sendCollaboration}
        className="mt-4 bg-white rounded-2xl p-6 space-y-4"
      >
        <input
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="Collaboration purpose"
          className="w-full border rounded-xl p-3"
          required
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message"
          className="w-full border rounded-xl p-3"
          rows={4}
          required
        />
        <button
          type="submit"
          disabled={sending}
          className="bg-green-800 text-white px-5 py-3 rounded-xl disabled:opacity-50"
        >
          {sending ? "Sending..." : "Send Request"}
        </button>
      </form>
    )}

    {formError && <p className="mt-3 text-red-600">{formError}</p>}
    {success && <p className="mt-3 text-green-700">{success}</p>}
  </div>
)}
        {/* Main Details */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-7 mt-10">

          {/* About */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm p-7 md:p-9">

            <p className="text-green-700 font-semibold text-sm tracking-widest uppercase">
              Who We Are
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-3 mb-5">
              About Our Organization
            </h3>

            <p className="text-gray-600 leading-8 whitespace-pre-line">
              {ngo.description}
            </p>

            <div className="border-t border-gray-100 mt-8 pt-7">
              <h3 className="text-xl font-bold text-gray-900 mb-5">
                Our Mission
              </h3>

              <div className="bg-green-50 rounded-2xl p-6 flex gap-4">
                <HandHeart className="text-green-700 shrink-0" size={28} />
                <p className="text-green-900 leading-7">
                  Working together to create meaningful social impact
                  and build stronger communities.
                </p>
              </div>
            </div>

          </div>

          {/* Contact */}
          <aside className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 h-fit">

            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div className="flex gap-3">
                <div className="bg-green-50 p-3 rounded-xl h-fit">
                  <MapPin className="text-green-700" size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase">
                    Location
                  </p>
                  <p className="text-gray-700 mt-1">
                    {ngo.location}
                  </p>
                </div>
              </div>

              {ngo.phone && (
                <div className="flex gap-3">
                  <div className="bg-green-50 p-3 rounded-xl h-fit">
                    <Phone className="text-green-700" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase">
                      Phone
                    </p>
                    <p className="text-gray-700 mt-1">
                      {ngo.phone}
                    </p>
                  </div>
                </div>
              )}

              {ngo.website && (
                <div className="flex gap-3">
                  <div className="bg-green-50 p-3 rounded-xl h-fit">
                    <Globe className="text-green-700" size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 font-medium uppercase">
                      Website
                    </p>
                    <a
                      href={ngo.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-green-700 hover:underline mt-1 break-all block"
                    >
                      Visit Website
                    </a>
                  </div>
                </div>
              )}

            </div>

            <div className="mt-8 bg-green-800 rounded-2xl p-5 text-white">
              <Users size={28} className="mb-3" />
              <h4 className="font-bold text-lg">
                Want to make a difference?
              </h4>
              <p className="text-green-100 text-sm mt-2 leading-6">
                Discover opportunities to support organizations
                and contribute to meaningful causes.
              </p>
              <button
                onClick={() => navigate("/explore-ngos")}
                className="w-full mt-5 bg-white text-green-800 font-semibold py-3 rounded-xl hover:bg-green-50 transition"
              >
                Explore NGOs
              </button>
            </div>

          </aside>

        </section>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm py-10">
          © 2026 NGO Connect. Making the world a better place.
        </footer>

      </main>
    </div>
  );
};

export default NGODetails;
