import React from "react";
import {
  LayoutDashboard,
  Heart,
  Users,
  HandHeart,
  Megaphone,
  Settings,
  LogOut,
  PlusCircle,
  Search,
  TrendingUp,
  CalendarDays,
  User,
  Building2,
  Handshake,
 } from "lucide-react";

const Dashboard = () => {
  // Read logged-in user details
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const role = user?.role || "user";
  const isNGO = role === "ngo";

  const userMenu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Explore NGOs", icon: Search },
    { name: "Campaigns", icon: Megaphone },
    { name: "My Volunteering", icon: HandHeart },
    { name: "My Donations", icon: Heart },
  ];

        const ngoMenu = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "My Campaigns",
    icon: Megaphone,
    path: "/campaigns",
  },
  {
    name: "Volunteers",
    icon: Users,
    path: "/volunteers",
  },
  {
    name: "Donations",
    icon: Heart,
    path: "/donations",
  },
  {
    name: "NGO Profile",
    icon: Building2,
    path: "/ngo-profile",
  },
  {
    name: "Explore NGOs",
    icon: Search,
    path: "/explore-ngos",
  },
  {
  name: "Collaborations",
  icon: Handshake,
  path: "/collaborations"
},
];

  const menu = isNGO ? ngoMenu : userMenu;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const stats = isNGO
    ? [
        { title: "Total Campaigns", value: "0", icon: Megaphone },
        { title: "Total Volunteers", value: "0", icon: Users },
        { title: "Total Donations", value: "₹0", icon: Heart },
      ]
    : [
        { title: "NGOs Followed", value: "0", icon: Heart },
        { title: "Volunteer Activities", value: "0", icon: HandHeart },
        { title: "Total Donations", value: "₹0", icon: Heart },
      ];

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg hidden md:flex flex-col">

        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-green-700">
            NGO Connect
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Making a difference together
          </p>
        </div>

<nav className="flex-1 p-4 space-y-2">
  {menu.map((item) => {
    const Icon = item.icon;

    return (
      <button
        key={item.name}
        onClick={() => window.location.href = item.path}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-green-50 hover:text-green-700 transition"
      >
        <Icon size={20} />
        {item.name}
      </button>
    );
  })}

  {!isNGO && (
    <>
      <button
        onClick={() => window.location.href = "/profile"}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-green-50 hover:text-green-700"
      >
        <User size={20} />
        My Profile
      </button>

      <button
        onClick={() => window.location.href = "/user-profile"}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-green-50 hover:text-green-700"
      >
        <User size={20} />
        View My Profile
      </button>
    </>
  )}
</nav>


        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-8">

        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Welcome, {user?.name || "User"} 👋
            </h2>

            <p className="text-gray-500 mt-1">
              {isNGO
                ? "Manage your NGO activities from here."
                : "Explore opportunities and make a difference."}
            </p>
          </div>

          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium uppercase text-sm">
            {role}
          </span>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">
                      {stat.title}
                    </p>
                    <h3 className="text-2xl font-bold mt-2 text-gray-800">
                      {stat.value}
                    </h3>
                  </div>

                  <div className="bg-green-100 p-3 rounded-lg text-green-700">
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}

        </div>

        {/* Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">

            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {isNGO ? "Manage Your NGO" : "Discover Opportunities"}
            </h3>

            <p className="text-gray-500 mb-6">
              {isNGO
                ? "Start managing campaigns and connecting with volunteers."
                : "Find NGOs and participate in meaningful campaigns."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="border rounded-xl p-5 hover:border-green-500 transition">
                <Megaphone className="text-green-600 mb-3" size={28} />

                <h4 className="font-semibold text-gray-800">
                  {isNGO ? "Create Campaign" : "Explore Campaigns"}
                </h4>

                <p className="text-sm text-gray-500 mt-2">
                  {isNGO
                    ? "Launch a new campaign for your NGO."
                    : "Discover campaigns and volunteer opportunities."}
                </p>
              </div>

              <div className="border rounded-xl p-5 hover:border-green-500 transition">
                <Users className="text-green-600 mb-3" size={28} />

                <h4 className="font-semibold text-gray-800">
                  {isNGO ? "Manage Volunteers" : "Find NGOs"}
                </h4>

                <p className="text-sm text-gray-500 mt-2">
                  {isNGO
                    ? "Connect with people who want to help."
                    : "Connect with organizations making a difference."}
                </p>
              </div>

            </div>

          </div>

          {/* Quick Actions */}
          <div className="bg-green-700 text-white p-6 rounded-xl shadow-sm">

            <h3 className="text-xl font-bold mb-3">
              Quick Actions
            </h3>

            <p className="text-green-100 text-sm mb-6">
              Take your next step towards making an impact.
            </p>

            <button className="w-full bg-white text-green-700 font-semibold py-3 rounded-lg hover:bg-green-50 transition flex items-center justify-center gap-2">
              <PlusCircle size={18} />
              {isNGO ? "Create Campaign" : "Explore NGOs"}
            </button>

            <div className="mt-6 border-t border-green-500 pt-5">
              <div className="flex items-center gap-2 text-green-100 text-sm">
                <TrendingUp size={18} />
                Your impact starts here!
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-400">
          © 2026 NGO Connect. Making the world a better place.
        </div>

      </main>
    </div>
  );
};

export default Dashboard;
