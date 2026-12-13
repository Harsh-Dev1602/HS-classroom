import React, { useEffect, useState } from 'react';
import { useAuth } from '../../Context/AuthProvider';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FiBook, FiUsers, FiVideo, FiPlusCircle, FiBarChart2 } from 'react-icons/fi';

function InstructorDashboard() {
  const [authUser] = useAuth();
  const [courses, setCourses] = useState([]);
  const [totalUnits, setTotalUnits] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("/olms-api/user/courses/all-course");
      const courseList = Array.isArray(res.data) ? res.data : [];
      setCourses(courseList);
      if (courseList.length === 0) {
        setTotalUnits(0);
      }
    } catch (err) {
      toast.error("Error fetching courses: " + (err.response?.data?.message || err.response?.data || err.message));
    }
  };

  const fetchUnitCount = async () => {
    try {
      let unitCount = 0;
      for (const course of courses) {
        const res = await axios.get(`/olms-api/user/courses/course-id/${course._id}`);
        unitCount += res.data.units?.length || 0;
      }
      setTotalUnits(unitCount);
    } catch (err) {
      toast.error("Error fetching units: " + (err.response?.data?.message || err.response?.data || err.message));
    }
  };

  const fetchTotalStudents = async () => {
    try {
      const res = await axios.get("/olms-api/user/all-users");
      const usersList = Array.isArray(res.data) ? res.data : res.data.users || [];
      setTotalStudents(usersList.length);
    } catch {
      setTotalStudents(0);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchTotalStudents();
  }, [authUser]);

  useEffect(() => {
    if (courses.length > 0) {
      fetchUnitCount();
    }
  }, [courses]);

  const statCards = [
    {
      label: "Active Courses",
      value: courses.length,
      icon: <FiBook className="w-6 h-6 text-[#2563eb]" />,
      badgeClass: "bg-blue-50 text-[#2563eb] border-blue-100",
    },
    {
      label: "Total Students",
      value: totalStudents,
      icon: <FiUsers className="w-6 h-6 text-[#2563eb]" />,
      badgeClass: "bg-blue-50 text-[#2563eb] border-blue-100",
    },
    {
      label: "Total Lectures",
      value: totalUnits,
      icon: <FiVideo className="w-6 h-6 text-[#2563eb]" />,
      badgeClass: "bg-blue-50 text-[#2563eb] border-blue-100",
    },
  ];

  return (
    <div className="p-6 md:p-10 bg-[#f8fafc] min-h-screen text-[#1e293b]">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
            Instructor Workspace
          </span>
          <h1 className="text-3xl font-extrabold text-[#1e293b] mt-1">
            Instructor <span className="text-[#2563eb]">Portal</span>
          </h1>
          <p className="text-slate-500 mt-1 text-sm sm:text-base">
            Welcome back, <span className="font-semibold text-[#1e293b]">{authUser?.user?.fullname || "Instructor"}</span>. Here is what is happening with your courses.
          </p>
        </div>
        <Link
          to="/instructor/create-course"
          className="inline-flex items-center justify-center gap-2 bg-[#2563eb] hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-lg shadow-blue-600/20 shrink-0"
        >
          <FiPlusCircle /> Create New Course
        </Link>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {statCards.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white p-7 md:p-8 rounded-[2rem] border border-slate-200/70 shadow-xs hover:shadow-md transition-all group"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              {stat.icon}
            </div>
            <h3 className="text-3xl font-black text-[#1e293b]">{stat.value}</h3>
            <p className="text-slate-500 font-semibold text-xs uppercase tracking-wider mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions & Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Manage Content Card (Light Theme) */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200/70 shadow-xl shadow-blue-900/5 relative overflow-hidden">
          <div className="relative z-10">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-[#2563eb] border border-blue-100 mb-3">
              Curriculum Hub
            </span>
            <h2 className="text-2xl font-extrabold text-[#1e293b] mb-3">Content Management</h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-md">
              Keep your curriculum up to date. Add new units, edit descriptions, or organize your lectures to improve student engagement.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link
                to="/instructor/my-courses"
                className="bg-[#2563eb] hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors shadow-md shadow-blue-600/15"
              >
                Manage Courses
              </Link>
            </div>
          </div>
          <FiBarChart2 className="absolute -bottom-6 -right-6 text-blue-600/[0.06] text-[12rem] rotate-12 pointer-events-none" />
        </div>

        {/* Recent Activity / Status Card */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200/70 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#1e293b] mb-6">Recent Status</h2>
            <div className="space-y-5">
              <div className="flex items-center gap-3.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0"></span>
                <p className="text-sm text-slate-600 font-medium">All course systems are operational</p>
              </div>
              <div className="flex items-center gap-3.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb] shrink-0"></span>
                <p className="text-sm text-slate-600 font-medium">
                  {totalStudents} registered {totalStudents === 1 ? "learner" : "learners"} in the platform
                </p>
              </div>
              <div className="flex items-center gap-3.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></span>
                <p className="text-sm text-slate-400 font-medium italic">No pending assignments to grade</p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-[#f8fafc] rounded-2xl border border-slate-200/70">
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              <strong className="text-[#2563eb]">Tip:</strong> Courses with at least 5 units and clear thumbnails see higher student retention.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InstructorDashboard;