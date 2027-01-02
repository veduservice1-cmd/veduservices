import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Search,
  Menu,
  X,
  ArrowUpRight,
  Moon,
  Sun,
  MapPin,
} from "lucide-react";
import { courseStreams } from "../data/coursesData";

const LOCATION_URL =
  "https://www.google.co.in/maps/place/V+Education+Services+:+Expert+Career+Counselling+in+Khanna/@30.6999087,76.2254553,17z/data=!3m1!4b1!4m6!3m5!1s0x391011108000e0f1:0x48078b7d2fda6cb3!8m2!3d30.6999087!4d76.2280302!16s%2Fg%2F11z5vxw44g?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";
const WHATSAPP_MESSAGE =
  "Hello,\nMy name is ______.\nI am from ______.\nI am interested in ______ college.\nPlease guide me.";
const WHATSAPP_URL = `https://wa.me/917986067505?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export default function Navbar({ onApplyClick, theme, onThemeToggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Our university", path: "/universities" },
    { name: "Courses", path: "/#courses" },
    { name: "Contact", path: "/contact" },
  ];

  const handleNavClick = (path) => {
    setMobileMenuOpen(false);
    if (path.startsWith("/#")) {
      const targetId = path.replace("/#", "");
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(path);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const filteredCourses = searchQuery.trim()
    ? courseStreams.flatMap((stream) =>
        stream.courses
          .filter(
            (c) =>
              c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
              c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              stream.category.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((c) => ({ ...c, category: stream.category }))
      )
    : [];

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300 px-2.5 sm:px-5 pt-2.5 sm:pt-4">
        <div
          className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
            scrolled
              ? "bg-[#0b1024]/90 backdrop-blur-2xl border border-white/10 shadow-[0_12px_40px_rgba(2,6,23,0.48)] px-3 sm:px-5 py-2.5 sm:py-3"
              : "bg-[#0b1024]/55 backdrop-blur-2xl border border-white/10 shadow-[0_16px_50px_-30px_rgba(99,102,241,0.55)] px-3 sm:px-4 py-2.5 sm:py-3"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3 group min-w-0 shrink-0">
              <img
                src="/Artboard-2_2@4x.png"
                alt="V Education Services"
                className="w-9 h-9 sm:w-12 sm:h-12 object-contain group-hover:scale-105 transition-transform shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <span className="text-sm sm:text-lg font-extrabold tracking-tight text-white leading-none whitespace-nowrap">
                  V EDUCATION
                </span>
                <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.18em] sm:tracking-[0.25em] text-cyan-300 uppercase mt-0.5 sm:mt-1 whitespace-nowrap">
                  Services
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-1.5 backdrop-blur-md">
              {navLinks.map((link) => {
                const isActive =
                  link.path === location.pathname && !link.path.includes("#");
                return (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.path)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-indigo-400/15 text-cyan-300 font-semibold"
                        : "text-slate-300 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
            </nav>

            {/* Right Actions (Desktop) */}
            <div className="hidden lg:flex items-center gap-2.5">
              <a
                href={LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="View Office Location on Google Maps"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-300/40 hover:bg-white/10 text-xs font-semibold transition-all"
              >
                <MapPin className="w-4 h-4 text-cyan-300" />
                <span>Location</span>
              </a>

              <button
                onClick={onThemeToggle}
                className="p-2.5 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                aria-pressed={theme === "light"}
                title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                onClick={() => window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer")}
                className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                Apply Now
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
              <a
                href={LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Office Location"
                className="hidden sm:inline-flex p-2 text-cyan-300 bg-white/5 rounded-xl border border-white/10"
              >
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <button
                onClick={onThemeToggle}
                className="p-2 text-slate-300 bg-white/5 rounded-xl border border-white/10 cursor-pointer"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                aria-pressed={theme === "light"}
                title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </button>
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-slate-300 bg-white/5 rounded-xl border border-white/10 cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-300 bg-white/5 rounded-xl border border-white/10 cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t border-white/10 space-y-1.5 pb-1">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.path)}
                  className="w-full text-left block px-4 py-2.5 rounded-xl text-slate-200 hover:bg-white/10 font-medium cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
              <a
                href={LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-cyan-300 hover:bg-white/10 font-semibold"
              >
                <MapPin className="w-4 h-4" />
                <span>Our Location (Google Maps)</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
                }}
                className="w-full mt-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold py-3 rounded-xl cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-start justify-center pt-24 px-4">
          <div className="bg-slate-900 w-full max-w-xl rounded-2xl shadow-2xl border border-white/15 overflow-hidden">
            <div className="flex items-center px-4 py-4 border-b border-white/10 gap-3">
              <Search className="w-5 h-5 text-sky-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search MBBS, B.Tech, MBA, Law, Physiotherapy..."
                className="w-full bg-transparent text-white placeholder-slate-400 focus:outline-none text-base"
              />
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                className="p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-3">
              {searchQuery.trim() === "" ? (
                <p className="text-sm text-slate-400 text-center py-8">
                  Type a course or stream name to explore programs...
                </p>
              ) : filteredCourses.length > 0 ? (
                <div className="space-y-1">
                  {filteredCourses.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                        onApplyClick(`${item.code} - ${item.name}`);
                      }}
                      className="w-full text-left p-3 rounded-xl hover:bg-white/10 flex items-center justify-between group transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="font-semibold text-white group-hover:text-sky-400">
                          {item.code} — {item.name}
                        </p>
                        <span className="text-xs text-slate-400">{item.category}</span>
                      </div>
                      <span className="text-xs font-bold text-amber-400">Apply →</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400 text-center py-8">
                  No courses found for "{searchQuery}".
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}