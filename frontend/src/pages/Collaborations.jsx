
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Handshake,
  Inbox,
  Send,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/collaborations";

const Collaborations = () => {
  const [activeTab, setActiveTab] = useState("received");
  const [received, setReceived] = useState([]);
  const [sent, setSent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  });

  const fetchCollaborations = async () => {
    try {
      setLoading(true);
      setError("");

      const headers = getHeaders();

      const [receivedResponse, sentResponse] = await Promise.all([
        axios.get(`${API_URL}/received`, { headers }),
        axios.get(`${API_URL}/sent`, { headers }),
      ]);

      setReceived(receivedResponse.data);
      setSent(sentResponse.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load collaborations."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollaborations();
  }, []);

  const updateStatus = async (requestId, status) => {
    try {
      await axios.patch(
        `${API_URL}/${requestId}/status`,
        { status },
        { headers: getHeaders() }
      );

      await fetchCollaborations();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to update collaboration request."
      );
    }
  };

  const activePartnerships = [
    ...received.filter((item) => item.status === "accepted"),
    ...sent.filter((item) => item.status === "accepted"),
  ];

  const tabs = [
    { id: "received", label: "Received Requests", icon: Inbox },
    { id: "sent", label: "Sent Requests", icon: Send },
    { id: "active", label: "Active Partnerships", icon: Handshake },
  ];

  const getStatusStyle = (status) => {
    if (status === "accepted") {
      return "bg-green-100 text-green-700";
    }

    if (status === "rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-amber-100 text-amber-700";
  };

  const renderCard = (item, type) => {
    const ngo =
      type === "received" ? item.senderNGO : item.receiverNGO;

    const isPending = item.status === "pending";

    return (
      <div
        key={item._id}
        className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {ngo?.logo ? (
              <img
                src={ngo.logo}
                alt={ngo.name || "NGO"}
                className="w-14 h-14 rounded-xl object-cover"
              />
            ) : (
              <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center">
                <Handshake size={26} className="text-green-700" />
              </div>
            )}

            <div>
              <h3 className="font-semibold text-gray-900 text-lg">
                {ngo?.name || "NGO"}
              </h3>

              <p className="text-sm text-gray-500">
                {ngo?.category || "Organization"}
              </p>

              {ngo?.location && (
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                  <MapPin size={13} />
                  {ngo.location}
                </p>
              )}
            </div>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold capitalize w-fit ${getStatusStyle(
              item.status
            )}`}
          >
            {item.status}
          </span>
        </div>

        <div className="mt-5">
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Collaboration Purpose
          </p>

          <h4 className="font-semibold text-gray-800 mt-1">
            {item.purpose}
          </h4>

          <p className="text-sm text-gray-600 mt-2 leading-relaxed">
            {item.message}
          </p>

          <p className="text-xs text-gray-400 mt-3">
            Requested on:{" "}
            {new Date(item.createdAt).toLocaleDateString()}
          </p>
        </div>

        {type === "received" && isPending && (
          <div className="flex gap-3 mt-5 pt-4 border-t border-gray-100">
            <button
              onClick={() => updateStatus(item._id, "accepted")}
              className="flex-1 flex justify-center items-center gap-2 bg-green-600 text-white py-2.5 rounded-xl hover:bg-green-700 transition"
            >
              <CheckCircle2 size={18} />
              Accept
            </button>

            <button
              onClick={() => updateStatus(item._id, "rejected")}
              className="flex-1 flex justify-center items-center gap-2 bg-red-50 text-red-600 py-2.5 rounded-xl hover:bg-red-100 transition"
            >
              <XCircle size={18} />
              Reject
            </button>
          </div>
        )}
      </div>
    );
  };

  const currentList =
    activeTab === "received"
      ? received
      : activeTab === "sent"
      ? sent
      : activePartnerships;

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-gray-600">
        <RefreshCw className="animate-spin mr-2" />
        Loading collaborations...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-5 md:p-8">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <Handshake className="text-green-700" size={32} />
              <h1 className="text-3xl font-bold text-gray-900">
                Collaborations
              </h1>
            </div>

            <p className="text-gray-500 mt-2">
              Connect, collaborate and build partnerships with other NGOs.
            </p>
          </div>

          <button
            onClick={fetchCollaborations}
            className="flex items-center justify-center gap-2 border border-gray-300 bg-white px-4 py-2.5 rounded-xl hover:bg-gray-100"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
          <div className="bg-white rounded-2xl border p-5">
            <p className="text-sm text-gray-500">Received Requests</p>
            <h2 className="text-3xl font-bold mt-2">
              {received.filter((item) => item.status === "pending").length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl border p-5">
            <p className="text-sm text-gray-500">Sent Requests</p>
            <h2 className="text-3xl font-bold mt-2">
              {sent.length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl border p-5">
            <p className="text-sm text-gray-500">Active Partnerships</p>
            <h2 className="text-3xl font-bold mt-2">
              {activePartnerships.length}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition ${
                  activeTab === tab.id
                    ? "border-green-600 text-green-700"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-5">
            {error}
          </div>
        )}

        {currentList.length === 0 ? (
          <div className="bg-white border rounded-2xl py-16 px-5 text-center">
            <Handshake
              size={45}
              className="mx-auto text-gray-300 mb-4"
            />

            <h3 className="text-lg font-semibold text-gray-800">
              No collaborations found
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Your collaboration activity will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {currentList.map((item) =>
              renderCard(item, activeTab === "active"
                ? received.some((receivedItem) => receivedItem._id === item._id)
                  ? "received"
                  : "sent"
                : activeTab)
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Collaborations;
