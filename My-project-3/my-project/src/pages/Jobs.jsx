
import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  Bookmark,
  ArrowRight,
  SlidersHorizontal,
  Building2,
  DollarSign,
  X,
  Sparkles,
} from "lucide-react";

const jobData = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Lagos",
    type: "Full Time",
    salary: "₦300k - ₦500k",
    category: "Technology",
    description: "Build modern, responsive web applications using React and JavaScript.",
    logo: "T",
    color: "bg-blue-100 text-blue-600",
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Abuja",
    type: "Remote",
    salary: "₦250k - ₦400k",
    category: "Design",
    description: "Design intuitive digital experiences and beautiful user interfaces.",
    logo: "C",
    color: "bg-purple-100 text-purple-600",
    posted: "1 day ago",
  },
  {
    id: 3,
    title: "Digital Marketing Manager",
    company: "Growth Africa",
    location: "Lagos",
    type: "Full Time",
    salary: "₦350k - ₦600k",
    category: "Marketing",
    description: "Lead digital marketing campaigns and improve brand visibility.",
    logo: "G",
    color: "bg-pink-100 text-pink-600",
    posted: "3 days ago",
  },
  {
    id: 4,
    title: "Customer Support Officer",
    company: "NextWave",
    location: "Remote",
    type: "Part Time",
    salary: "₦150k - ₦250k",
    category: "Customer Service",
    description: "Help customers solve problems and provide excellent support.",
    logo: "N",
    color: "bg-green-100 text-green-600",
    posted: "4 days ago",
  },
  {
    id: 5,
    title: "Backend Developer",
    company: "CloudTech",
    location: "Abuja",
    type: "Full Time",
    salary: "₦400k - ₦700k",
    category: "Technology",
    description: "Develop scalable server-side applications and APIs.",
    logo: "C",
    color: "bg-indigo-100 text-indigo-600",
    posted: "5 days ago",
  },
  {
    id: 6,
    title: "Graphic Designer",
    company: "Pixel House",
    location: "Port Harcourt",
    type: "Contract",
    salary: "₦180k - ₦300k",
    category: "Design",
    description: "Create visual assets for brands, campaigns and digital platforms.",
    logo: "P",
    color: "bg-pink-100 text-pink-600",
    posted: "1 week ago",
  },
  {
    id: 7,
    title: "Business Analyst",
    company: "Prime Business",
    location: "Lagos",
    type: "Full Time",
    salary: "₦300k - ₦450k",
    category: "Business",
    description: "Analyze business processes and recommend improvements.",
    logo: "P",
    color: "bg-cyan-100 text-cyan-600",
    posted: "2 days ago",
  },
  {
    id: 8,
    title: "Social Media Manager",
    company: "Digital Wave",
    location: "Remote",
    type: "Part Time",
    salary: "₦150k - ₦250k",
    category: "Marketing",
    description: "Manage social media accounts and create engaging content.",
    logo: "D",
    color: "bg-rose-100 text-rose-600",
    posted: "6 days ago",
  },
];

const categories = [
  "All Categories",
  "Technology",
  "Design",
  "Marketing",
  "Business",
  "Customer Service",
];

const employmentTypes = [
  "All Types",
  "Full Time",
  "Part Time",
  "Remote",
  "Contract",
];

function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [category, setCategory] = useState(
    searchParams.get("category") || "All Categories"
  );
  const [type, setType] = useState("All Types");

  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("jobfinder_saved_jobs") || "[]");
    } catch {
      return [];
    }
  });

  const filteredJobs = useMemo(() => {
    return jobData.filter((job) => {
      const searchText = keyword.toLowerCase().trim();
      const searchLocation = location.toLowerCase().trim();

      const matchesKeyword =
        !searchText ||
        job.title.toLowerCase().includes(searchText) ||
        job.company.toLowerCase().includes(searchText) ||
        job.category.toLowerCase().includes(searchText);

      const matchesLocation =
        !searchLocation ||
        job.location.toLowerCase().includes(searchLocation);

      const matchesCategory =
        category === "All Categories" || job.category === category;

      const matchesType = type === "All Types" || job.type === type;

      return matchesKeyword && matchesLocation && matchesCategory && matchesType;
    });
  }, [keyword, location, category, type]);

  const toggleSave = (id) => {
    setSavedJobs((previous) => {
      const updated = previous.includes(id)
        ? previous.filter((jobId) => jobId !== id)
        : [...previous, id];

      localStorage.setItem("jobfinder_saved_jobs", JSON.stringify(updated));
      return updated;
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (location.trim()) params.set("location", location.trim());
    if (category !== "All Categories") params.set("category", category);

    setSearchParams(params);
  };

  const clearFilters = () => {
    setKeyword("");
    setLocation("");
    setCategory("All Categories");
    setType("All Types");
    setSearchParams({});
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f8f7fc] text-[#171326]">

      {/* NAVBAR */}
      <Navbar />

      {/* PAGE HEADER */}
      <section className="relative overflow-hidden bg-[#080711] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-purple-600/25 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-pink-600/20 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-300">
            <Sparkles size={15} />
            Explore opportunities
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Find your next{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              job.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Explore opportunities, discover great companies and find the right
            role for your career.
          </p>
        </div>
      </section>

      {/* SEARCH */}
      <section className="relative z-10 mx-auto -mt-7 max-w-7xl px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSearch}
          className="rounded-2xl border border-purple-100 bg-white p-4 shadow-xl shadow-purple-950/5 sm:p-5"
        >
          <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-600" size={20} />
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Job title, company or keyword"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
              />
            </div>

            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-600" size={20} />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or location"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white transition hover:brightness-110"
            >
              <Search size={19} />
              Search Jobs
            </button>
          </div>
        </form>
      </section>

      {/* JOB LISTINGS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">

          {/* FILTER SIDEBAR */}
          <aside className="w-full shrink-0 lg:w-72">
            <div className="rounded-2xl border border-purple-100 bg-white p-5 sm:p-6 lg:sticky lg:top-24">
              <div className="mb-7 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                  <SlidersHorizontal size={19} className="text-purple-600" />
                  Filters
                </h2>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-semibold text-purple-600 transition hover:text-pink-600"
                >
                  Reset
                </button>
              </div>

              <div className="mb-7">
                <h3 className="mb-4 font-semibold text-slate-800">Job Category</h3>
                <div className="space-y-3">
                  {categories.map((item) => (
                    <label key={item} className="flex cursor-pointer items-center gap-3 text-sm text-slate-600 transition hover:text-purple-600">
                      <input
                        type="radio"
                        name="category"
                        checked={category === item}
                        onChange={() => setCategory(item)}
                        className="h-4 w-4 accent-purple-600"
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </div>

              <div className="my-6 border-t border-slate-100" />

              <div>
                <h3 className="mb-4 font-semibold text-slate-800">Employment Type</h3>
                <div className="space-y-3">
                  {employmentTypes.map((item) => (
                    <label key={item} className="flex cursor-pointer items-center gap-3 text-sm text-slate-600 transition hover:text-purple-600">
                      <input
                        type="radio"
                        name="employment"
                        checked={type === item}
                        onChange={() => setType(item)}
                        className="h-4 w-4 accent-purple-600"
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* RESULTS */}
          <div className="min-w-0 flex-1">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Available Jobs</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Showing {filteredJobs.length} opportunities
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Bookmark size={17} className="text-purple-600" />
                {savedJobs.length} saved jobs
              </div>
            </div>

            {(keyword || location || category !== "All Categories" || type !== "All Types") && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {keyword && <span className="rounded-full bg-purple-100 px-3 py-2 text-xs text-purple-700">Search: {keyword}</span>}
                {location && <span className="rounded-full bg-purple-100 px-3 py-2 text-xs text-purple-700">Location: {location}</span>}
                {category !== "All Categories" && <span className="rounded-full bg-pink-100 px-3 py-2 text-xs text-pink-700">{category}</span>}
                {type !== "All Types" && <span className="rounded-full bg-indigo-100 px-3 py-2 text-xs text-indigo-700">{type}</span>}

                <button
                  type="button"
                  onClick={clearFilters}
                  className="flex items-center gap-1 px-2 py-2 text-xs font-semibold text-slate-500 hover:text-purple-600"
                >
                  <X size={14} />
                  Clear all
                </button>
              </div>
            )}

            {/* JOB CARDS */}
            {filteredJobs.length > 0 ? (
              <div className="space-y-5">
                {filteredJobs.map((job) => (
                  <article
                    key={job.id}
                    className="rounded-2xl border border-purple-100 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-950/5 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                        <div className={`${job.color} flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl font-bold sm:h-14 sm:w-14 sm:text-2xl`}>
                          {job.logo}
                        </div>

                        <div className="min-w-0">
                          <h3 className="break-words text-base font-bold text-slate-900 sm:text-lg">{job.title}</h3>
                          <p className="mt-2 flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                            <Building2 size={15} className="shrink-0" />
                            {job.company}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSave(job.id)}
                        aria-label={savedJobs.includes(job.id) ? "Remove saved job" : "Save job"}
                        aria-pressed={savedJobs.includes(job.id)}
                        className={`shrink-0 rounded-xl p-3 transition ${
                          savedJobs.includes(job.id)
                            ? "bg-purple-100 text-purple-600"
                            : "bg-slate-100 text-slate-400 hover:bg-purple-50 hover:text-purple-600"
                        }`}
                      >
                        <Bookmark size={20} fill={savedJobs.includes(job.id) ? "currentColor" : "none"} />
                      </button>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-slate-500">{job.description}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <span className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">
                        <MapPin size={14} />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-xs text-purple-700">
                        <Briefcase size={14} />
                        {job.type}
                      </span>
                      <span className="rounded-lg bg-pink-50 px-3 py-2 text-xs text-pink-700">{job.category}</span>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs text-slate-400">Salary range</p>
                        <p className="mt-1 flex items-center gap-1 font-bold text-slate-900">
                          <DollarSign size={16} className="text-purple-600" />
                          {job.salary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <span className="flex items-center gap-1 whitespace-nowrap text-xs text-slate-400">
                          <Clock size={14} />
                          {job.posted}
                        </span>

                        <Link
                          to="/login"
                          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                        >
                          Apply Now
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-purple-100 bg-white px-5 py-14 text-center sm:px-10">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                  <Search size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">No jobs found</h3>
                <p className="mt-3 text-sm text-slate-500">
                  Try changing your search terms or filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-semibold text-white transition hover:brightness-110"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-purple-100 bg-white px-5 py-8 text-center">
        <Link to="/home" className="text-xl font-black text-[#171326]">
          Job<span className="gradient-text">Finder.</span>
        </Link>
        <p className="mt-2 text-sm text-slate-500">
          Connecting talent with opportunities.
        </p>
        <p className="mt-3 text-xs text-slate-400">
          © {new Date().getFullYear()} JobFinder. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Jobs;
