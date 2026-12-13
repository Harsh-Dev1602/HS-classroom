import React, { useEffect } from 'react';
import { FiAlertTriangle, FiCheckCircle, FiInfo, FiX } from 'react-icons/fi';

const SideAlertDrawer = ({
  open,
  onClose,
  onConfirm,
  badge = "Action Required",
  title = "Confirm Changes",
  description = "Review this update before applying it to your workspace.",
  confirmLabel = "Apply",
  cancelLabel = "Dismiss",
  variant = "primary", // 'primary' | 'danger' | 'success'
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const styles = {
    primary: {
      bar: "bg-[#2563eb]",
      pill: "bg-blue-50 text-[#2563eb] border-blue-100",
      btn: "bg-[#2563eb] hover:bg-blue-700 text-white",
      icon: <FiInfo className="w-4 h-4 text-[#2563eb]" />,
    },
    danger: {
      bar: "bg-red-600",
      pill: "bg-red-50 text-red-600 border-red-100",
      btn: "bg-red-600 hover:bg-red-700 text-white",
      icon: <FiAlertTriangle className="w-4 h-4 text-red-600" />,
    },
    success: {
      bar: "bg-emerald-600",
      pill: "bg-emerald-50 text-emerald-700 border-emerald-100",
      btn: "bg-emerald-600 hover:bg-emerald-700 text-white",
      icon: <FiCheckCircle className="w-4 h-4 text-emerald-600" />,
    },
  };

  const active = styles[variant] || styles.primary;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/30 backdrop-blur-[2px] transition-opacity"
      />

      {/* Centered Compact Alert Card */}
      <aside className="relative z-10 w-full max-w-sm h-auto bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden flex flex-col justify-between animate__animated animate__zoomIn animate__faster">
        {/* Top Accent Strip */}
        <div>
          <div className={`h-1.5 w-full ${active.bar}`} />

          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${active.pill}`}
              >
                {active.icon}
                {badge}
              </span>

              <button
                onClick={onClose}
                aria-label="Close alert panel"
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <h2 className="mt-4 text-lg font-bold text-[#1e293b] tracking-tight">
              {title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Compact Action Bar */}
        <div className="px-5 py-3.5 bg-[#f8fafc] border-t border-slate-200/70 flex items-center gap-2.5">
          {cancelLabel && (
            <button
              onClick={onClose}
              className="flex-1 py-2 px-3.5 text-sm font-semibold text-[#1e293b] bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors"
            >
              {cancelLabel}
            </button>
          )}
          <button
            onClick={() => {
              onConfirm?.();
              onClose?.();
            }}
            className={`flex-1 py-2 px-3.5 text-sm font-semibold rounded-xl shadow-sm transition-colors ${active.btn}`}
          >
            {confirmLabel}
          </button>
        </div>
      </aside>
    </div>
  );
};

export default SideAlertDrawer;