import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Sparkles,
  Target,
  Zap,
  CheckCircle2,
  BrainCircuit,
  Search,
  Download,
  ShieldCheck,
  BarChart3,
  Mail,
  MapPin,
  Link2,
} from 'lucide-react'

/* ─── Animation variants ─────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

/* ─── Data ───────────────────────────────────────────────────── */
const features = [
  {
    icon: FileText,
    title: 'AI Resume Builder',
    description: 'Create polished, professional resumes with intelligent templates tailored to your industry.',
    accent: 'bg-indigo-50 text-indigo-600',
    border: 'hover:border-indigo-200',
    shadow: 'hover:shadow-indigo-100/60',
  },
  {
    icon: Target,
    title: 'ATS Resume Analyzer',
    description: 'Instantly check your ATS compatibility score and surface missing keywords before you apply.',
    accent: 'bg-violet-50 text-violet-600',
    border: 'hover:border-violet-200',
    shadow: 'hover:shadow-violet-100/60',
  },
  {
    icon: BrainCircuit,
    title: 'AI Resume Assistant',
    description: 'Generate compelling summaries and sharpen your experience bullets with one click.',
    accent: 'bg-blue-50 text-blue-600',
    border: 'hover:border-blue-200',
    shadow: 'hover:shadow-blue-100/60',
  },
  {
    icon: Search,
    title: 'Job Description Matching',
    description: 'Paste any job description and see exactly how well your resume aligns with the role.',
    accent: 'bg-emerald-50 text-emerald-600',
    border: 'hover:border-emerald-200',
    shadow: 'hover:shadow-emerald-100/60',
  },
  {
    icon: BarChart3,
    title: 'Skill Gap Analysis',
    description: 'Identify missing skills for your target role and get a personalised learning roadmap.',
    accent: 'bg-amber-50 text-amber-600',
    border: 'hover:border-amber-200',
    shadow: 'hover:shadow-amber-100/60',
  },
  {
    icon: Download,
    title: 'PDF Export',
    description: 'Download a pixel-perfect, recruiter-ready PDF resume in seconds.',
    accent: 'bg-pink-50 text-pink-600',
    border: 'hover:border-pink-200',
    shadow: 'hover:shadow-pink-100/60',
  },
]

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Create your profile',
    description: 'Add your education, skills, projects and professional experience in minutes.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Optimise with AI',
    description: 'Let our AI analyse your resume, suggest improvements and boost your ATS score.',
  },
  {
    number: '03',
    icon: Download,
    title: 'Download and apply',
    description: 'Export your ATS-friendly resume as a polished PDF and start landing interviews.',
  },
]

const skills = ['React', 'Python', 'FastAPI', 'SQL', 'AWS']

/* ─── Resume Mockup ──────────────────────────────────────────── */
const ResumeMockup = () => (
  <div className="relative bg-white border border-gray-200 rounded-2xl shadow-2xl shadow-gray-200/80 p-6 sm:p-8">

    {/* Header row */}
    <div className="flex items-center justify-between pb-5 border-b border-gray-100">
      <div className="flex items-center gap-2.5">
        <div className="bg-indigo-100 p-1.5 rounded-lg">
          <FileText size={18} className="text-indigo-600" />
        </div>
        <span className="text-sm font-semibold text-gray-700">Resume Preview</span>
      </div>
      <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-green-100">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
        ATS Ready
      </span>
    </div>

    {/* Candidate info */}
    <div className="pt-5">
      <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Alex Morgan</h2>
      <p className="text-indigo-600 font-semibold text-sm mt-0.5">Senior Software Engineer</p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
        <span className="flex items-center gap-1 text-xs text-gray-400">
          <Mail size={11} /> alex@email.com
        </span>
        <span className="flex items-center gap-1 text-xs text-gray-400">
          <MapPin size={11} /> New York, NY
        </span>
        <span className="flex items-center gap-1 text-xs text-gray-400">
          <Link2 size={11} /> linkedin.com/in/alexmorgan
        </span>
      </div>
    </div>

    <div className="h-px bg-gray-100 my-5" />

    {/* Body sections */}
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-bold tracking-[0.12em] text-gray-400 uppercase mb-2.5">
          Professional Summary
        </p>
        <div className="space-y-1.5">
          <div className="h-2 bg-gray-100 rounded-full w-full" />
          <div className="h-2 bg-gray-100 rounded-full w-[92%]" />
          <div className="h-2 bg-gray-100 rounded-full w-[78%]" />
        </div>
      </div>

      <div>
        <p className="text-[10px] font-bold tracking-[0.12em] text-gray-400 uppercase mb-2.5">
          Experience
        </p>
        <div className="flex items-start justify-between mb-1.5">
          <div>
            <p className="text-sm font-semibold text-gray-800">Frontend Developer</p>
            <p className="text-xs text-gray-400">Acme Corp · 2022 – Present</p>
          </div>
          <span className="text-[10px] font-medium text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md">Current</span>
        </div>
        <div className="space-y-1.5 mt-2">
          <div className="h-2 bg-gray-100 rounded-full w-full" />
          <div className="h-2 bg-gray-100 rounded-full w-[85%]" />
        </div>
      </div>

      <div>
        <p className="text-[10px] font-bold tracking-[0.12em] text-gray-400 uppercase mb-2.5">
          Technical Skills
        </p>
        <div className="flex flex-wrap gap-1.5">
          {skills.map((s) => (
            <span key={s} className="text-xs font-medium bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-md border border-indigo-100">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* Floating ATS score badge */}
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute -bottom-6 -left-5 sm:-left-8 bg-white shadow-xl shadow-gray-200/80 border border-gray-100 rounded-xl p-3.5"
    >
      <div className="flex items-center gap-3">
        <div className="bg-green-50 p-2.5 rounded-lg">
          <Target className="text-green-600" size={20} />
        </div>
        <div>
          <p className="text-[10px] text-gray-400 font-medium">ATS Score</p>
          <p className="text-xl font-bold text-gray-900 leading-none mt-0.5">94<span className="text-sm text-gray-400 font-medium">/100</span></p>
        </div>
      </div>
    </motion.div>

    {/* Floating AI badge */}
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      className="absolute -top-4 -right-4 sm:-right-6 bg-white shadow-xl shadow-gray-200/80 border border-gray-100 rounded-xl px-3 py-2.5 flex items-center gap-2"
    >
      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
        <Sparkles size={12} className="text-white" />
      </div>
      <span className="text-xs font-semibold text-gray-700">AI Optimised</span>
    </motion.div>
  </div>
)

/* ─── Page ───────────────────────────────────────────────────── */
const Home = () => (
  <main className="overflow-hidden bg-white">

    {/* ── HERO ─────────────────────────────────────────────────── */}
    <section className="relative">
      {/* Background glows */}
      <div className="pointer-events-none absolute -top-32 -right-32 w-[520px] h-[520px] bg-indigo-100/50 rounded-full blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 -left-20 w-72 h-72 bg-violet-100/40 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32 md:pt-28 md:pb-40">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">

          {/* Left — copy */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-6"
            >
              <Sparkles size={13} />
              AI-Powered Resume Builder
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[66px] font-bold tracking-tight leading-[1.1] text-gray-950"
            >
              Build a Resume
              <span className="block text-indigo-600 mt-1">That Gets You Hired.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base sm:text-lg text-gray-500 leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              Create professional, ATS-friendly resumes with AI. Optimise your skills,
              match job descriptions and take the next step in your career.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 mt-8"
            >
              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-2.5 bg-indigo-600 text-white px-6 py-3.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-200/70 hover:bg-indigo-700 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-200 transition-all duration-200"
              >
                Build My Resume
                <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700 transition-all duration-200"
              >
                Explore Features
                <ArrowUpRight size={16} />
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap justify-center lg:justify-start gap-5 mt-7 text-sm text-gray-500"
            >
              {[
                { icon: CheckCircle2, label: 'ATS Friendly' },
                { icon: CheckCircle2, label: 'AI Powered' },
                { icon: ShieldCheck, label: 'Easy to Use' },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="flex items-center gap-1.5">
                  <Icon size={15} className="text-green-500" />
                  {label}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — resume mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: 'easeOut' }}
            className="relative max-w-lg w-full mx-auto mt-8 lg:mt-0"
          >
            <div className="absolute inset-0 bg-indigo-200/30 blur-3xl rounded-full scale-90" />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative pb-8"
            >
              <ResumeMockup />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>

    {/* ── FEATURES ─────────────────────────────────────────────── */}
    <section id="features" className="bg-[#F8FAFC] py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-bold tracking-[0.15em] text-indigo-600 uppercase">Features</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mt-3">
            Everything You Need to
            <span className="text-indigo-600"> Stand Out.</span>
          </h2>
          <p className="text-gray-500 mt-4 leading-relaxed">
            Powerful AI tools to create, optimise and manage your career profile.
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((f) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.22 }}
                className={`group bg-white border border-gray-100 rounded-2xl p-7 ${f.border} hover:shadow-xl ${f.shadow} transition-all duration-300 cursor-default`}
              >
                <div className={`w-11 h-11 flex items-center justify-center rounded-xl ${f.accent} group-hover:scale-110 transition-transform duration-200`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-base font-bold text-gray-900 mt-5">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mt-2">{f.description}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Learn more <ArrowRight size={13} />
                </div>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>

    {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
    <section id="how-it-works" className="py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-bold tracking-[0.15em] text-indigo-600 uppercase">Simple Process</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mt-3">
            Your Dream Job Starts Here.
          </h2>
          <p className="text-gray-500 mt-4">Three simple steps to a better resume.</p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-6 relative"
        >
          {/* Connector line — desktop only */}
          <div className="hidden md:block absolute top-10 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-indigo-200 via-violet-200 to-indigo-200" />

          {steps.map((step) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                variants={fadeUp}
                className="relative text-center bg-white border border-gray-100 rounded-2xl p-8 hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300"
              >
                <div className="relative inline-flex">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200/70 mx-auto">
                    <Icon size={26} />
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white border-2 border-indigo-200 text-[9px] font-bold text-indigo-600 flex items-center justify-center">
                    {step.number.slice(1)}
                  </span>
                </div>
                <span className="block text-xs font-bold tracking-[0.12em] text-indigo-500 uppercase mt-6">
                  Step {step.number}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mt-1.5">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mt-2.5">{step.description}</p>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>

    {/* ── CTA ──────────────────────────────────────────────────── */}
    <section id="about" className="px-5 sm:px-8 pb-24 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-8 py-16 sm:px-14 sm:py-20 text-center relative overflow-hidden"
      >
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 bg-violet-400/20 rounded-full blur-3xl" />
        {/* Subtle grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        />

        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/15 mb-6">
            <Sparkles className="text-white" size={24} />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight tracking-tight">
            Ready to Build Your Next Opportunity?
          </h2>
          <p className="text-indigo-100 mt-5 max-w-xl mx-auto leading-relaxed text-base">
            Create a resume that showcases your potential and helps you land the role you deserve.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2.5 bg-white text-indigo-700 px-7 py-3.5 rounded-xl text-sm font-bold mt-8 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-indigo-900/30 transition-all duration-200"
          >
            Get Started for Free
            <ArrowRight size={17} />
          </Link>
          <p className="text-indigo-200/70 text-xs mt-4">No credit card required · Free forever plan</p>
        </div>
      </motion.div>
    </section>

  </main>
)

export default Home
