import axios from 'axios';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useParams, Link } from 'react-router-dom';
import { IoCaretBackSharp } from "react-icons/io5";
import { FiPlay, FiChevronRight } from "react-icons/fi";

function LecturePlayer() {
    const { courseId } = useParams();
    const [units, setUnits] = useState([]);
    const [selectedVideo, setSelectedVideo] = useState(null);

    useEffect(() => {
        fetchCourses();
    }, [courseId]);

    const fetchCourses = async () => {
        try {
            const res = await axios.get(`/olms-api/user/courses/course-id/${courseId}`);
            setUnits(res.data.units || []);
            if (res.data.units?.length > 0) {
                setSelectedVideo({
                    ...res.data.units[0],
                    embedUrl: getEmbedUrl(res.data.units[0].video)
                });
            }
        } catch (err) {
            toast.error("Error: " + (err.response?.data || err.message));
        }
    };

    const getEmbedUrl = (url) => {
        if (!url) return "";
        if (url.includes("youtu.be")) {
            const id = url.split("/").pop();
            return `https://www.youtube.com/embed/${id}`;
        }
        if (url.includes("watch?v=")) {
            const id = url.split("watch?v=")[1].split("&")[0];
            return `https://www.youtube.com/embed/${id}`;
        }
        return url;
    };

    const activeIndex = units.findIndex((u) => u._id === selectedVideo?._id);

    return (
        <div style={{height:"calc(100vh - 100px)"}} className="flex flex-col lg:flex-row w-full  lg:overflow-hidden bg-[#f8fafc]">
            
            {/* Main Player Area - Single-screen fit on desktop, smooth flow on mobile */}
            <main className="flex-1 p-3 sm:p-4 lg:p-6 flex flex-col justify-center min-h-0 lg:overflow-hidden">
                <div className="max-w-4xl w-full mx-auto flex flex-col min-h-0">
                    {/* Breadcrumbs / Back button */}
                    <div className="flex items-center gap-3 mb-3 sm:mb-4 shrink-0">
                        <Link 
                            to="/student" 
                            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white shadow-xs border border-slate-200/80 text-[#1e293b] hover:bg-[#2563eb] hover:text-white transition-all shrink-0"
                        >
                            <IoCaretBackSharp />
                        </Link>
                        <div className="min-w-0">
                            <p className="text-[10px] sm:text-[11px] font-bold text-[#2563eb] uppercase tracking-wider">
                                {activeIndex >= 0 ? `Lecture ${activeIndex + 1}` : "Introduction"}
                            </p>
                            <h2 className="text-base sm:text-lg lg:text-xl font-bold text-[#1e293b] truncate">
                                {selectedVideo?.unitTitle || "Select a Lesson"}
                            </h2>
                        </div>
                    </div>

                    {selectedVideo ? (
                        <div className="relative w-full pt-[56.25%] bg-slate-900 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl border border-slate-200/70 shrink-0">
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src={selectedVideo.embedUrl}
                                title={selectedVideo.unitTitle}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-60 sm:h-72 bg-white rounded-xl sm:rounded-2xl border border-slate-200/70 text-slate-400 px-4 text-center">
                            <FiPlay size={36} className="mb-3 opacity-30" />
                            <p className="text-sm font-medium">Select a lesson from the curriculum to begin</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Sidebar - Only Course Content scrolls */}
            <aside className="w-full lg:w-[400px] bg-white border-t lg:border-t-0 lg:border-l border-slate-200/80 flex flex-col h-[360px] sm:h-[420px] lg:h-full shrink-0 min-h-0 overflow-hidden">
                <div className="p-4 sm:p-5 border-b border-slate-100 bg-[#f8fafc] shrink-0">
                    <h3 className="font-extrabold text-sm sm:text-base text-[#1e293b] flex items-center justify-between gap-2">
                        <span>Course Content</span>
                        <span className="bg-blue-50 text-[#2563eb] border border-blue-100 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                            {units.length} Lessons
                        </span>
                    </h3>
                </div>

                <div className="flex-1 overflow-y-auto p-3 sm:p-3.5 space-y-2 min-h-0">
                    {units.map((unit, index) => {
                        const isActive = selectedVideo?._id === unit._id;
                        return (
                            <button
                                key={unit._id}
                                onClick={() => setSelectedVideo({ ...unit, embedUrl: getEmbedUrl(unit.video) })}
                                className={`w-full flex items-center gap-3 sm:gap-3.5 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl text-left transition-all group ${
                                    isActive 
                                    ? "bg-[#2563eb] text-white shadow-md shadow-blue-600/20" 
                                    : "bg-white hover:bg-[#f8fafc] border border-slate-100 hover:border-slate-200"
                                }`}
                            >
                                <div className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center text-xs font-bold ${
                                    isActive ? "bg-white/20 text-white" : "bg-[#f8fafc] text-[#1e293b] border border-slate-200/70"
                                }`}>
                                    {index + 1}
                                </div>
                                <div className="flex-grow min-w-0">
                                    <p className={`text-xs sm:text-sm font-bold truncate ${isActive ? "text-white" : "text-[#1e293b]"}`}>
                                        {unit.unitTitle}
                                    </p>
                                    <div className="flex items-center gap-1.5 mt-1">
                                        <FiPlay size={10} className={isActive ? "text-white/80" : "text-[#2563eb]"} />
                                        <span className={`text-[10px] uppercase tracking-wider font-semibold ${isActive ? "text-white/80" : "text-slate-400"}`}>
                                            Lecture {index + 1}
                                        </span>
                                    </div>
                                </div>
                                {!isActive && <FiChevronRight className="text-slate-300 group-hover:text-slate-500 shrink-0" />}
                            </button>
                        );
                    })}
                </div>
            </aside>
        </div>
    );
}

export default LecturePlayer;