import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useParams } from 'react-router-dom';
import { RiDeleteBinLine } from "react-icons/ri";
import { IoCaretBackSharp } from "react-icons/io5";
import { FiVideo, FiType, FiPlusCircle, FiList } from "react-icons/fi";
import SideAlertDrawer from '../SideAlertDrawer.jsx';

function AddUnit() {
  const { courseId } = useParams();
  const [course, setCourse] = useState({});
  const [units, setUnits] = useState([]);
  const [unitToDelete, setUnitToDelete] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, [courseId]);

  const fetchCourses = async () => {
    try {
      const res = await axios.get(`/olms-api/user/courses/course-id/${courseId}`);
      setCourse(res.data);
      setUnits(res.data.units || []);
    } catch (err) {
      toast.error("Error fetching course data: " + (err.response?.data || err.message));
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    const unitData = {
      unitTitle: data.title,
      video: data.video,
    };
    try {
      await axios.post(`/olms-api/user/courses/course-unit/${courseId}/unit`, unitData);
      toast.success("Unit added to curriculum!");
      fetchCourses();
    } catch (error) {
      toast.error("Failed to add unit: " + (error.response?.data?.error || error.message));
    }
  };

  useEffect(() => {
    if (isSubmitSuccessful) reset();
  }, [isSubmitSuccessful, reset]);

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
    return "";
  };

  const confirmDeleteUnit = async () => {
    if (!unitToDelete) return;
    try {
      await axios.delete(`/olms-api/user/courses/delete-unit/${courseId}/unit/${unitToDelete._id}`);
      toast.success("Unit removed");
      fetchCourses();
    } catch (err) {
      toast.error(err.response?.data || err.message);
    } finally {
      setUnitToDelete(null);
    }
  };

  return (
    <div style={{maxHeight:"calc(100vh - 100px)"}} className="p-6 md:p-8 bg-[#f8fafc] lg:overflow-hidden flex flex-col animate__animated animate__fadeIn">
      {/* Navigation Header */}
      <div className="flex items-center gap-4 mb-6 shrink-0">
        <Link 
          to="/instructor/my-courses" 
          className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-200/70 hover:bg-[#2563eb] hover:text-white transition-all text-[#1e293b]"
        >
          <IoCaretBackSharp size={24} />
        </Link>
        <div>
          <h2 className="text-2xl font-black text-[#1e293b]">{course.title}</h2>
          <p className="text-xs font-bold text-[#2563eb] uppercase tracking-widest mt-1">Curriculum Builder</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start flex-1 min-h-0">
        
        {/* Left Column: Curriculum Builder Box (stopped / pinned in place) */}
        <div className="lg:col-span-5 lg:sticky lg:top-6">
          <div className="bg-white rounded-[2rem] p-8 border border-slate-200/70 shadow-xl shadow-blue-900/5 overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-blue-50 text-[#2563eb] rounded-xl">
                <FiPlusCircle size={18} />
              </div>
              <h3 className="font-bold text-[#1e293b]">Add New Lesson</h3>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="flex flex-col">
                <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-2 flex items-center gap-2">
                  <FiType /> Lesson Title
                </label>
                <input 
                  {...register("title", { required: true })} 
                  placeholder="e.g. Introduction to Hooks" 
                  className="bg-[#f8fafc] text-[#1e293b] border border-slate-200/80 outline-none focus:border-[#2563eb] focus:bg-white transition-all rounded-xl p-3 text-sm" 
                />
                {errors.title && <span className="text-[10px] text-red-500 font-bold mt-1">Title is required</span>}
              </div>

              <div className="flex flex-col">
                <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-2 flex items-center gap-2">
                  <FiVideo /> Video Link (YouTube)
                </label>
                <input 
                  {...register("video", { required: true })} 
                  placeholder="https://youtube.com/..." 
                  className="bg-[#f8fafc] text-[#1e293b] border border-slate-200/80 outline-none focus:border-[#2563eb] focus:bg-white transition-all rounded-xl p-3 text-sm" 
                />
                {errors.video && <span className="text-[10px] text-red-500 font-bold mt-1">Video link is required</span>}
              </div>

              <button 
                disabled={isSubmitting}
                className="w-full bg-[#1e293b] text-white font-bold py-4 rounded-xl mt-4 hover:bg-[#2563eb] transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/10 disabled:opacity-60"
              >
                {isSubmitting ? "Processing..." : "Add to Curriculum"}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Scrollable Course Content */}
        <div className="lg:col-span-7 lg:h-full flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-4 px-2 shrink-0">
            <h3 className="font-bold text-[#1e293b] flex items-center gap-2">
              <FiList className="text-[#2563eb]" /> Course Content 
              <span className="text-xs bg-blue-50 text-[#2563eb] font-semibold px-2.5 py-0.5 rounded-full">
                {units.length} Units
              </span>
            </h3>
          </div>

          <div className="lg:flex-1 lg:overflow-y-auto pr-2 space-y-4">
            {units.length > 0 ? (
              units.map((unit, index) => (
                <div 
                  key={unit._id} 
                  className="group bg-white rounded-2xl p-4 border border-slate-200/70 shadow-sm hover:shadow-md transition-all flex items-center gap-4"
                >
                  {/* Video Preview Small */}
                  <div className="relative w-32 h-20 flex-shrink-0 bg-[#f8fafc] rounded-xl overflow-hidden border border-slate-100">
                    <iframe
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      src={getEmbedUrl(unit.video)} 
                      title="preview"
                    />
                    <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition-colors" />
                  </div>

                  {/* Unit Info */}
                  <div className="flex-grow min-w-0">
                    <span className="text-[10px] font-black text-[#2563eb] uppercase tracking-wider">
                      Lesson {index + 1}
                    </span>
                    <h4 className="font-bold text-[#1e293b] truncate pr-4">{unit.unitTitle}</h4>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Added {new Date(unit.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                    </p>
                  </div>

                  {/* Delete Action */}
                  <button 
                    onClick={() => setUnitToDelete(unit)} 
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all mr-2 shadow-sm shrink-0"
                  >
                    <RiDeleteBinLine size={18} />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200">
                <FiVideo className="mx-auto text-slate-300 text-4xl mb-4" />
                <p className="text-slate-400 font-medium text-sm">No lessons added to this course yet.</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Alert Card for Unit Delete Confirmation */}
      <SideAlertDrawer
        open={Boolean(unitToDelete)}
        onClose={() => setUnitToDelete(null)}
        onConfirm={confirmDeleteUnit}
        variant="danger"
        badge="Remove Lesson"
        title={`Delete "${unitToDelete?.unitTitle || 'Lesson'}"?`}
        description="This lesson and its video link will be removed from the course curriculum."
        confirmLabel="Yes, Delete"
        cancelLabel="Cancel"
      />
    </div>
  );
}

export default AddUnit;