
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../pages/context/AuthContext';
import { jobs, categories } from '../data';
import { GlassSlabLogo } from './glass-slab-logo';

import {
  Briefcase,
  Search,
  Bell,
  LogOut,
  MapPin,
  Bookmark,
  BookmarkCheck,
  ArrowUpRight,
  Clock,
  Menu,
  X,
  FileText,
  SlidersHorizontal
} from 'lucide-react';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const storageId = user?.id || user?.email || 'guest';

  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('All Jobs');
  const [activeTab, setActiveTab] = useState('All Jobs');
  const [mobileMenu, setMobileMenu] = useState(false);

  const [savedJobs, setSavedJobs] = useState(() => {
    return JSON.parse(
      localStorage.getItem(`savedJobs_${storageId}`) || '[]'
    );
  });

  const [applications, setApplications] = useState(() => {
    return JSON.parse(
      localStorage.getItem(`applications_${storageId}`) || '[]'
    );
  });

  // SAVE OR UNSAVE JOB
  const toggleSave = (jobId) => {
    const updated = savedJobs.includes(jobId)
      ? savedJobs.filter(id => id !== jobId)
      : [...savedJobs, jobId];

    setSavedJobs(updated);

    localStorage.setItem(
      `savedJobs_${storageId}`,
      JSON.stringify(updated)
    );
  };

  // APPLY FOR JOB
  const applyJob = (jobId) => {
    if (applications.includes(jobId)) return;

    const updated = [...applications, jobId];

    setApplications(updated);

    localStorage.setItem(
      `applications_${storageId}`,
      JSON.stringify(updated)
    );
  };

  // LOGOUT
  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  // SCROLL TO JOBS
  const scrollToJobs = () => {
    document.getElementById('jobs-section')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  // FILTER JOBS
  const filteredJobs = jobs.filter(job => {
    const searchMatch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.category.toLowerCase().includes(search.toLowerCase());

    const locationMatch =
      job.location.toLowerCase().includes(location.toLowerCase());

    const categoryMatch =
      category === 'All Jobs' || job.category === category;

    const tabMatch =
      activeTab === 'All Jobs' ||
      (activeTab === 'Featured' && job.featured) ||
      (activeTab === 'Saved Jobs' && savedJobs.includes(job.id)) ||
      (activeTab === 'Applied Jobs' && applications.includes(job.id));

    return searchMatch && locationMatch && categoryMatch && tabMatch;
  });

  const featuredJobs = jobs.filter(job => job.featured);

  return (
    <div className="min-h-screen bg-[#f8f7fc]">

      {/* NAVBAR */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-purple-100 sticky top-0 z-40">

        <div className="max-w-[1500px] mx-auto px-5 lg:px-10 h-20 flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center gap-2">

            <GlassSlabLogo
              logo="/logo.svg"
              colors={[
                '#b126ff',
                '#ed3fae',
                '#5c50ed',
                '#b126ff'
              ]}
              style={{
                width: 55,
                height: 65,
                padding: 0
              }}
            />

            <h1 className="text-2xl font-extrabold text-[#171326]">
              Job<span className="gradient-text">Finder</span>
            </h1>

          </div>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center gap-8">

            <button
              onClick={() => setActiveTab('All Jobs')}
              className={`font-semibold transition ${
                activeTab === 'All Jobs'
                  ? 'text-[#b126ff]'
                  : 'text-[#77718b] hover:text-[#b126ff]'
              }`}
            >
              Dashboard
            </button>

            <button
              onClick={() => {
                setActiveTab('All Jobs');
                scrollToJobs();
              }}
              className="text-[#77718b] hover:text-[#b126ff] transition"
            >
              Find Jobs
            </button>

            <button
              onClick={() => {
                setActiveTab('Applied Jobs');
                scrollToJobs();
              }}
              className="text-[#77718b] hover:text-[#b126ff] transition"
            >
              My Applications
            </button>

          </div>

          {/* USER ACTIONS */}
          <div className="flex items-center gap-4">

            <button
              type="button"
              className="relative text-[#77718b] hover:text-[#b126ff] transition"
              title="Notifications"
            >
              <Bell size={22} />
            </button>

            <div className="hidden sm:flex items-center gap-3">

              <div className="w-10 h-10 bg-purple-100 text-[#b126ff] rounded-full flex items-center justify-center font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>

              <div>
                <p className="text-sm font-bold text-[#171326]">
                  {user?.name || 'User'}
                </p>

                <p className="text-xs text-[#77718b]">
                  Job Seeker
                </p>
              </div>

            </div>

            <button
              onClick={handleLogout}
              className="hidden sm:flex items-center gap-2 text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg transition"
            >
              <LogOut size={18} />
              Logout
            </button>

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden text-[#171326]"
              aria-label="Toggle menu"
            >
              {mobileMenu ? <X size={25} /> : <Menu size={25} />}
            </button>

          </div>

        </div>

        {/* MOBILE MENU */}
        {mobileMenu && (
          <div className="md:hidden border-t border-purple-100 bg-white p-5 space-y-4">

            <button
              onClick={() => {
                setActiveTab('All Jobs');
                setMobileMenu(false);
              }}
              className="block text-[#171326] hover:text-[#b126ff]"
            >
              Dashboard
            </button>

            <button
              onClick={() => {
                setActiveTab('Saved Jobs');
                setMobileMenu(false);
                scrollToJobs();
              }}
              className="block text-[#171326] hover:text-[#b126ff]"
            >
              Saved Jobs
            </button>

            <button
              onClick={() => {
                setActiveTab('Applied Jobs');
                setMobileMenu(false);
                scrollToJobs();
              }}
              className="block text-[#171326] hover:text-[#b126ff]"
            >
              My Applications
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-500"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>
        )}

      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-[1500px] mx-auto px-5 lg:px-10 py-10">

        {/* WELCOME SECTION */}
        <section className="bg-[#080711] rounded-3xl p-7 sm:p-12 text-white relative overflow-hidden">

          <div className="absolute w-80 h-80 bg-purple-600/30 rounded-full blur-3xl -right-20 -top-20" />
          <div className="absolute w-72 h-72 bg-pink-600/20 rounded-full blur-3xl -left-20 -bottom-40" />

          <div className="relative z-10 max-w-2xl">

            <span className="text-[#ed3fae] font-semibold text-sm tracking-wider">
              YOUR CAREER STARTS HERE
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold mt-4 leading-tight">
              Welcome back, {user?.name?.split(' ')[0] || 'User'}!
            </h2>

            <p className="text-slate-300 mt-5 text-base sm:text-lg leading-relaxed">
              Discover opportunities, connect with employers
              and take the next step in your career.
            </p>

            <button
              onClick={() => {
                setActiveTab('All Jobs');
                setCategory('All Jobs');
                scrollToJobs();
              }}
              className="mt-8 bg-gradient-to-r from-[#b126ff] via-[#ed3fae] to-[#5c50ed] hover:opacity-90 px-7 py-3.5 rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-purple-500/20"
            >
              Explore Jobs
              <ArrowUpRight size={19} />
            </button>

          </div>

          <Briefcase
            size={190}
            className="absolute right-16 bottom-[-30px] text-white/5 hidden lg:block"
          />

        </section>

        {/* STATS */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8">

          {[
            {
              title: 'Available Jobs',
              value: jobs.length,
              icon: Briefcase,
              color: 'bg-purple-100 text-[#b126ff]'
            },
            {
              title: 'My Applications',
              value: applications.length,
              icon: FileText,
              color: 'bg-pink-100 text-[#ed3fae]'
            },
            {
              title: 'Saved Jobs',
              value: savedJobs.length,
              icon: Bookmark,
              color: 'bg-indigo-100 text-[#5c50ed]'
            }
          ].map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-purple-100 shadow-sm flex justify-between items-center hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >
                <div>
                  <p className="text-[#77718b] text-sm font-medium">
                    {stat.title}
                  </p>

                  <h3 className="text-3xl font-extrabold text-[#171326] mt-2">
                    {stat.value}
                  </h3>
                </div>

                <div className={`p-4 rounded-xl ${stat.color}`}>
                  <Icon size={26} />
                </div>

              </div>
            );
          })}

        </section>

        {/* FEATURED JOBS */}
        <section className="mt-12">

          <div className="flex justify-between items-center mb-6">

            <div>
              <h2 className="text-2xl font-extrabold text-[#171326]">
                Featured Opportunities
              </h2>

              <p className="text-[#77718b] mt-1">
                Explore some of our highlighted jobs.
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            {featuredJobs.map(job => (
              <div
                key={job.id}
                className="bg-white p-6 rounded-2xl border border-purple-100 hover:shadow-xl hover:shadow-purple-900/5 hover:-translate-y-1 transition duration-300"
              >

                <div className="flex justify-between items-start">

                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-extrabold text-2xl ${job.color}`}>
                    {job.logo}
                  </div>

                  <button
                    onClick={() => toggleSave(job.id)}
                    title="Save job"
                    className="text-slate-400 hover:text-[#b126ff] transition"
                  >
                    {savedJobs.includes(job.id)
                      ? <BookmarkCheck size={23} className="text-[#b126ff]" />
                      : <Bookmark size={23} />
                    }
                  </button>

                </div>

                <h3 className="font-bold text-lg text-[#171326] mt-5">
                  {job.title}
                </h3>

                <p className="text-[#77718b] text-sm mt-1">
                  {job.company}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">

                  <span className="bg-purple-50 text-[#b126ff] px-3 py-1 rounded-full text-xs font-semibold">
                    {job.type}
                  </span>

                  <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs">
                    {job.level}
                  </span>

                </div>

                <div className="border-t border-purple-50 mt-5 pt-5 flex justify-between items-center">

                  <div>
                    <p className="font-bold text-[#171326]">
                      {job.salary}
                    </p>

                    <p className="text-xs text-[#77718b] mt-1">
                      <MapPin size={13} className="inline" /> {job.location}
                    </p>
                  </div>

                  <button
                    onClick={() => applyJob(job.id)}
                    disabled={applications.includes(job.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                      applications.includes(job.id)
                        ? 'bg-green-100 text-green-700 cursor-default'
                        : 'bg-gradient-to-r from-[#b126ff] to-[#ed3fae] hover:opacity-90 text-white'
                    }`}
                  >
                    {applications.includes(job.id) ? 'Applied' : 'Apply'}
                  </button>

                </div>

              </div>
            ))}

          </div>

        </section>

        {/* ALL JOBS */}
        <section id="jobs-section" className="mt-14 scroll-mt-28">

          <div className="mb-7">

            <h2 className="text-2xl font-extrabold text-[#171326]">
              Find Your Next Opportunity
            </h2>

            <p className="text-[#77718b] mt-2">
              Search and discover jobs that match your skills.
            </p>

          </div>

          {/* SEARCH */}
          <div className="bg-white border border-purple-100 p-4 rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">

            <div className="relative">

              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setActiveTab('All Jobs');
                }}
                placeholder="Job title or company..."
                className="w-full bg-[#f8f7fc] rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#b126ff]/20 focus:bg-white transition"
              />

            </div>

            <div className="relative">

              <MapPin
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />

              <input
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setActiveTab('All Jobs');
                }}
                placeholder="Location..."
                className="w-full bg-[#f8f7fc] rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#b126ff]/20 focus:bg-white transition"
              />

            </div>

            <div className="relative">

              <SlidersHorizontal
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={19}
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#f8f7fc] rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#b126ff]/20 focus:bg-white appearance-none transition"
              >
                {categories.map(item => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

            </div>

          </div>

          {/* FILTER TABS */}
          <div className="flex gap-3 overflow-x-auto py-6">

            {['All Jobs', 'Featured', 'Saved Jobs', 'Applied Jobs'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap px-5 py-2.5 rounded-xl font-semibold text-sm transition ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-[#b126ff] to-[#ed3fae] text-white shadow-lg shadow-purple-500/20'
                    : 'bg-white border border-purple-100 text-[#77718b] hover:border-[#b126ff] hover:text-[#b126ff]'
                }`}
              >
                {tab}
              </button>
            ))}

          </div>

          {/* JOB RESULTS */}
          <div className="space-y-4">

            {filteredJobs.length > 0 ? (

              filteredJobs.map(job => (

                <div
                  key={job.id}
                  className="bg-white border border-purple-100 rounded-2xl p-5 sm:p-6 hover:shadow-lg hover:shadow-purple-900/5 transition"
                >

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

                    <div className="flex gap-4">

                      <div className={`w-14 h-14 shrink-0 rounded-xl flex items-center justify-center font-extrabold text-2xl ${job.color}`}>
                        {job.logo}
                      </div>

                      <div>

                        <h3 className="font-bold text-lg text-[#171326]">
                          {job.title}
                        </h3>

                        <p className="text-[#77718b] text-sm mt-1">
                          {job.company}
                        </p>

                        <div className="flex flex-wrap gap-3 mt-3 text-xs text-[#77718b]">

                          <span>
                            <MapPin size={14} className="inline" /> {job.location}
                          </span>

                          <span>
                            <Clock size={14} className="inline" /> {job.posted}
                          </span>

                        </div>

                      </div>

                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">

                      <div>
                        <p className="font-bold text-[#171326]">
                          {job.salary}
                        </p>

                        <p className="text-xs text-[#77718b]">
                          {job.type} · {job.level}
                        </p>
                      </div>

                      <button
                        onClick={() => toggleSave(job.id)}
                        title="Save job"
                        className="p-3 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#77718b] hover:text-[#b126ff] transition"
                      >
                        {savedJobs.includes(job.id)
                          ? <BookmarkCheck size={20} className="text-[#b126ff]" />
                          : <Bookmark size={20} />
                        }
                      </button>

                      <button
                        onClick={() => applyJob(job.id)}
                        disabled={applications.includes(job.id)}
                        className={`px-5 py-3 rounded-xl text-sm font-bold transition ${
                          applications.includes(job.id)
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gradient-to-r from-[#b126ff] to-[#ed3fae] hover:opacity-90 text-white'
                        }`}
                      >
                        {applications.includes(job.id) ? 'Applied' : 'Apply Now'}
                      </button>

                    </div>

                  </div>

                  <p className="text-[#77718b] text-sm mt-5 border-t border-purple-50 pt-4">
                    {job.description}
                  </p>

                </div>

              ))

            ) : (

              <div className="bg-white border border-purple-100 rounded-2xl p-12 text-center">

                <Search size={45} className="mx-auto text-purple-200" />

                <h3 className="text-xl font-bold mt-4 text-[#171326]">
                  No Jobs Found
                </h3>

                <p className="text-[#77718b] mt-2">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={() => {
                    setSearch('');
                    setLocation('');
                    setCategory('All Jobs');
                    setActiveTab('All Jobs');
                  }}
                  className="mt-5 text-[#b126ff] font-semibold hover:text-[#ed3fae] transition"
                >
                  Clear Filters
                </button>

              </div>

            )}

          </div>

        </section>

        {/* FOOTER */}
        <footer className="border-t border-purple-100 mt-16 pt-8 pb-5 text-center">

          <div className="flex justify-center items-center gap-2">

            <GlassSlabLogo
              logo="/logo.svg"
              colors={[
                '#b126ff',
                '#ed3fae',
                '#5c50ed'
              ]}
              style={{
                width: 45,
                height: 50,
                padding: 0
              }}
            />

            <h3 className="font-bold text-xl text-[#171326]">
              Job<span className="gradient-text">Finder</span>
            </h3>

          </div>

          <p className="text-sm text-[#77718b] mt-2">
            Connecting talent with opportunities.
          </p>

          <p className="text-xs text-[#77718b] mt-4">
            © {new Date().getFullYear()} JobFinder. All rights reserved.
          </p>

        </footer>

      </main>

    </div>
  );
}

export default Dashboard;
