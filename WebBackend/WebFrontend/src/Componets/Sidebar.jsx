import { Link, useLocation } from 'react-router-dom';
import { MdDashboardCustomize } from "react-icons/md";
import { IoBookmarksOutline } from "react-icons/io5";
import { IoIosCreate } from "react-icons/io";
import { HiUserGroup } from "react-icons/hi";
import { useAuth } from '../Context/AuthProvider';

function Sidebar() {
    const [authUser] = useAuth();
    const location = useLocation();

    const adminItems = [
        { id: 0, label: "Dashboard", icon: <MdDashboardCustomize />, path: "/admin-dashboard" },
        { id: 1, label: "Manage Courses", icon: <IoBookmarksOutline />, path: "/admin-dashboard/manage-courses" },
        { id: 2, label: "Manage Users", icon: <HiUserGroup />, path: "/admin/users" },
    ];

    const menuConfig = {
        "@dmin": adminItems,
        admin: adminItems,
        instructor: [
            { id: 0, label: "Dashboard", icon: <MdDashboardCustomize />, path: "/instructor" },
            { id: 1, label: "My Courses", icon: <IoBookmarksOutline />, path: "/instructor/my-courses" },
            { id: 2, label: "Create Course", icon: <IoIosCreate />, path: "/instructor/create-course" },
        ],
    };

    const items = menuConfig[authUser?.user?.role] || [];

    if (items.length === 0) return null;

    return (
        <>
            {/* Desktop Vertical Sidebar */}
            <aside className="hidden md:flex h-screen flex-col p-6 bg-white border-r border-slate-200/80">
                <nav className="grow space-y-2">
                    {items.map((item) => {
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.id}
                                to={item.path}
                                className={`flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 group ${
                                    isActive
                                        ? "bg-[#2563eb] text-white shadow-lg shadow-blue-600/20"
                                        : "hover:bg-[#f8fafc] text-[#1e293b] hover:text-[#2563eb]"
                                }`}
                            >
                                <div
                                    className={`p-2 rounded-xl text-xl transition-all ${
                                        isActive
                                            ? "bg-white/20 text-white"
                                            : "bg-[#f8fafc] border border-slate-200/70 text-slate-500 group-hover:text-[#2563eb] group-hover:border-blue-100"
                                    }`}
                                >
                                    {item.icon}
                                </div>
                                <span className="font-bold text-sm">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* Mobile Fixed Bottom Navbar */}
            <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-6px_24px_rgba(15,23,42,0.06)] px-2 py-2">
                <div className="flex items-center justify-around gap-1 max-w-md mx-auto">
                    {items.map((item) => {
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.id}
                                to={item.path}
                                className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-2xl transition-all duration-200 ${
                                    isActive
                                        ? "bg-[#2563eb] text-white shadow-md shadow-blue-600/20"
                                        : "text-slate-500 hover:bg-[#f8fafc] hover:text-[#2563eb]"
                                }`}
                            >
                                <span className="text-xl leading-none">{item.icon}</span>
                                <span className="text-[11px] font-bold truncate max-w-[92px]">
                                    {item.label}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}

export default Sidebar;