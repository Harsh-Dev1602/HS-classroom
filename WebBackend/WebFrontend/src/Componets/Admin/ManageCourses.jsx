import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Link } from 'react-router-dom';
import {
  FiBook,
  FiUsers,
  FiLayers,
  FiActivity,
  FiExternalLink,
  FiSearch,
  FiDownload,
  FiPlayCircle,
} from 'react-icons/fi';

function ManageCourses() {
  const [courses, setCourses] = useState([]);
  const [studentCount, setStudentCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchCourses();
    fetchStudentsCount();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/olms-api/user/courses/all-course');
      setCourses(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      toast.error('Error fetching courses: ' + (err.response?.data?.message || err.response?.data || err.message));
    } finally {
      setLoading(false);
    }
  };

  const fetchStudentsCount = async () => {
    try {
      const res = await axios.get('/olms-api/admin/users');
      const list = Array.isArray(res.data) ? res.data : res.data.users || [];
      setStudentCount(list.length);
    } catch {
      setStudentCount(0);
    }
  };

  const totalUnits = courses.reduce(
    (sum, course) => sum + (Array.isArray(course.units) ? course.units.length : 0),
    0
  );

  const coursesWithUnits = courses.filter(
    (c) => Array.isArray(c.units) && c.units.length > 0
  ).length;

  const publishReadiness =
    courses.length > 0 ? `${Math.round((coursesWithUnits / courses.length) * 100)}%` : '0%';

  const filteredCourses = courses.filter((course) => {
    const q = searchQuery.toLowerCase();
    return (
      course.title?.toLowerCase().includes(q) ||
      course.description?.toLowerCase().includes(q)
    );
  });

  const handleExportCsv = () => {
    if (courses.length === 0) {
      toast.error('No courses available to export');
      return;
    }

    const headers = ['ID', 'Title', 'Description', 'Units Count', 'Created At'];
    const rows = courses.map((c) => [
      `"${c._id || ''}"`,
      `"${(c.title || '').replace(/"/g, '""')}"`,
      `"${(c.description || '').replace(/"/g, '""')}"`,
      Array.isArray(c.units) ? c.units.length : 0,
      `"${c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-IN') : ''}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'hs-classroom-courses.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Course directory exported');
  };

  const stats = [
    {
      label: 'Total Courses',
      value: courses.length,
      icon: <FiBook className="w-5 h-5 text-[#2563eb]" />,
    },
    {
      label: 'Registered Users',
      value: studentCount,
      icon: <FiUsers className="w-5 h-5 text-[#2563eb]" />,
    },
    {
      label: 'Total Units',
      value: totalUnits,
      icon: <FiLayers className="w-5 h-5 text-[#2563eb]" />,
    },
    {
      label: 'Active Readiness',
      value: publishReadiness,
      icon: <FiActivity className="w-5 h-5 text-[#2563eb]" />,
    },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-[#f8fafc] min-h-screen text-[#1e293b]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
            Curriculum Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1e293b] tracking-tight mt-1">
            Executive Overview
          </h1>
          <p className="text-slate-500 mt-1 text-xs sm:text-sm font-medium">
            Monitoring platform-wide course metrics, lessons, and content distribution.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 bg-white hover:bg-blue-50/50 text-[#1e293b] border border-slate-200/80 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold shadow-xs transition-all self-start sm:self-auto shrink-0"
        >
          <FiDownload className="text-[#2563eb]" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-200/70 shadow-xs flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
              {stat.icon}
            </div>
            <div className="min-w-0">
              <p className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider truncate">
                {stat.label}
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-[#1e293b] mt-0.5">
                {stat.value}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/70 shadow-xs mb-6 flex items-center gap-3">
        <FiSearch className="text-slate-400 shrink-0" size={18} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search courses by title or description..."
          className="w-full bg-transparent outline-none text-sm text-[#1e293b] placeholder:text-slate-400"
        />
        {searchQuery && (
          <span className="text-xs font-bold text-[#2563eb] shrink-0">
            {filteredCourses.length} found
          </span>
        )}
      </div>

      {/* Courses Directory Section */}
      <div className="bg-white rounded-2xl sm:rounded-[2.5rem] border border-slate-200/80 shadow-xl shadow-blue-900/5 overflow-hidden">
        <div className="p-5 sm:p-8 border-b border-slate-100 flex flex-wrap justify-between items-center gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1e293b]">
              Master Course Directory
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Showing {filteredCourses.length} of {courses.length} courses
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-blue-50 text-[#2563eb] border border-blue-100 text-xs font-bold">
            {totalUnits} Total Lessons
          </span>
        </div>

        {loading ? (
          <div className="p-16 sm:p-20 flex flex-col items-center justify-center space-y-4">
            <div className="w-11 h-11 border-4 border-[#2563eb] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-400 font-bold text-sm animate-pulse">
              Syncing Database...
            </p>
          </div>
        ) : filteredCourses.length > 0 ? (
          <>
            {/* Mobile Card View (< md) */}
            <div className="md:hidden divide-y divide-slate-100 p-4 space-y-4">
              {filteredCourses.map((course) => {
                const unitCount = Array.isArray(course.units) ? course.units.length : 0;
                return (
                  <div
                    key={course._id}
                    className="pt-4 first:pt-0 flex flex-col gap-3"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-16 h-12 rounded-xl bg-[#f8fafc] border border-slate-200/70 overflow-hidden shrink-0">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm text-[#1e293b] truncate">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                          {course.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase">
                          Published
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                          <FiPlayCircle size={12} className="text-[#2563eb]" />
                          {unitCount} {unitCount === 1 ? 'Unit' : 'Units'}
                        </span>
                      </div>

                      <Link
                        to={`/course/${course._id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#f8fafc] hover:bg-[#2563eb] text-[#1e293b] hover:text-white border border-slate-200/70 text-xs font-bold transition-colors"
                      >
                        <span>Open</span>
                        <FiExternalLink size={13} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Table View (>= md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#f8fafc] border-b border-slate-200/70">
                    <th className="p-5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Course Title
                    </th>
                    <th className="p-5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Description Preview
                    </th>
                    <th className="p-5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Lessons
                    </th>
                    <th className="p-5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="p-5 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">
                      Open
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCourses.map((course) => {
                    const unitCount = Array.isArray(course.units) ? course.units.length : 0;
                    return (
                      <tr
                        key={course._id}
                        className="hover:bg-[#f8fafc]/80 transition-colors group"
                      >
                        <td className="p-5">
                          <div className="flex items-center gap-3.5">
                            <div className="w-12 h-9 rounded-xl bg-[#f8fafc] border border-slate-200/70 overflow-hidden shrink-0">
                              <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="font-bold text-sm text-[#1e293b] group-hover:text-[#2563eb] transition-colors">
                              {course.title}
                            </span>
                          </div>
                        </td>
                        <td className="p-5">
                          <p className="text-sm text-slate-500 line-clamp-1 max-w-xs">
                            {course.description}
                          </p>
                        </td>
                        <td className="p-5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-[#2563eb] border border-blue-100 text-xs font-bold">
                            <FiPlayCircle size={12} />
                            {unitCount}
                          </span>
                        </td>
                        <td className="p-5">
                          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase">
                            Published
                          </span>
                        </td>
                        <td className="p-5 text-center">
                          <Link
                            to={`/course/${course._id}`}
                            className="inline-flex p-2 text-slate-400 hover:text-[#2563eb] hover:bg-blue-50 rounded-xl transition-all"
                            title="View Course"
                          >
                            <FiExternalLink size={18} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="text-center py-16 sm:py-20 px-4">
            <div className="flex flex-col items-center">
              <FiBook size={40} className="text-slate-300 mb-2" />
              <p className="text-slate-500 font-bold text-sm">
                {searchQuery ? 'No matching courses found' : 'No courses live in the system'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageCourses;