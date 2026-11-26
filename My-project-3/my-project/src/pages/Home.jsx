
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Reveal from "../components/Reveal.jsx";

import {
  Search,
  MapPin,
  Briefcase,
  ArrowRight,
  ArrowUpRight,
  Code,
  Palette,
  BarChart3,
  Headphones,
  Megaphone,
  Building2,
  Clock,
  Bookmark,
  Users,
  Globe,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const categories = [
  { name: "Technology", jobs: "1,240 jobs", icon: Code },
  { name: "Design", jobs: "850 jobs", icon: Palette },
  { name: "Marketing", jobs: "920 jobs", icon: Megaphone },
  { name: "Business", jobs: "760 jobs", icon: BarChart3 },
  { name: "Customer Service", jobs: "540 jobs", icon: Headphones },
  { name: "Management", jobs: "430 jobs", icon: Building2 },
];

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Lagos, Nigeria",
    type: "Full Time",
    salary: "₦300k - ₦500k",
    category: "Technology",
    logo: "T",
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Abuja, Nigeria",
    type: "Remote",
    salary: "₦250k - ₦400k",
    category: "Design",
    logo: "C",
  },
  {
    id: 3,
    title: "Digital Marketing Manager",
    company: "Growth Africa",
    location: "Lagos, Nigeria",
    type: "Full Time",
    salary: "₦350k - ₦600k",
    category: "Marketing",
    logo: "G",
  },
  {
    id: 4,
    title: "Customer Support Officer",
    company: "NextWave",
    location: "Remote",
    type: "Part Time",
    salary: "₦150k - ₦250k",
    category: "Customer Service",
    logo: "N",
  },
];

function Home() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [savedJobs, setSavedJobs] = useState([]);

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("keyword", keyword.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    navigate(`/jobs?${params.toString()}`);
  };

  const toggleSave = (id) => {
    setSavedJobs((current) =>
      current.includes(id)
        ? current.filter((jobId) => jobId !== id)
        : [...current, id]
    );
  };

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      <main className="w-full max-w-full overflow-x-clip bg-[#f8f7fc] text-[#171326]">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#080711] text-white">

          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-purple-600/20 blur-[100px] sm:h-[550px] sm:w-[550px]" />

          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[100px]" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-600/10 blur-[120px]" />

          <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-28">

            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">

              {/* HERO CONTENT */}
              <Reveal direction="left" className="min-w-0">

                <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-2 text-[11px] text-purple-300 sm:mb-8 sm:px-4 sm:text-xs">
                  <Sparkles size={15} className="shrink-0" />
                  A better way to find your next job
                </div>

                <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                  Find work that
                  <span className="mt-2 block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                    means something.
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:mt-7 sm:text-lg sm:leading-8">
                  Discover meaningful opportunities, connect with great
                  companies and take control of your career.
                </p>

                {/* SEARCH FORM */}
                <form
                  onSubmit={handleSearch}
                  className="mt-8 flex w-full flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-purple-950/20 sm:mt-10 sm:p-3 md:flex-row md:items-center"
                >

                  <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 sm:px-4">
                    <Search size={19} className="shrink-0 text-purple-600" />

                    <input
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      placeholder="Job title, skill or company"
                      className="w-full min-w-0 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:py-4"
                    />
                  </div>

                  <div className="mx-3 h-px bg-slate-200 md:mx-0 md:h-10 md:w-px" />

                  <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 sm:px-4">
                    <MapPin size={19} className="shrink-0 text-purple-600" />

                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City or remote"
                      className="w-full min-w-0 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:py-4"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 px-6 py-4 text-sm font-bold text-white transition hover:brightness-110 md:w-auto"
                  >
                    <Search size={17} />
                    Find Jobs
                  </button>

                </form>

                {/* POPULAR SEARCHES */}
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-xs text-slate-400">
                  <span className="text-slate-300">Popular searches:</span>

                  {["Developer", "Designer", "Marketing", "Remote"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setKeyword(item);
                        navigate(`/jobs?keyword=${encodeURIComponent(item)}`);
                      }}
                      className="transition hover:text-purple-400"
                    >
                      {item}
                    </button>
                  ))}
                </div>

              </Reveal>

              {/* HERO VISUAL */}
              <Reveal
                direction="right"
                className="relative mx-auto hidden w-full max-w-lg lg:block"
              >

                <div className="absolute inset-0 rounded-full bg-purple-500/15 blur-[80px]" />

                <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl xl:p-6">

                  <div className="mb-7 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-400">OPPORTUNITIES</p>
                      <h3 className="mt-2 text-xl font-bold">
                        Jobs worth exploring
                      </h3>
                    </div>

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-500">
                      <Briefcase size={22} />
                    </div>
                  </div>

                  <div className="space-y-3">
                    {jobs.slice(0, 3).map((job) => (
                      <div
                        key={job.id}
                        className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.06] p-3 xl:gap-4 xl:p-4"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-lg font-bold text-purple-400 xl:h-12 xl:w-12 xl:text-xl">
                          {job.logo}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="truncate text-sm font-semibold">
                            {job.title}
                          </h4>
                          <p className="mt-1 truncate text-xs text-slate-400">
                            {job.company}
                          </p>
                        </div>

                        <ArrowUpRight size={19} className="shrink-0 text-purple-400" />
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 p-4 sm:p-5">
                    <div>
                      <p className="text-xs text-purple-100">
                        YOUR NEXT CHAPTER
                      </p>
                      <p className="mt-1 text-base font-bold sm:text-lg">
                        Starts right here.
                      </p>
                    </div>

                    <ArrowRight size={23} className="shrink-0" />
                  </div>

                </div>

                <div className="absolute -bottom-7 -left-7 flex items-center gap-3 rounded-2xl bg-white p-4 text-slate-900 shadow-xl xl:-left-10">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                    <CheckCircle2 size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Your next step</p>
                    <p className="text-xs text-slate-500">Starts with discovery</p>
                  </div>
                </div>

              </Reveal>

            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="border-b border-purple-100 bg-white">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-3 gap-y-7 px-4 py-8 sm:gap-8 sm:px-6 sm:py-9 lg:grid-cols-4 lg:px-8">

            {[
              { number: "10K+", label: "Active jobs", icon: Briefcase },
              { number: "5K+", label: "Companies", icon: Building2 },
              { number: "25K+", label: "Job seekers", icon: Users },
              { number: "20+", label: "Countries", icon: Globe },
            ].map((stat, index) => (
              <Reveal
                key={stat.label}
                delay={index * 0.1}
                className="flex min-w-0 items-center gap-3 sm:gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 sm:h-12 sm:w-12">
                  <stat.icon size={21} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-xl font-black text-slate-950 sm:text-2xl">
                    {stat.number}
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}

          </div>
        </section>

        {/* CATEGORIES */}
        <section className="bg-[#f8f7fc] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">

            <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-purple-600">
                  EXPLORE POSSIBILITIES
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Find your field.
                </h2>

                <p className="mt-3 text-sm text-slate-500">
                  Explore careers across popular industries.
                </p>
              </div>

              <Link
                to="/jobs"
                className="inline-flex w-fit items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-purple-600"
              >
                Explore all jobs <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-4">

              {categories.map((category, index) => (
                <Reveal key={category.name} delay={index * 0.1}>
                  <Link
                    to={`/jobs?category=${encodeURIComponent(category.name)}`}
                    className="group block rounded-2xl border border-purple-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-900/5 sm:p-6"
                  >

                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 transition-colors group-hover:bg-gradient-to-br group-hover:from-purple-600 group-hover:to-pink-500 group-hover:text-white sm:h-12 sm:w-12">
                        <category.icon size={22} />
                      </div>

                      <span className="text-xs text-slate-400">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="mt-6 flex items-end justify-between gap-2 sm:mt-7">
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-slate-950 sm:text-lg">
                          {category.name}
                        </h3>
                        <p className="mt-2 text-xs text-slate-500">
                          {category.jobs}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={20}
                        className="shrink-0 text-slate-400 transition group-hover:text-purple-600"
                      />
                    </div>

                  </Link>
                </Reveal>
              ))}

            </div>
          </div>
        </section>

        {/* FEATURED JOBS */}
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">

            <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-purple-600">
                  HANDPICKED OPPORTUNITIES
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Featured positions.
                </h2>

                <p className="mt-3 text-sm text-slate-500">
                  Take a look at opportunities worth considering.
                </p>
              </div>

              <Link
                to="/jobs"
                className="inline-flex w-fit items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-purple-600"
              >
                View all positions <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">

              {jobs.map((job, index) => (
                <Reveal key={job.id} delay={index * 0.12}>
                  <article className="h-full min-w-0 rounded-2xl border border-purple-100 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-900/5 sm:p-6">

                    <div className="flex items-start justify-between gap-3">

                      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-700 to-indigo-700 text-xl font-black text-white sm:h-14 sm:w-14 sm:rounded-2xl sm:text-2xl">
                          {job.logo}
                        </div>

                        <div className="min-w-0">
                          <h3 className="break-words text-sm font-bold text-slate-950 sm:text-base">
                            {job.title}
                          </h3>
                          <p className="mt-1 truncate text-xs text-slate-500">
                            {job.company}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSave(job.id)}
                        aria-label={savedJobs.includes(job.id) ? "Unsave job" : "Save job"}
                        aria-pressed={savedJobs.includes(job.id)}
                        className={`shrink-0 rounded-lg p-2 transition ${
                          savedJobs.includes(job.id)
                            ? "bg-purple-100 text-purple-600"
                            : "bg-slate-50 text-slate-400 hover:text-purple-600"
                        }`}
                      >
                        <Bookmark
                          size={19}
                          fill={savedJobs.includes(job.id) ? "currentColor" : "none"}
                        />
                      </button>

                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">

                      <span className="flex max-w-full items-center gap-2 break-words rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">
                        <MapPin size={13} className="shrink-0" />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-xs text-purple-700">
                        <Clock size={13} className="shrink-0" />
                        {job.type}
                      </span>

                    </div>

                    <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-5 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">

                      <div>
                        <p className="text-xs text-slate-400">Monthly salary</p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                          {job.salary}
                        </p>
                      </div>

                      <Link
                        to="/login"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-xs font-bold text-white transition hover:brightness-110 min-[420px]:w-auto"
                      >
                        Apply now <ArrowRight size={15} />
                      </Link>

                    </div>

                  </article>
                </Reveal>
              ))}

            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="bg-[#f8f7fc] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-700 p-6 sm:p-10 lg:p-16">

            <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-20 h-72 w-72 rounded-full border border-white/10" />

            <Reveal className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

              <div className="max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-100">
                  YOUR FUTURE STARTS NOW
                </p>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Don't just find a job.
                  <span className="block text-purple-200">
                    Find your next move.
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-7 text-purple-100">
                  Create your free account and discover opportunities
                  that fit your ambitions.
                </p>
              </div>

              <Link
                to="/register"
                className="flex w-full items-center justify-center gap-3 whitespace-nowrap rounded-xl bg-white px-6 py-4 text-sm font-bold text-purple-700 transition hover:bg-purple-50 sm:w-fit sm:px-7"
              >
                Create free account <ArrowRight size={18} />
              </Link>

            </Reveal>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#080711] px-4 pb-8 pt-12 text-white sm:px-6 sm:pt-14 lg:px-8">

          <div className="mx-auto w-full max-w-7xl">

            <div className="grid grid-cols-1 gap-9 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-10">

              <div>
                <Link to="/home" className="text-2xl font-black tracking-tight">
                  JobFinder<span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">.</span>
                </Link>

                <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
                  Helping people discover meaningful opportunities
                  and build careers with purpose.
                </p>
              </div>

              <div>
                <h3 className="mb-5 text-sm font-bold">For job seekers</h3>
                <div className="space-y-4 text-sm text-slate-400">
                  <Link to="/jobs" className="block transition hover:text-purple-400">Browse jobs</Link>
                  <Link to="/register" className="block transition hover:text-purple-400">Create account</Link>
                  <Link to="/login" className="block transition hover:text-purple-400">Sign in</Link>
                </div>
              </div>

              <div>
                <h3 className="mb-5 text-sm font-bold">Explore</h3>
                <div className="space-y-4 text-sm text-slate-400">
                  <Link to="/jobs" className="block transition hover:text-purple-400">Categories</Link>
                  <Link to="/jobs" className="block transition hover:text-purple-400">Featured jobs</Link>
                </div>
              </div>

              <div>
                <h3 className="mb-5 text-sm font-bold">Get started</h3>
                <p className="text-sm leading-7 text-slate-400">
                  Take the next step in your career journey with JobFinder.
                </p>

                <Link
                  to="/register"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-purple-400 transition hover:text-pink-400"
                >
                  Join JobFinder <ArrowRight size={16} />
                </Link>
              </div>

            </div>

            <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-slate-500 sm:mt-14 sm:flex-row sm:justify-between">
              <p>© {new Date().getFullYear()} JobFinder. All rights reserved.</p>
              <p>Built to connect people with opportunities.</p>
            </div>

          </div>
        </footer>

      </main>
    </>
  );
}

export default Home;
