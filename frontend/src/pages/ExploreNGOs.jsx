
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Search,
  MapPin,
  ArrowUpRight,
  Heart,
  Users,
  Leaf,
  GraduationCap,
  Stethoscope,
  HandHeart,
  LoaderCircle,
} from "lucide-react";

const categories = [
  "All",
  "Education",
  "Healthcare",
  "Environment",
  "Women Empowerment",
  "Child Welfare",
];

const ExploreNGOs = () => {
  const [ngos, setNgos] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNGOs = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/ngos"
        );
        setNgos(response.data);
      } catch (err) {
        setError("Unable to load NGOs. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNGOs();
  }, []);

  const filteredNGOs = ngos.filter((ngo) => {
    const matchesSearch =
      ngo.name?.toLowerCase().includes(search.toLowerCase()) ||
      ngo.location?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || ngo.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#f7f9f6] text-gray-800">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-green-800">
              NGO<span className="text-green-500">Connect.</span>
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Together, we create a better tomorrow.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
            <Heart size={17} className="text-green-600" />
            Make an impact today
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-[#123f32] px-8 py-12 md:px-14 md:py-16 mb-12">
          <div className="relative z-10 max-w-2xl">
            <span className="text-green-300 text-sm font-semibold tracking-widest uppercase">
              Discover • Connect • Contribute
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mt-5">
              Find causes.
              <br />
              Create real impact.
            </h2>

            <p className="text-green-100 mt-5 text-base md:text-lg leading-relaxed">
              Discover inspiring organizations working to make
              communities stronger, healthier and more sustainable.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 bg-white text-green-900 px-6 py-3 rounded-full font-semibold text-sm">
              Explore organizations
              <ArrowUpRight size={18} />
            </div>
          </div>

          <div className="absolute -right-16 -bottom-28 w-80 h-80 rounded-full border-[35px] border-green-700/40" />
          <div className="absolute right-20 top-10 w-24 h-24 rounded-full bg-green-500/20 blur-2xl" />
        </section>

        {/* Heading */}
        <section className="mb-8">
          <p className="text-green-700 font-semibold text-sm mb-2">
            MAKE A DIFFERENCE
          </p>
          <h2 className="text-3xl font-bold text-gray-900">
            Explore NGOs
          </h2>
          <p className="text-gray-500 mt-2">
            Find organizations whose mission inspires you.
          </p>
        </section>

        {/* Search */}
        <section className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm mb-6">
          <div className="flex items-center gap-3 px-3">
            <Search className="text-gray-400" size={21} />
            <input
              type="text"
              placeholder="Search by NGO name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full py-3 outline-none text-gray-700 placeholder:text-gray-400"
            />
          </div>
        </section>

        {/* Categories */}
        <section className="flex gap-3 overflow-x-auto pb-3 mb-8">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition ${
                category === item
                  ? "bg-green-800 text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-green-600 hover:text-green-700"
              }`}
            >
              {item}
            </button>
          ))}
        </section>

        {/* NGO Cards */}
        {loading ? (
          <div className="flex justify-center py-20">
            <LoaderCircle className="animate-spin text-green-700" size={35} />
          </div>
        ) : error ? (
          <div className="text-center py-16 text-red-600">
            {error}
          </div>
        ) : filteredNGOs.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-3xl text-center py-16 px-6">
            <HandHeart size={42} className="mx-auto text-green-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800">
              No NGOs found yet
            </h3>
            <p className="text-gray-500 mt-2">
              {ngos.length === 0
                ? "Registered NGO profiles will appear here."
                : "Try another search or category."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredNGOs.map((ngo) => (
              <article
                key={ngo._id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-48 bg-green-100 relative overflow-hidden">
                  {ngo.coverImage ? (
                    <img
                      src={ngo.coverImage}
                      alt={ngo.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <HandHeart size={55} className="text-green-700/50" />
                    </div>
                  )}

                  <span className="absolute top-4 left-4 bg-white/95 text-green-800 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {ngo.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    {ngo.logo ? (
                      <img
                        src={ngo.logo}
                        alt="NGO logo"
                        className="w-12 h-12 rounded-xl object-cover border"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                        <Heart className="text-green-700" size={22} />
                      </div>
                    )}

                    <div>
                      <h3 className="font-bold text-lg text-gray-900">
                        {ngo.name}
                      </h3>
                      <div className="flex items-center gap-1 text-gray-500 text-xs mt-1">
                        <MapPin size={13} />
                        {ngo.location}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-500 text-sm leading-6 line-clamp-3">
                    {ngo.description}
                  </p>

                  <button
                    onClick={() =>
                      window.location.href = `/ngos/${ngo._id}`
                    }
                    className="w-full mt-6 flex items-center justify-center gap-2 bg-green-50 text-green-800 hover:bg-green-800 hover:text-white font-semibold py-3 rounded-xl transition"
                  >
                    View Details
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ExploreNGOs;
