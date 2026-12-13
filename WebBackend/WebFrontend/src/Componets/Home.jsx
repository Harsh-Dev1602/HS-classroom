import React, { useState } from 'react';
import bgImg from "../../public/BG_Img.png";
import { Link } from 'react-router-dom';
import {
  FiBookOpen,
  FiUsers,
  FiAward,
  FiClock,
  FiCode,
  FiTrendingUp,
  FiCpu,
  FiLayers,
  FiCheckCircle,
  FiChevronDown,
  FiArrowRight,
  FiPlayCircle,
} from 'react-icons/fi';
import Footer from './Footer';
import Review from './Review';

function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  const stats = [
    { label: "Active Learners", value: "12,500+", icon: <FiUsers className="w-5 h-5 text-[#2563eb]" /> },
    { label: "Structured Courses", value: "500+", icon: <FiBookOpen className="w-5 h-5 text-[#2563eb]" /> },
    { label: "Expert Instructors", value: "85+", icon: <FiAward className="w-5 h-5 text-[#2563eb]" /> },
    { label: "Completion Rate", value: "94%", icon: <FiTrendingUp className="w-5 h-5 text-[#2563eb]" /> },
  ];

  const categories = [
    {
      title: "Full-Stack Web Development",
      courses: "120+ Lessons",
      desc: "Master React, Node.js, Express, and modern databases with project-based modules.",
      icon: <FiCode className="w-6 h-6 text-[#2563eb]" />,
      badge: "Most Popular",
    },
    {
      title: "Data Structures & Algorithms",
      courses: "95+ Lessons",
      desc: "Build problem-solving speed with step-by-step visual breakdowns and coding drills.",
      icon: <FiCpu className="w-6 h-6 text-[#2563eb]" />,
      badge: "Career Track",
    },
    {
      title: "UI/UX & Product Design",
      courses: "70+ Lessons",
      desc: "Learn responsive layouts, design systems, and clean user workflows from scratch.",
      icon: <FiLayers className="w-6 h-6 text-[#2563eb]" />,
      badge: "Beginner Friendly",
    },
    {
      title: "Business & Digital Skills",
      courses: "80+ Lessons",
      desc: "Practical communication, analytics, and productivity workflows for modern teams.",
      icon: <FiTrendingUp className="w-6 h-6 text-[#2563eb]" />,
      badge: "New",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Create Your Free Account",
      desc: "Sign up in seconds as a student or instructor and access your personalized learning dashboard.",
    },
    {
      step: "02",
      title: "Pick a Structured Course",
      desc: "Browse unit-by-unit video lectures organized by topic, difficulty, and real-world outcomes.",
    },
    {
      step: "03",
      title: "Learn at Your Own Pace",
      desc: "Watch HD lessons, revisit any unit anytime, and track steady progress across devices.",
    },
  ];

  const faqs = [
    {
      q: "Is HS Classroom free to join?",
      a: "Yes. Creating a student account is completely free, giving you immediate access to your dashboard and starter courses.",
    },
    {
      q: "Can instructors publish their own courses and video units?",
      a: "Yes. Approved instructors get a dedicated Curriculum Builder to create courses, add YouTube video units, and organize lessons.",
    },
    {
      q: "Can I watch lessons on mobile and desktop?",
      a: "Yes. Every dashboard, lecture player, and course list is fully responsive across phones, tablets, and desktop screens.",
    },
    {
      q: "Are lessons organized in a step-by-step order?",
      a: "Every course is broken into numbered units and lectures so you can follow a clear sequence from fundamentals to advanced topics.",
    },
  ];

  return (
    <div className="bg-white font-sans text-[#1e293b]">
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 bg-gradient-to-r from-blue-50 to-transparent overflow-hidden">
        <div className="md:w-1/2 space-y-6 z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#2563eb] font-semibold tracking-wide uppercase text-xs">
            <FiPlayCircle size={14} /> Better Learning Future With Us
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
            Smart Study <span className="text-[#2563eb] font-medium">Where Knowledge Meets the Web</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-md leading-relaxed">
            Join thousands of learners improving their skills with structured video courses, expert instructors, and a distraction-free classroom.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/signup"
              className="bg-[#2563eb] text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition inline-flex items-center gap-2"
            >
              Get Started <FiArrowRight />
            </Link>
            <Link
              to="/login"
              className="bg-white text-[#1e293b] border border-slate-200 px-7 py-3.5 rounded-full font-semibold hover:bg-[#f8fafc] transition"
            >
              Sign In
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <FiCheckCircle className="text-[#2563eb]" /> Free Registration
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiCheckCircle className="text-[#2563eb]" /> Unit-by-Unit Video Player
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiCheckCircle className="text-[#2563eb]" /> 24/7 Anytime Access
            </span>
          </div>
        </div>
        
        <div className="md:w-1/2 mt-10 md:mt-0 relative">
          <img src={bgImg} className="z-10 relative w-full h-auto object-contain" alt="Hero" />
          <div className="absolute -top-10 -right-10 h-64 w-64 bg-blue-100 rounded-full filter blur-3xl opacity-50 -z-0"></div>
        </div>
      </section>

      {/* Platform Stats Strip */}
      <section className="px-6 md:px-20 -mt-4 relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#f8fafc] border border-slate-200/70 rounded-2xl p-5 flex items-center gap-4 shadow-xs"
            >
              <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="text-xl md:text-2xl font-black text-[#1e293b]">{item.value}</p>
                <p className="text-xs font-semibold text-slate-500">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
              Why Choose HS Classroom
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e293b] mt-2">
              Built for Focused, Practical Learning
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Tutors",
                desc: "Learn directly from experienced educators and developers who break complex topics into clear steps.",
                icon: "🎓",
                color: "bg-red-50 text-red-500",
              },
              {
                title: "Online Courses",
                desc: "Structured video units organized cleanly so you always know what to watch and practice next.",
                icon: "💻",
                color: "bg-blue-50 text-[#2563eb]",
              },
              {
                title: "Flexible Learning",
                desc: "Study on your schedule from mobile or desktop with instant access to every enrolled lesson.",
                icon: "⏰",
                color: "bg-emerald-50 text-emerald-600",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-8 border border-slate-200/70 bg-white rounded-2xl hover:shadow-xl hover:border-blue-100 transition duration-300"
              >
                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center text-2xl mb-5`}>
                  {feature.icon}
                </div>
                <h3 className="font-bold text-xl text-[#1e293b] mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Learning Tracks */}
      <section className="py-20 px-6 md:px-20 bg-[#f8fafc] border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
                Explore Categories
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e293b] mt-2">
                Popular Learning Tracks
              </h2>
            </div>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#2563eb] hover:underline"
            >
              Browse All Courses <FiArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-xs hover:shadow-lg transition-all flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                  {cat.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-bold text-lg text-[#1e293b]">{cat.title}</h3>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2563eb] border border-blue-100">
                      {cat.badge}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed mb-3">{cat.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                    <FiClock size={12} /> {cat.courses}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
              Simple Workflow
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e293b] mt-2">
              How HS Classroom Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((item, idx) => (
              <div
                key={idx}
                className="relative bg-[#f8fafc] rounded-2xl p-8 border border-slate-200/70"
              >
                <span className="inline-block text-xs font-black tracking-widest text-[#2563eb] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full mb-4">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#1e293b] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-6 md:mx-20 my-6 rounded-3xl bg-[#145da0] py-16 px-8 md:px-12 text-center text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Ready to start your learning journey?
          </h2>
          <p className="text-blue-100 mb-9 max-w-2xl mx-auto">
            Take the next step in your career with access to over 500+ premium courses and a global community of learners.
          </p>
          <Link
            to="/signup"
            className="bg-white text-[#2563eb] px-10 py-4 rounded-full font-bold hover:bg-slate-100 transition shadow-xl inline-block"
          >
            Create Free Account
          </Link>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-400 rounded-full opacity-20"></div>
      </section>

      {/* Student Reviews */}
      <Review />

      {/* FAQ Section */}
      <section className="py-20 px-6 md:px-20 bg-[#f8fafc] border-t border-slate-200/70">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
              Got Questions?
            </span>
            <h2 className="text-3xl font-extrabold text-[#1e293b] mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#1e293b] hover:bg-slate-50/70 transition-colors"
                  >
                    <span>{item.q}</span>
                    <FiChevronDown
                      className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#2563eb]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Home;