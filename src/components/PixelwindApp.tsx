"use client";

import { useState, useEffect, useRef } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const SERVICES = {
  core: [
    { id: "it-training", icon: "🖥️", title: "IT Training & Skill Development", desc: "Industry-aligned tech training that builds job-ready professionals." },
    { id: "corporate-training", icon: "🏢", title: "Corporate Training Programs", desc: "Customized upskilling solutions for enterprise teams." },
    { id: "student-training", icon: "🎓", title: "Student Training & Career Development", desc: "Bridge the gap between academics and the industry." },
    { id: "staffing", icon: "👔", title: "Technical & Non-Technical Staffing", desc: "End-to-end recruitment and placement services." },
  ],
  value: [
    { id: "soft-skills", icon: "💬", title: "Soft Skills Training", desc: "Communication, leadership, and interpersonal excellence." },
    { id: "sales-training", icon: "📈", title: "Sales & Customer Service Training", desc: "Revenue-driving skills for client-facing professionals." },
    { id: "time-management", icon: "⏰", title: "Time Management Training", desc: "Boost productivity through structured efficiency frameworks." },
    { id: "skill-enhancement", icon: "⚡", title: "Employee Skill Enhancement", desc: "Continuous development programs to keep teams competitive." },
  ],
  exclusive: [
    { id: "job-fairs", icon: "🎪", title: "Job Fairs & Recruitment Drives", desc: "Large-scale hiring events connecting talent with top employers." },
    { id: "placement", icon: "🤝", title: "Placement Assistance", desc: "Dedicated support to place candidates in the right roles." },
    { id: "post-placement", icon: "🛡️", title: "Post-Placement Support", desc: "Ongoing mentorship after joining your first role." },
    { id: "industry-training", icon: "🏭", title: "Industry-Oriented Training", desc: "Real-world curriculum aligned with employer expectations." },
  ],
  innovative: [
    { id: "highdemand-tech", icon: "🚀", title: "High-Demand Technology Training", desc: "AI, Cloud, Data Science, and more — future-proof skills." },
    { id: "career-paths", icon: "🗺️", title: "Career-Focused Learning Paths", desc: "Structured roadmaps from beginner to expert." },
    { id: "custom-corporate", icon: "🔧", title: "Customized Corporate Training", desc: "Bespoke modules built around your organization's needs." },
    { id: "integrated-learning", icon: "🔗", title: "Integrated Learning Environments", desc: "Blended online + offline experiences for maximum retention." },
  ],
};

const SLIDES = [
  { tag: "Universal Reach & Accessibility", title: "Empowering Careers Through Technology", sub: "Industry-ready skills for every aspiring professional.", gradient: "from-blue-600 to-blue-800" },
  { tag: "Expertise & Innovation", title: "Transforming Skills into Opportunities", sub: "From classroom to corner office — we bridge the gap.", gradient: "from-blue-700 to-indigo-800" },
  { tag: "Impact & Results", title: "Your Growth, Our Mission", sub: "Real training, real results, real careers.", gradient: "from-blue-500 to-blue-700" },
  { tag: "Client-First Approach", title: "Corporate Excellence Redefined", sub: "Customized solutions that drive enterprise-wide productivity.", gradient: "from-indigo-600 to-blue-700" },
];

const WHY = [
  { icon: "🏆", title: "ISO 9001:2015 Certified", desc: "Quality-assured training programs meeting global standards for consistency and excellence." },
  { icon: "🎯", title: "Customized Solutions", desc: "No one-size-fits-all. Every program is tailored to your goals, industry, and timeline." },
  { icon: "⚡", title: "Agile & Fast Delivery", desc: "Our agile approach ensures rapid deployment without compromising quality outcomes." },
  { icon: "🤝", title: "Industry Partnerships", desc: "We connect learners directly with top employers for real placement opportunities." },
  { icon: "📊", title: "Proven Track Record", desc: "Founded in 2021, hundreds of successful placements across diverse industries." },
  { icon: "🌐", title: "360° Career Support", desc: "Pre-training, during, and post-placement — we're with you every step of the way." },
];

const STATS = [
  { num: "3+", label: "Years of Business" },
  { num: "500+", label: "Students Trained" },
  { num: "200+", label: "Placements" },
  { num: "50+", label: "Corporate Clients" },
  { num: "98%", label: "Satisfaction Rate" },
  { num: "20+", label: "Training Programs" },
];

const TESTIMONIALS = [
  { name: "Priya Sharma", role: "Software Engineer", company: "TechCorp India", text: "Pixelwind's IT training completely transformed my career. I landed my first job within 2 months of completing the program!" },
  { name: "Rahul Mehta", role: "HR Manager", company: "Infosys", text: "Their corporate training program was exactly what our team needed. Highly professional, structured, and impactful." },
  { name: "Anita Reddy", role: "Data Analyst", company: "Wipro", text: "The placement assistance is top-notch. The team went above and beyond to help me find the right role." },
  { name: "Kiran Kumar", role: "Team Lead", company: "Deloitte", text: "ISO-certified quality is evident in every training session. Best investment for career growth." },
  { name: "Sneha Patel", role: "Business Analyst", company: "Accenture", text: "The integrated learning environment made complex concepts easy to grasp. Exceptional faculty!" },
  { name: "Vijay Nair", role: "Cloud Engineer", company: "AWS Partner", text: "High-demand tech training with real-world projects. Landed a cloud role with a 40% salary hike!" },
];

const SERVICE_TABS = ["Core Services", "Value Services", "Exclusive Services", "Innovative Offerings"];

const PROCESS = [
  { num: "1", title: "Choose a Program", desc: "Select from our wide range of IT, corporate, or career programs tailored to your goals." },
  { num: "2", title: "Submit Requirements", desc: "Share your current skills, career objectives, and schedule preferences with our counselors." },
  { num: "3", title: "Training & Mentorship", desc: "Attend sessions, work on live projects, and receive personalized guidance throughout." },
  { num: "4", title: "Placement & Growth", desc: "Get placed with our network of 50+ partner companies and receive post-placement support." },
];

const FAQS = [
  { q: "What services does Pixelwind Technologies offer?", a: "We offer IT training, corporate training programs, staffing solutions, placement assistance, and career development services for students and working professionals." },
  { q: "Are your programs suitable for beginners?", a: "Absolutely! We have programs for all levels — from complete beginners to experienced professionals looking to upskill or transition roles." },
  { q: "How long does a typical training program last?", a: "Programs range from 4 weeks to 6 months depending on the course. We also offer weekend and fast-track batches for working professionals." },
  { q: "Do you provide placement assistance?", a: "Yes! We offer dedicated placement support including resume building, mock interviews, and direct referrals to our network of 50+ hiring partners." },
  { q: "Is Pixelwind Technologies certified?", a: "Yes, we are ISO 9001:2015 certified, ensuring that our training quality meets international standards." },
  { q: "Can you design a custom training program for our company?", a: "Absolutely. Our corporate training division specializes in building custom curriculum tailored to your team's skill gaps and business objectives." },
];

// ─── SERVICE PAGE DATA ───────────────────────────────────────────────────────

const SERVICE_DETAILS = {
  "it-training": {
    title: "IT Training & Skill Development",
    subtitle: "Build job-ready IT skills with industry-aligned curriculum and expert mentorship.",
    stats: [{ n: "500+", l: "Students Trained" }, { n: "98%", l: "Placement Rate" }, { n: "50+", l: "Tech Programs" }],
    features: [
      { n: "1", title: "Industry-Aligned Curriculum", desc: "Training modules built in collaboration with top tech companies to ensure relevance and employability." },
      { n: "2", title: "Hands-On Projects", desc: "Work on real-world projects that simulate actual job scenarios, building practical experience." },
      { n: "3", title: "Expert Instructors", desc: "Learn from industry veterans with 10+ years of experience in their respective domains." },
      { n: "4", title: "Flexible Schedules", desc: "Weekend, weekday, and fast-track batches to fit your lifestyle and learning pace." },
      { n: "5", title: "Certification Support", desc: "Prepare for globally recognized certifications with dedicated exam prep resources." },
    ],
    industries: ["Information Technology", "Banking & Finance", "Healthcare IT", "E-Commerce", "EdTech", "Manufacturing", "Logistics", "Government"],
    techStack: ["Python", "Java", "React.js", "Node.js", "SQL", "AWS", "Docker", "Git"],
  },
  "corporate-training": {
    title: "Corporate Training Programs",
    subtitle: "Empower your workforce with customized training solutions designed for enterprise success.",
    stats: [{ n: "200+", l: "Companies Served" }, { n: "95%", l: "Satisfaction Rate" }, { n: "100+", l: "Programs Delivered" }],
    features: [
      { n: "1", title: "Custom Curriculum Design", desc: "Training content built specifically around your team's skill gaps and business goals." },
      { n: "2", title: "On-Site & Virtual Delivery", desc: "Flexible delivery models to suit remote, hybrid, or on-premise workforces." },
      { n: "3", title: "Measurable ROI", desc: "Clear KPIs and post-training assessments to demonstrate the business impact of each program." },
      { n: "4", title: "Scalable Programs", desc: "From small teams to enterprise-wide rollouts, our programs scale effortlessly." },
      { n: "5", title: "Ongoing Support", desc: "Post-training coaching and refresher sessions to reinforce learning over time." },
    ],
    industries: ["IT & Software", "BFSI", "Healthcare", "Manufacturing", "Retail", "FMCG", "Telecom", "Consulting"],
    techStack: ["Leadership Skills", "Agile & Scrum", "MS Office Suite", "Data Analytics", "Communication", "Project Management", "CRM Tools", "ERP Systems"],
  },
};

// Default service detail for any slug
const defaultDetail = (slug) => {
  const allServices = [...SERVICES.core, ...SERVICES.value, ...SERVICES.exclusive, ...SERVICES.innovative];
  const svc = allServices.find(s => s.id === slug) || allServices[0];
  return {
    title: svc.title,
    subtitle: svc.desc + " Expertly delivered by Pixelwind Technologies.",
    stats: [{ n: "500+", l: "Learners Impacted" }, { n: "98%", l: "Success Rate" }, { n: "3+", l: "Years Delivering" }],
    features: [
      { n: "1", title: "Expert-Led Instruction", desc: "Learn from seasoned professionals with real-world industry experience." },
      { n: "2", title: "Practical Focus", desc: "Curriculum designed around real-world application, not just theory." },
      { n: "3", title: "Flexible Delivery", desc: "Online, offline, and blended learning modes to suit your schedule." },
      { n: "4", title: "Certification & Assessment", desc: "Structured assessments and certifications to validate your competency." },
      { n: "5", title: "Career Support", desc: "End-to-end support from enrollment to placement." },
    ],
    industries: ["IT", "Banking", "Healthcare", "Education", "Manufacturing", "Retail", "Logistics", "Government"],
    techStack: ["Python", "Excel", "Communication", "Leadership", "Project Management", "Data Analysis", "CRM", "ERP"],
  };
};

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Navbar({ onNav }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const megaRef = useRef(null);
  const companyRef = useRef(null);
  const megaLeaveTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const allSvcs = [...SERVICES.core, ...SERVICES.value, ...SERVICES.exclusive, ...SERVICES.innovative];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: "transparent",
      transition: "all 0.4s ease",
      padding: scrolled ? "10px 32px" : "0",
    }}>
      <div style={{ maxWidth: scrolled ? 1100 : 1280, margin: "0 auto", padding: scrolled ? "0 1.5rem" : "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: scrolled ? 60 : 80, transition: "all 0.4s ease", background: "#fff", borderRadius: scrolled ? 100 : 0, boxShadow: scrolled ? "0 4px 32px rgba(30,107,255,0.13)" : "0 1px 0 #e5eeff", border: scrolled ? "1px solid #e5eeff" : "none" }}>
        {/* Logo */}
        <div onClick={() => onNav("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
  
  <img 
  src="/logo.ico"
  alt="Pixelwind Logo"
  style={{
    height: 48,        // 🔥 increase height
    width: "auto",     // keeps original ratio
    objectFit: "contain",
    display: "block"
  }}
/>

  <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: "#111", letterSpacing: "-0.3px" }}>
    Pixelwind<span style={{ color: "#1E6BFF" }}> Technologies</span>
  </span>

</div>

        {/* Desktop Menu */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }} className="desktop-nav">
          {/* Services */}
          <div ref={megaRef} style={{ position: "relative" }}
            onMouseEnter={() => { clearTimeout(megaLeaveTimer.current); setMegaOpen(true); }}
            onMouseLeave={() => { megaLeaveTimer.current = setTimeout(() => setMegaOpen(false), 200); }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", padding: "8px 16px", borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 500, color: megaOpen ? "#1E6BFF" : "#333", display: "flex", alignItems: "center", gap: 4 }}>
              Services <span style={{ fontSize: 10, transition: "transform 0.2s", transform: megaOpen ? "rotate(180deg)" : "none" }}>▼</span>
            </button>
            {megaOpen && (
              <div style={{ position: "absolute", top: "calc(100% + 12px)", left: "50%", transform: "translateX(-50%)", width: 860, background: "#fff", borderRadius: 20, boxShadow: "0 20px 60px rgba(30,107,255,0.15)", padding: 24, border: "1px solid #e5eeff", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 0 }}>
                {/* Col 1 – Blue BG */}
                <div style={{ background: "#1E6BFF", borderRadius: 14, padding: "16px 12px" }}>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 11, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Core Services</p>
                  {SERVICES.core.map(s => (
                    <div key={s.id} onClick={() => { setMegaOpen(false); onNav("service", s.id); }} style={{ padding: "8px 10px", borderRadius: 10, cursor: "pointer", marginBottom: 4, transition: "background 0.15s" }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.12)"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 12, color: "#fff", margin: 0 }}>{s.icon} {s.title}</p>
                      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", margin: "2px 0 0" }}>{s.desc}</p>
                    </div>
                  ))}
                </div>
                {/* Col 2,3,4 */}
                {[["Value Additions", SERVICES.value], ["Exclusive Services", SERVICES.exclusive], ["Innovative Offerings", SERVICES.innovative]].map(([label, items]) => (
                  <div key={label} style={{ padding: "16px 12px" }}>
                    <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 11, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>{label}</p>
                    {items.map(s => (
                      <div key={s.id} onClick={() => { setMegaOpen(false); onNav("service", s.id); }} style={{ padding: "8px 10px", borderRadius: 10, cursor: "pointer", marginBottom: 4, transition: "all 0.15s" }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#f0f5ff"; e.currentTarget.style.transform = "scale(1.02)"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "scale(1)"; }}>
                        <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 12, color: "#111", margin: 0 }}>{s.icon} {s.title}</p>
                        <p style={{ fontSize: 11, color: "#666", margin: "2px 0 0" }}>{s.desc}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Company */}
          <div ref={companyRef} style={{ position: "relative" }}
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setTimeout(() => setCompanyOpen(false), 200)}>
            <button style={{ background: "none", border: "none", cursor: "pointer", padding: "8px 16px", borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 500, color: companyOpen ? "#1E6BFF" : "#333", display: "flex", alignItems: "center", gap: 4 }}>
              Company <span style={{ fontSize: 10, transition: "transform 0.2s", transform: companyOpen ? "rotate(180deg)" : "none" }}>▼</span>
            </button>
            {companyOpen && (
              <div style={{ position: "absolute", top: "calc(100% + 12px)", left: "50%", transform: "translateX(-50%)", width: 260, background: "#fff", borderRadius: 16, boxShadow: "0 20px 60px rgba(30,107,255,0.12)", padding: 16, border: "1px solid #e5eeff" }}>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 10, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Our Company</p>
                {[{ id: "about", icon: "ℹ️", title: "About", desc: "Our mission, team & story." }].map(item => (
                  <div key={item.id} onClick={() => { setCompanyOpen(false); onNav("about"); }} style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer", transition: "background 0.15s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#f0f5ff"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: "#111", margin: 0 }}>{item.icon} {item.title}</p>
                    <p style={{ fontSize: 11, color: "#666", margin: "2px 0 0" }}>{item.desc}</p>
                  </div>
                ))}
                <div style={{ marginTop: 8, borderTop: "1px solid #f0f0f0", paddingTop: 12 }}>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 10, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Social Media</p>
                  {[{ label: "LinkedIn", url: "#" }, { label: "Instagram", url: "#" }].map(l => (
                    <a key={l.label} href={l.url} style={{ display: "block", padding: "6px 12px", borderRadius: 8, color: "#333", textDecoration: "none", fontSize: 13, fontWeight: 500, transition: "background 0.15s" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#f0f5ff"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      🔗 {l.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button onClick={() => onNav("contact")} style={{ background: "none", border: "none", cursor: "pointer", padding: "8px 16px", borderRadius: 8, fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 500, color: "#333" }}>Contact</button>

          <button onClick={() => onNav("contact")} style={{ background: "#1E6BFF", color: "#fff", border: "none", cursor: "pointer", padding: "10px 22px", borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, transition: "background 0.2s, transform 0.15s", marginLeft: 8 }}
            onMouseEnter={e => { e.currentTarget.style.background = "#0044cc"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#1E6BFF"; e.currentTarget.style.transform = "none"; }}>
            Get in Touch
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", fontSize: 24 }} className="mobile-menu-btn">☰</button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background: "#fff", borderTop: "1px solid #f0f0f0", padding: "16px 2rem" }}>
          {["Services", "Company", "Contact"].map(item => (
            <div key={item} onClick={() => { setMenuOpen(false); onNav(item.toLowerCase()); }} style={{ padding: "12px 0", borderBottom: "1px solid #f5f5f5", cursor: "pointer", fontFamily: "'Poppins',sans-serif", fontWeight: 500, color: "#333" }}>{item}</div>
          ))}
          <button onClick={() => { setMenuOpen(false); onNav("contact"); }} style={{ marginTop: 16, width: "100%", background: "#1E6BFF", color: "#fff", border: "none", cursor: "pointer", padding: "12px", borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 600 }}>Get in Touch</button>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Poppins', sans-serif; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

function HeroSlider({ onNav }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const t = setInterval(() => goTo((current + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, [current]);

  const goTo = (idx) => { setAnimating(true); setTimeout(() => { setCurrent(idx); setAnimating(false); }, 300); };

  const s = SLIDES[current];

  return (
    <section style={{ paddingTop: 96, background: "#F9FAFB", minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "4rem 2rem", width: "100%" }}>
        {/* Accepting Projects Badge */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", border: "1px solid #e5eeff", borderRadius: 100, padding: "6px 16px", boxShadow: "0 2px 12px rgba(30,107,255,0.08)" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block", animation: "pulse 2s infinite" }}></span>
            <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 500, color: "#333" }}>Accepting New Training Cohorts</span>
          </div>
        </div>

        {/* Main Slide Card */}
        <div style={{ background: "#fff", borderRadius: 28, boxShadow: "0 8px 48px rgba(30,107,255,0.12)", overflow: "hidden", opacity: animating ? 0 : 1, transform: animating ? "translateY(16px)" : "none", transition: "all 0.3s ease" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 480 }}>
            {/* Left Content */}
            <div style={{ padding: "64px 56px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ display: "inline-block", background: "#f0f5ff", borderRadius: 8, padding: "4px 12px", marginBottom: 20 }}>
                <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 600, color: "#1E6BFF" }}>{s.tag}</span>
              </div>
              <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(28px, 3.5vw, 42px)", color: "#111", lineHeight: 1.2, marginBottom: 20 }}>{s.title}</h1>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, color: "#555", lineHeight: 1.7, marginBottom: 36 }}>{s.sub}</p>
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => onNav("contact")} style={{ background: "#1E6BFF", color: "#fff", border: "none", cursor: "pointer", padding: "14px 28px", borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 600, transition: "all 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#0044cc"}
                  onMouseLeave={e => e.currentTarget.style.background = "#1E6BFF"}>
                  Book a Consultation
                </button>
                <button onClick={() => document.getElementById("services-section")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "transparent", color: "#1E6BFF", border: "2px solid #1E6BFF", cursor: "pointer", padding: "14px 28px", borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 600, transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#f0f5ff"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                  Explore Services
                </button>
              </div>
            </div>
            {/* Right – Gradient Visual */}
            <div style={{ background: `linear-gradient(135deg, #1E6BFF 0%, #0044cc 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 48, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -60, right: -60, width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }}></div>
              <div style={{ position: "absolute", bottom: -40, left: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }}></div>
              <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: 72, marginBottom: 20 }}>{["🎓", "🚀", "🏆", "💡"][current]}</div>
                <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 16, padding: "16px 24px", backdropFilter: "blur(10px)" }}>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: "#fff", margin: 0 }}>ISO 9001:2015 Certified</p>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.8)", margin: "4px 0 0" }}>Pixelwind Technologies · Est. 2021</p>
                </div>
                <div style={{ display: "flex", gap: 16, marginTop: 20, justifyContent: "center" }}>
                  {[{ n: "500+", l: "Students" }, { n: "98%", l: "Placement" }, { n: "50+", l: "Partners" }].map(stat => (
                    <div key={stat.l} style={{ textAlign: "center" }}>
                      <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 22, color: "#fff", margin: 0 }}>{stat.n}</p>
                      <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, color: "rgba(255,255,255,0.7)", margin: 0 }}>{stat.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Dots + Thumbnails */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
          {SLIDES.map((sl, i) => (
            <button key={i} onClick={() => goTo(i)} style={{ background: i === current ? "#1E6BFF" : "#fff", border: i === current ? "2px solid #1E6BFF" : "2px solid #dde5ff", borderRadius: 10, padding: "8px 16px", cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: i === current ? "#fff" : "#1E6BFF", display: "inline-block" }}></span>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 500, color: i === current ? "#fff" : "#333" }}>{sl.tag}</span>
            </button>
          ))}
        </div>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }`}</style>
    </section>
  );
}

function TrustSection() {
  const clients = ["Acharya N University", "Tirupati Corp", "Govt of AP", "Health Care", "APEITA", "APITA", "Skill AP", "APNRTS", "CGI", "Virtusa", "Conduent", "FinMon 360"];
  return (
    <section style={{ background: "#fff", padding: "4rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff8e6", borderRadius: 100, padding: "8px 20px", marginBottom: 12 }}>
            <span style={{ fontSize: 18 }}>⭐</span>
            <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, color: "#b45309" }}>4.9 Rating</span>
          </div>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 20, color: "#111" }}>Explore Our Trusted Partners & Clients</h2>
        </div>
        <div style={{ overflow: "hidden", position: "relative" }}>
          <div style={{ display: "flex", gap: 32, animation: "scrollLeft 30s linear infinite", width: "max-content" }}>
            {[...clients, ...clients].map((c, i) => (
              <div key={i} style={{ background: "#F9FAFB", border: "1px solid #e5eeff", borderRadius: 12, padding: "14px 24px", whiteSpace: "nowrap", fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: "#444", minWidth: 140, textAlign: "center" }}>{c}</div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes scrollLeft { from{transform:translateX(0)} to{transform:translateX(-50%)} }`}</style>
    </section>
  );
}

function WhySection() {
  return (
    <section style={{ background: "#F9FAFB", padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Why Pixelwind</p>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(26px, 3vw, 38px)", color: "#111", maxWidth: 560, margin: "0 auto 16px" }}>Our Promise: Innovation, Expertise, and Lasting Partnerships</h2>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, color: "#666", maxWidth: 540, margin: "0 auto" }}>We blend industry expertise with a commitment to your career success, delivering results that make a real difference.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {WHY.map((w, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 20, padding: "28px 24px", border: "1px solid #e5eeff", transition: "all 0.2s", cursor: "default" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 36px rgba(30,107,255,0.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ fontSize: 36, marginBottom: 16 }}>{w.icon}</div>
              <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 17, color: "#111", marginBottom: 10 }}>{w.title}</h3>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#666", lineHeight: 1.6 }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function useCountUp(target, duration, started) {
  const suffix = target.replace(/[0-9]/g, "");
  const num = parseInt(target.replace(/[^0-9]/g, "")) || 0;
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = Math.max(1, Math.ceil(num / (duration / 16)));
    const timer = setInterval(() => {
      start = Math.min(start + step, num);
      setCount(start);
      if (start >= num) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started]);
  return started ? String(count) + suffix : "0" + suffix;
}

function StatCard({ stat, started }) {
  const display = useCountUp(stat.num, 1800, started);
  return (
    <div style={{ textAlign: "center" }}>
      <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(40px,5vw,72px)", color: "#111", margin: 0, letterSpacing: "-1px" }}>{display}</p>
      <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#666", margin: "8px 0 0" }}>{stat.label}</p>
    </div>
  );
}

function StatsSection() {
  const [started, setStarted] = useState(false);
  const sectionRef = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setStarted(true); obs.disconnect(); } }, { threshold: 0.3 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section ref={sectionRef} style={{ background: "#fff", padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span style={{ display: "inline-block", background: "#f5f5f5", border: "1px solid #e0e0e0", borderRadius: 100, padding: "4px 16px", fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#555", marginBottom: 20 }}>Statistics</span>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(26px, 3vw, 42px)", color: "#111" }}>Our Impact by the Numbers</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, borderTop: "1px solid #f0f0f0", borderLeft: "1px solid #f0f0f0" }}>
          {STATS.map((s, i) => (
            <div key={i} style={{ textAlign: "center", padding: "48px 24px", borderRight: "1px solid #f0f0f0", borderBottom: "1px solid #f0f0f0" }}>
              <StatCard stat={s} started={started} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection({ onNav }) {
  const [activeTab, setActiveTab] = useState(0);
  const tabKeys = ["core", "value", "exclusive", "innovative"];
  const tabServices = SERVICES[tabKeys[activeTab]];

  return (
    <section id="services-section" style={{ background: "#fff", padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Services</p>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(26px, 3vw, 38px)", color: "#111", marginBottom: 12 }}>Our Services: Building Your Career Future</h2>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, color: "#666" }}>From IT training to career placement — we've got every stage of your journey covered.</p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}>
          {SERVICE_TABS.map((tab, i) => (
            <button key={i} onClick={() => setActiveTab(i)} style={{ background: activeTab === i ? "#1E6BFF" : "#F9FAFB", color: activeTab === i ? "#fff" : "#555", border: activeTab === i ? "none" : "1px solid #e5eeff", borderRadius: 10, padding: "10px 20px", fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 500, cursor: "pointer", transition: "all 0.2s" }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab description */}
        <div style={{ background: "#f0f5ff", borderRadius: 16, padding: "20px 28px", marginBottom: 32 }}>
          <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: "#1E6BFF", marginBottom: 6 }}>{SERVICE_TABS[activeTab]}</h3>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#555" }}>
            {["Essential programs forming the foundation of your career success — from skill-building to job placement.",
              "Supplementary skills that make you a well-rounded professional in any corporate environment.",
              "Premium services for those seeking accelerated career growth and direct employer connections.",
              "Cutting-edge programs for future-ready professionals in high-demand technology domains."][activeTab]}
          </p>
        </div>

        {/* Service Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
          {tabServices.map(svc => (
            <div key={svc.id} onClick={() => onNav("service", svc.id)} style={{ background: "#fff", borderRadius: 20, border: "1px solid #e5eeff", padding: "24px", cursor: "pointer", transition: "all 0.2s", position: "relative", overflow: "hidden" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(30,107,255,0.14)"; e.currentTarget.style.borderColor = "#1E6BFF"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e5eeff"; }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>{svc.icon}</div>
              <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, color: "#111", marginBottom: 8 }}>{svc.title}</h3>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#666", lineHeight: 1.6, marginBottom: 16 }}>{svc.desc}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#1E6BFF", fontSize: 13, fontWeight: 600 }}>Learn More →</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const TECH_ICONS = [
  { name: "React", color: "#61DAFB", svg: "⚛️" },
  { name: "Flutter", color: "#54C5F8", svg: "🐦" },
  { name: "Node.js", color: "#339933", svg: "🟢" },
  { name: "Vue.js", color: "#4FC08D", svg: "💚" },
  { name: "Angular", color: "#DD0031", svg: "🔴" },
  { name: "Python", color: "#3776AB", svg: "🐍" },
  { name: "JavaScript", color: "#F7DF1E", svg: "🟨" },
  { name: "TypeScript", color: "#3178C6", svg: "🔷" },
  { name: "AWS", color: "#FF9900", svg: "☁️" },
  { name: "Docker", color: "#2496ED", svg: "🐳" },
  { name: "MySQL", color: "#4479A1", svg: "🗄️" },
  { name: "MongoDB", color: "#47A248", svg: "🍃" },
  { name: "Bootstrap", color: "#7952B3", svg: "🅱️" },
  { name: "Tailwind", color: "#06B6D4", svg: "🌊" },
  { name: "Kubernetes", color: "#326CE5", svg: "⚙️" },
  { name: "Redis", color: "#DC382D", svg: "🔴" },
  { name: "GraphQL", color: "#E10098", svg: "◼️" },
  { name: "Firebase", color: "#FFCA28", svg: "🔥" },
];

function TechMarquee() {
  const row1 = TECH_ICONS.slice(0, 9);
  const row2 = TECH_ICONS.slice(9);
  return (
    <div style={{ overflow: "hidden", padding: "12px 0" }}>
      {[row1, row2].map((row, ri) => (
        <div key={ri} style={{ overflow: "hidden", marginBottom: 12 }}>
          <div style={{
            display: "flex", gap: 24, width: "max-content",
            animation: `scrollLeft${ri % 2 === 0 ? "F" : "R"} 30s linear infinite`,
          }}>
            {[...row, ...row, ...row].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", border: "1px solid #ebebeb", borderRadius: 14, padding: "12px 20px", whiteSpace: "nowrap", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                <span style={{ fontSize: 22 }}>{t.svg}</span>
                <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, color: "#333" }}>{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      <style>{`
        @keyframes scrollLeftF { from{transform:translateX(0)} to{transform:translateX(-33.33%)} }
        @keyframes scrollLeftR { from{transform:translateX(-33.33%)} to{transform:translateX(0)} }
      `}</style>
    </div>
  );
}

function SmartTechSection() {
  const techs = [
    { icon: "🧬", title: "Generative AI", desc: "Unlock personalized insights and automation through AI-driven learning solutions." },
    { icon: "🤖", title: "Machine Learning", desc: "Predict outcomes and automate decisions with intelligent ML training programs." },
    { icon: "📊", title: "Data Science & Analytics", desc: "Make informed career decisions using data visualization and real-world insights." },
    { icon: "💼", title: "Business Intelligence", desc: "Transform raw knowledge into actionable career strategies with BI tools." },
  ];
  return (
    <>
    <section style={{ background: "#F9FAFB", padding: "5rem 2rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ marginBottom: 12 }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: "#888", textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>Our Tech stack</p>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(24px, 2.5vw, 38px)", color: "#111", lineHeight: 1.3, marginBottom: 12 }}>
            Technologies That: <span style={{ color: "#5cb85c" }}>Drive Speed,<br/>Scale, and Innovation</span>
          </h2>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#666", lineHeight: 1.7, maxWidth: 560, marginBottom: 32 }}>Our stack covers everything from cutting-edge frontend frameworks and robust backend systems to cloud platforms and AI-driven tools. With this breadth of expertise, we build solutions that accelerate growth and outperform industry benchmarks.</p>
        </div>
        <TechMarquee />
      </div>
    </section>
    <section style={{ background: "#F9FAFB", padding: "2rem 2rem 5rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Smart Tech</p>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(24px, 2.5vw, 34px)", color: "#111", lineHeight: 1.3, marginBottom: 16 }}>We Transform Talent with Technologies That Beat Industry Timelines</h2>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, color: "#666", lineHeight: 1.7 }}>We craft and enhance training programs using AI, ML, and Data Science to deliver speed, insight, and innovation for every learner.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {techs.map((t, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "20px", border: "1px solid #e5eeff", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(30,107,255,0.1)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{t.icon}</div>
                <h4 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: "#111", marginBottom: 8 }}>{t.title}</h4>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: "#666", lineHeight: 1.5 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

function ProcessSection() {
  return (
    <section style={{ background: "#fff", padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Our Process</p>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(24px, 3vw, 36px)", color: "#111" }}>How We Work With You: Our Proven & Transparent Process</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 24 }}>
          {PROCESS.map((p, i) => (
            <div key={i} style={{ position: "relative" }}>
              <div style={{ background: "#F9FAFB", borderRadius: 20, padding: "28px 24px", border: "1px solid #e5eeff", height: "100%" }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#1E6BFF", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 16, marginBottom: 16 }}>{p.num}</div>
                <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, color: "#111", marginBottom: 10 }}>{p.title}</h3>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#666", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS_EXTENDED = [
  { name: "Priya Sharma", role: "Software Engineer", company: "TechCorp India", text: "Pixelwind's IT training completely transformed my career. I landed my first job within 2 months of completing the program!", highlight: "landed my first job within 2 months" },
  { name: "Rahul Mehta", role: "HR Manager", company: "Infosys", text: "Their corporate training program was exactly what our team needed. Highly professional, structured, and impactful.", highlight: "Highly professional, structured, and impactful" },
  { name: "Anita Reddy", role: "Data Analyst", company: "Wipro", text: "The placement assistance is top-notch. The team went above and beyond to help me find the right role.", highlight: "placement assistance is top-notch" },
  { name: "Kiran Kumar", role: "Team Lead", company: "Deloitte", text: "ISO-certified quality is evident in every training session. Best investment for career growth.", highlight: "Best investment for career growth" },
  { name: "Sneha Patel", role: "Business Analyst", company: "Accenture", text: "The integrated learning environment made complex concepts easy to grasp. Exceptional faculty!", highlight: "Exceptional faculty" },
  { name: "Vijay Nair", role: "Cloud Engineer", company: "AWS Partner", text: "High-demand tech training with real-world projects. Landed a cloud role with a 40% salary hike!", highlight: "40% salary hike" },
  { name: "Divya Rao", role: "Product Manager", company: "Flipkart", text: "The career-focused learning paths helped me transition from developer to product manager seamlessly.", highlight: "transition from developer to product manager" },
  { name: "Arjun Nair", role: "DevOps Engineer", company: "Capgemini", text: "Real hands-on projects and dedicated mentors made all the difference. Highly recommend Pixelwind!", highlight: "hands-on projects and dedicated mentors" },
  { name: "Meena Krishnan", role: "UX Designer", company: "Cognizant", text: "From zero experience to a full-time UX role in 4 months. The team's support was phenomenal throughout.", highlight: "full-time UX role in 4 months" },
];

function TestimonialCard({ t }) {
  const parts = t.text.split(t.highlight);
  return (
    <div style={{ background: "#fff", borderRadius: 20, padding: "24px", border: "1px solid #ebebeb", marginBottom: 16 }}>
      <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#333", lineHeight: 1.7, marginBottom: 16 }}>
        {parts[0]}<span style={{ background: "#d4edda", color: "#155724", borderRadius: 4, padding: "0 2px" }}>{t.highlight}</span>{parts[1]}
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#1E6BFF,#0044cc)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>{t.name[0]}</div>
        <div>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13, color: "#111", margin: 0 }}>{t.name}</p>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, color: "#888", margin: 0 }}>{t.role}</p>
        </div>
      </div>
    </div>
  );
}

function ScrollingColumn({ items, speed, reverse }) {
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", flex: 1 }}>
      <div style={{
        display: "flex", flexDirection: "column",
        animation: `${reverse ? "scrollDown" : "scrollUp"} ${speed}s linear infinite`,
      }}>
        {doubled.map((t, i) => <TestimonialCard key={i} t={t} />)}
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const col1 = TESTIMONIALS_EXTENDED.slice(0, 3);
  const col2 = TESTIMONIALS_EXTENDED.slice(3, 6);
  const col3 = TESTIMONIALS_EXTENDED.slice(6, 9);
  return (
    <section style={{ background: "#fff", padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span style={{ display: "inline-block", background: "#f5f5f5", border: "1px solid #e0e0e0", borderRadius: 100, padding: "4px 16px", fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#555", marginBottom: 20 }}>Testimonials</span>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(24px, 3vw, 40px)", color: "#111" }}>
            <span style={{ color: "#7bc67e", fontSize: "1.2em", marginRight: 8 }}>"</span>
            What our Clients say
          </h2>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, color: "#666", marginTop: 8 }}>
            See what our clients have to say about us. <span style={{ color: "#7bc67e", fontSize: "1.1em" }}>"</span>
          </p>
        </div>
        <div style={{ display: "flex", gap: 16, height: 560, overflow: "hidden" }}>
          <ScrollingColumn items={col1} speed={22} reverse={false} />
          <ScrollingColumn items={col2} speed={28} reverse={true} />
          <ScrollingColumn items={col3} speed={24} reverse={false} />
        </div>
      </div>
      <style>{`
        @keyframes scrollUp { from{transform:translateY(0)} to{transform:translateY(-50%)} }
        @keyframes scrollDown { from{transform:translateY(-50%)} to{transform:translateY(0)} }
      `}</style>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ background: "#fff", padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>FAQs</p>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(24px, 3vw, 36px)", color: "#111" }}>Have Questions? We Have Answers.</h2>
        </div>
        {FAQS.map((faq, i) => (
          <div key={i} style={{ borderBottom: "1px solid #f0f0f0", marginBottom: 4 }}>
            <button onClick={() => setOpen(open === i ? null : i)} style={{ width: "100%", background: "none", border: "none", textAlign: "left", padding: "20px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 15, color: "#111" }}>{faq.q}</span>
              <span style={{ fontSize: 20, color: "#1E6BFF", transition: "transform 0.2s", transform: open === i ? "rotate(45deg)" : "none" }}>+</span>
            </button>
            {open === i && (
              <div style={{ paddingBottom: 20 }}>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#555", lineHeight: 1.7 }}>{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function CTASection({ onNav }) {
  return (
    <section style={{ background: "#1E6BFF", padding: "4rem 2rem" }}>
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>HAVE A GREAT IDEA?</p>
        <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(26px, 3vw, 40px)", color: "#fff", marginBottom: 16 }}>LET'S DISCUSS IT!</h2>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", marginBottom: 32 }}>Schedule a free consultation with our team and take the first step toward your next breakthrough.</p>
        <button onClick={() => onNav("contact")} style={{ background: "#fff", color: "#1E6BFF", border: "none", cursor: "pointer", padding: "16px 40px", borderRadius: 14, fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, transition: "all 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
          onMouseLeave={e => e.currentTarget.style.transform = "none"}>
          Book a Consultation
        </button>
      </div>
    </section>
  );
}

function Footer({ onNav }) {
  return (
    <footer style={{ background: "#0a0f1e", padding: "4rem 2rem 2rem", color: "#fff" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
          
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              
              {/* ✅ LOGO ADDED HERE */}
              <img 
                src="/logo.ico"
                alt="Pixelwind Logo"
                style={{
                  height: 42,
                  width: "auto",
                  objectFit: "contain",
                  filter: "brightness(1.2)"   // makes it visible on dark bg
                }}
              />

              <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18 }}>
                Pixelwind Technologies
              </span>
            </div>

            <p style={{ 
              fontFamily: "'Poppins',sans-serif", 
              fontSize: 14, 
              color: "rgba(255,255,255,0.6)", 
              lineHeight: 1.7, 
              maxWidth: 280, 
              marginBottom: 20 
            }}>
              ISO 9001:2015 Certified · Est. 2021. Transforming careers through world-class IT training and staffing solutions.
            </p>

            <div style={{ display: "flex", gap: 12 }}>
              {["LinkedIn", "Instagram"].map(l => (
                <a 
                  key={l} 
                  href="#" 
                  style={{ 
                    background: "rgba(255,255,255,0.08)", 
                    border: "1px solid rgba(255,255,255,0.12)", 
                    borderRadius: 8, 
                    padding: "8px 14px", 
                    color: "#fff", 
                    textDecoration: "none", 
                    fontFamily: "'Poppins',sans-serif", 
                    fontSize: 12, 
                    fontWeight: 500, 
                    transition: "background 0.2s" 
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#1E6BFF"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                >
                  {l === "LinkedIn" ? "🔗" : "📷"} {l}
                </a>
              ))}
            </div>
          </div>
          {/* Services */}
          <div>
            <h4 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 16, textTransform: "uppercase", letterSpacing: 1 }}>Services</h4>
            {["IT Training", "Corporate Training", "Staffing Solutions", "Placement Assistance", "Skill Development"].map(s => (
              <a key={s} href="#" style={{ display: "block", fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)", textDecoration: "none", marginBottom: 10, transition: "color 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#1E6BFF"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}>
                {s}
              </a>
            ))}
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 16, textTransform: "uppercase", letterSpacing: 1 }}>Company</h4>
            {["About Us", "Why Pixelwind", "Our Process", "ISO Certification", "Careers"].map(s => (
              <a key={s} href="#" style={{ display: "block", fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)", textDecoration: "none", marginBottom: 10, transition: "color 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#1E6BFF"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}>
                {s}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 16, textTransform: "uppercase", letterSpacing: 1 }}>Contact</h4>
            {["📧 info@pixelwind.in", "📞 +91 98765 43210", "📍 Andhra Pradesh, India", "🌐 pixelwindtech.com"].map(s => (
              <p key={s} style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 10 }}>{s}</p>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>© 2024 Pixelwind Technologies. All rights reserved.</p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Terms & Conditions", "Privacy Policy"].map(l => (
              <a key={l} href="#" style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── SERVICE DETAIL PAGE ─────────────────────────────────────────────────────

function ServicePage({ slug, onNav }) {
  const detail = SERVICE_DETAILS[slug] || defaultDetail(slug);
  const allSvcs = [...SERVICES.core, ...SERVICES.value, ...SERVICES.exclusive, ...SERVICES.innovative];
  const svc = allSvcs.find(s => s.id === slug) || allSvcs[0];
  const navItems = ["SERVICES", "OVERVIEW", "FEATURES", "INDUSTRIES", "TECH STACK", "WHY CHOOSE US", "FAQ"];

  const [activeNav, setActiveNav] = useState("SERVICES");

  const sectionRef = (id) => (el) => { if (el) el.id = id; };

  return (
    <div style={{ paddingTop: 80 }}>
      {/* Sticky Sub-nav */}
      <div style={{ position: "sticky", top: 80, background: "#fff", zIndex: 100, borderBottom: "1px solid #e5eeff", overflowX: "auto" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "flex", gap: 0 }}>
          {navItems.map(item => (
            <button key={item} onClick={() => { setActiveNav(item); document.getElementById(item)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
              style={{ background: "none", border: "none", borderBottom: activeNav === item ? "3px solid #1E6BFF" : "3px solid transparent", padding: "16px 20px", fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: activeNav === item ? "#1E6BFF" : "#666", cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.2s" }}>
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section id="SERVICES" style={{ background: "#F9FAFB", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 20 }}>
            <span onClick={() => onNav("home")} style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#1E6BFF", cursor: "pointer" }}>Home</span>
            <span style={{ color: "#999" }}>›</span>
            <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#999" }}>Services</span>
            <span style={{ color: "#999" }}>›</span>
            <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#333" }}>{detail.title}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 12, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Our service</p>
              <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(28px, 3.5vw, 44px)", color: "#111", lineHeight: 1.2, marginBottom: 16 }}>{detail.title}</h1>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, color: "#555", lineHeight: 1.7, marginBottom: 32 }}>{detail.subtitle}</p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button onClick={() => onNav("contact")} style={{ background: "#1E6BFF", color: "#fff", border: "none", cursor: "pointer", padding: "14px 28px", borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 600 }}>Book a Consultation</button>
                <button style={{ background: "transparent", color: "#1E6BFF", border: "2px solid #1E6BFF", cursor: "pointer", padding: "14px 28px", borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 600 }}>View All Services</button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
              {detail.stats.map((s, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "24px 16px", textAlign: "center", border: "1px solid #e5eeff", boxShadow: "0 4px 16px rgba(30,107,255,0.08)" }}>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 28, color: "#1E6BFF", margin: 0 }}>{s.n}</p>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: "#666", margin: "6px 0 0" }}>{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="OVERVIEW" style={{ background: "#fff", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 12, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Our Features</p>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(24px, 3vw, 36px)", color: "#111" }}>Building {detail.title.split(" ")[0]} Experiences That Drive Results</h2>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, color: "#666", maxWidth: 600, margin: "12px auto 0" }}>Every feature is designed to deliver real-world impact, measurable growth, and lasting career transformation.</p>
          </div>
          <div id="FEATURES" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {detail.features.map((f, i) => (
              <div key={i} style={{ background: "#F9FAFB", borderRadius: 16, padding: "24px 28px", border: "1px solid #e5eeff", display: "flex", gap: 20, alignItems: "flex-start", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#f0f5ff"; e.currentTarget.style.borderColor = "#1E6BFF"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#F9FAFB"; e.currentTarget.style.borderColor = "#e5eeff"; }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#1E6BFF", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 16, flexShrink: 0 }}>{f.n}</div>
                <div>
                  <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, color: "#111", marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#666", lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="INDUSTRIES" style={{ background: "#F9FAFB", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(22px, 2.5vw, 32px)", color: "#111" }}>Industries We Serve with Our Advanced Programs</h2>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, color: "#666", marginTop: 12 }}>Delivering specialized training across multiple industry verticals.</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {detail.industries.map((ind, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #e5eeff", borderRadius: 10, padding: "10px 20px", fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 500, color: "#333", cursor: "default", transition: "all 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#1E6BFF"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "#1E6BFF"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#333"; e.currentTarget.style.borderColor = "#e5eeff"; }}>
                {ind}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="TECH STACK" style={{ background: "#fff", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 12, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Tech Stack</p>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(22px, 2.5vw, 32px)", color: "#111" }}>Our Training Technology Stack</h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
            {detail.techStack.map((tech, i) => (
              <div key={i} style={{ background: "#F9FAFB", border: "1px solid #e5eeff", borderRadius: 12, padding: "14px 24px", fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600, color: "#1E6BFF", transition: "all 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#1E6BFF"; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#F9FAFB"; e.currentTarget.style.color = "#1E6BFF"; }}>
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="WHY CHOOSE US" style={{ background: "#F9FAFB", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 12, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Why Pixelwind</p>
              <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(24px, 2.5vw, 34px)", color: "#111", marginBottom: 20 }}>Why Choose Pixelwind Technologies?</h2>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, color: "#666", lineHeight: 1.7, marginBottom: 24 }}>With ISO 9001:2015 certification, 3+ years of expertise, and a network of 50+ industry partners, Pixelwind delivers training outcomes you can trust.</p>
              <button onClick={() => onNav("contact")} style={{ background: "#1E6BFF", color: "#fff", border: "none", cursor: "pointer", padding: "14px 28px", borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 600 }}>Start Your Journey</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {WHY.slice(0, 4).map((w, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "20px", border: "1px solid #e5eeff" }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{w.icon}</div>
                  <h4 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, color: "#111", marginBottom: 6 }}>{w.title}</h4>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: "#666", lineHeight: 1.5 }}>{w.desc.substring(0, 80)}...</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection onNav={onNav} />
    </div>
  );
}

// ─── CONTACT PAGE ────────────────────────────────────────────────────────────

function ContactPage({ onNav }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  return (
    <div style={{ paddingTop: 80, background: "#F9FAFB", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "5rem 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: "#1E6BFF", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Get in Touch</p>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(28px, 4vw, 48px)", color: "#111" }}>Let's Start a Conversation</h1>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, color: "#666", maxWidth: 500, margin: "12px auto 0" }}>Ready to transform your career? Drop us a message and we'll get back to you within 24 hours.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 48 }}>
          {/* Left Info */}
          <div>
            <div style={{ background: "#1E6BFF", borderRadius: 24, padding: "40px", color: "#fff", marginBottom: 24 }}>
              <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, marginBottom: 8 }}>Contact Information</h3>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.8)", marginBottom: 32 }}>ISO 9001:2015 Certified · Est. 2021</p>
              {[{ icon: "📧", label: "Email", val: "info@pixelwind.in" }, { icon: "📞", label: "Phone", val: "+91 98765 43210" }, { icon: "📍", label: "Location", val: "Andhra Pradesh, India" }, { icon: "🕐", label: "Hours", val: "Mon–Sat, 9am–7pm IST" }].map(c => (
                <div key={c.label} style={{ display: "flex", gap: 16, marginBottom: 24 }}>
                  <div style={{ fontSize: 20 }}>{c.icon}</div>
                  <div>
                    <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, color: "rgba(255,255,255,0.6)", margin: "0 0 2px", textTransform: "uppercase", letterSpacing: 1 }}>{c.label}</p>
                    <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 500, color: "#fff", margin: 0 }}>{c.val}</p>
                  </div>
                </div>
              ))}
            </div>
            {[{ n: "500+", l: "Students Trained" }, { n: "98%", l: "Placement Rate" }, { n: "50+", l: "Corporate Partners" }].map(s => (
              <div key={s.l} style={{ background: "#fff", borderRadius: 14, padding: "16px 20px", border: "1px solid #e5eeff", display: "flex", gap: 16, alignItems: "center", marginBottom: 12 }}>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 24, color: "#1E6BFF", margin: 0 }}>{s.n}</p>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#555", margin: 0 }}>{s.l}</p>
              </div>
            ))}
          </div>

          {/* Right Form */}
          <div style={{ background: "#fff", borderRadius: 24, padding: "40px", border: "1px solid #e5eeff", boxShadow: "0 8px 48px rgba(30,107,255,0.08)" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>✅</div>
                <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: "#111", marginBottom: 12 }}>Message Sent!</h3>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, color: "#666" }}>Our team will reach out within 24 hours. We can't wait to work with you!</p>
                <button onClick={() => setSubmitted(false)} style={{ marginTop: 24, background: "#1E6BFF", color: "#fff", border: "none", cursor: "pointer", padding: "12px 24px", borderRadius: 10, fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 600 }}>Send Another</button>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: "#111", marginBottom: 28 }}>Send Us a Message</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  {[{ key: "name", label: "Full Name", placeholder: "Your full name" }, { key: "email", label: "Email Address", placeholder: "your@email.com" }].map(f => (
                    <div key={f.key}>
                      <label style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: "#333", display: "block", marginBottom: 6 }}>{f.label}</label>
                      <input value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder}
                        style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: "1px solid #e5eeff", fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#111", outline: "none", transition: "border 0.15s" }}
                        onFocus={e => e.target.style.borderColor = "#1E6BFF"}
                        onBlur={e => e.target.style.borderColor = "#e5eeff"} />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: "#333", display: "block", marginBottom: 6 }}>Service Interested In</label>
                  <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                    style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: "1px solid #e5eeff", fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#111", outline: "none", background: "#fff" }}>
                    <option value="">Select a service</option>
                    {[...SERVICES.core, ...SERVICES.value].map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: "#333", display: "block", marginBottom: 6 }}>Message</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your requirements..." rows={5}
                    style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: "1px solid #e5eeff", fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#111", outline: "none", resize: "vertical", transition: "border 0.15s" }}
                    onFocus={e => e.target.style.borderColor = "#1E6BFF"}
                    onBlur={e => e.target.style.borderColor = "#e5eeff"} />
                </div>
                <button onClick={() => setSubmitted(true)} style={{ width: "100%", background: "#1E6BFF", color: "#fff", border: "none", cursor: "pointer", padding: "16px", borderRadius: 12, fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, transition: "background 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#0044cc"}
                  onMouseLeave={e => e.currentTarget.style.background = "#1E6BFF"}>
                  Send Message →
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────

function HomePage({ onNav }) {
  return (
    <>
      <HeroSlider onNav={onNav} />
      <TrustSection />
      <WhySection />
      <StatsSection />
      <ServicesSection onNav={onNav} />
      <SmartTechSection />
      <ProcessSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection onNav={onNav} />
    </>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");
  const [serviceSlug, setServiceSlug] = useState(null);

  const navigate = (dest, slug) => {
    setPage(dest);
    if (slug) setServiceSlug(slug);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    
    <div style={{ fontFamily: "'Poppins',sans-serif", background: "#fff", minHeight: "100vh" }}>
      <Navbar onNav={navigate} />
      {page === "home" && <HomePage onNav={navigate} />}
      {page === "service" && <ServicePage slug={serviceSlug} onNav={navigate} />}
      {page === "contact" && <ContactPage onNav={navigate} />}
      {page === "about" && (
        <div style={{ paddingTop: 80, background: "#F9FAFB", minHeight: "100vh" }}>
          <div style={{ maxWidth: 900, margin: "0 auto", padding: "5rem 2rem", textAlign: "center" }}>
            <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 42, color: "#111", marginBottom: 20 }}>About Pixelwind Technologies</h1>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, color: "#555", lineHeight: 1.8, marginBottom: 32, maxWidth: 700, margin: "0 auto 32px" }}>Founded in 2021, Pixelwind Technologies is an ISO 9001:2015 certified organization specializing in IT training, corporate skill development, staffing solutions, and career growth services. We bridge the gap between academic learning and industry expectations, empowering thousands of professionals across Andhra Pradesh and beyond.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginTop: 48 }}>
              {[{ icon: "🏆", title: "ISO Certified", desc: "ISO 9001:2015 quality-assured programs" }, { icon: "📅", title: "Est. 2021", desc: "3+ years of excellence in training" }, { icon: "🎯", title: "Our Mission", desc: "Empowering careers through technology" }].map((c, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 20, padding: "28px", border: "1px solid #e5eeff" }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>{c.icon}</div>
                  <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 17, color: "#111", marginBottom: 8 }}>{c.title}</h3>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "#666" }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      <Footer onNav={navigate} />
    </div>
  );
}
