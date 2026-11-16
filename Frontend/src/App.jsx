import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronRight, Download,
  FileText, LayoutTemplate, Menu, Plus, Search, ShieldCheck, Sparkles,
  Target, Trash2, UserRound, BriefcaseBusiness, GraduationCap, Code2,
  X, Eye, Save, WandSparkles, Linkedin, Mail, Phone, MapPin
} from 'lucide-react';
import './App.css';

const STORAGE_KEY = 'resumate-workspace-v3';
const blankResume = {
  name: '', role: '', email: '', phone: '', location: '', linkedin: '', website: '',
  summary: '', skills: [], experience: [], education: [], projects: []
};
const makeId = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`;

function Logo({ onClick }) {
  return <button className="brand" onClick={onClick} aria-label="Resumate home">
    <span className="brand-mark"><FileText size={19} strokeWidth={2.4}/></span>
    <span>resu<span>mate</span></span>
  </button>;
}

function ResumeMockup() {
  return <div className="hero-art" aria-label="Illustration of a resume preview">
    <div className="art-glow" />
    <div className="floating-tag tag-ai"><Sparkles size={15}/> AI assisted</div>
    <div className="floating-tag tag-match"><span className="match-dot"/> Role match <b>86%</b></div>
    <div className="mock-window">
      <div className="mock-top"><span className="window-dots"><i/><i/><i/></span><span>RESUME PREVIEW</span><span className="mock-status"><Check size={12}/> READY</span></div>
      <div className="mock-resume">
        <h3>Alex Morgan</h3><h4>Product Designer</h4>
        <div className="mock-contact">alex@email.com <i/> New York, NY <i/> linkedin.com/in/alexmorgan</div>
        <div className="mock-rule"/>
        <div className="mock-section-title">PROFESSIONAL SUMMARY</div>
        <div className="skeleton long"/><div className="skeleton medium"/><div className="skeleton short"/>
        <div className="mock-section-title space">EXPERIENCE</div>
        <div className="mock-job"><b>Senior Product Designer</b><span>2022 — Present</span></div>
        <div className="skeleton long"/><div className="skeleton medium"/>
        <div className="mock-section-title space">CORE SKILLS</div>
        <div className="mock-chips"><i>Product Design</i><i>Figma</i><i>Research</i><i>Prototyping</i></div>
      </div>
    </div>
    <div className="floating-score"><span><Target size={18}/></span><div><small>Keyword match</small><strong>86<span>/100</span></strong></div></div>
  </div>;
}

const featureList = [
  { icon: LayoutTemplate, title: 'A resume that looks the part', desc: 'Build a clean, professional resume with a live preview and a layout that keeps the focus on your experience.' },
  { icon: Target, title: 'Understand role alignment', desc: 'Compare your resume with a job description and identify important terms you may have missed.' },
  { icon: WandSparkles, title: 'Write with more clarity', desc: 'Turn rough notes into focused summaries and stronger achievement bullets with practical guidance.' },
  { icon: ShieldCheck, title: 'ATS-conscious structure', desc: 'Use familiar headings, readable formatting and a simple document structure that is easy to scan.' },
  { icon: Save, title: 'Your work stays yours', desc: 'Your draft is saved in this browser. No account or upload is required for this local version.' },
  { icon: Download, title: 'Export when ready', desc: 'Print or save your finished resume as a PDF directly from your browser.' },
];

function Landing({ onStart }) {
  return <>
    <main>
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14}/> YOUR NEXT CHAPTER STARTS HERE</div>
            <h1>Make your experience <em>stand out.</em></h1>
            <p className="hero-description">Create a polished resume, tailor it to the role you want, and present your skills with confidence.</p>
            <div className="hero-actions">
              <button className="button button-primary button-large" onClick={onStart}>Build my resume <ArrowRight size={17}/></button>
              <a className="button button-secondary button-large" href="#features">Explore features <ArrowUpRight size={17}/></a>
            </div>
            <div className="trust-row"><span><CheckCircle2/> No account required</span><span><CheckCircle2/> Saved in your browser</span></div>
          </div>
          <ResumeMockup/>
        </div>
        <div className="hero-bottom"><span>DESIGNED FOR YOUR NEXT OPPORTUNITY</span><div><i/> SIMPLE <i/> PROFESSIONAL <i/> YOURS</div></div>
      </section>
      <section className="features-section" id="features">
        <div className="section-container">
          <div className="section-heading"><div className="eyebrow">TOOLS THAT MOVE YOU FORWARD</div><h2>Everything you need to <em>show up strong.</em></h2><p>Thoughtful tools for every step between a blank page and your next application.</p></div>
          <div className="feature-grid">{featureList.map(({icon:Icon,title,desc},i)=><article className="feature-card" key={title}><div className={`feature-icon feature-icon-${i}`}><Icon size={21}/></div><h3>{title}</h3><p>{desc}</p><span className="feature-number">0{i+1}</span></article>)}</div>
        </div>
      </section>
      <section className="cta-section"><div className="cta-inner"><div><div className="eyebrow eyebrow-light">READY WHEN YOU ARE</div><h2>Your next opportunity deserves your best story.</h2><p>Start with what you have. Refine it as you go.</p></div><button className="button button-white button-large" onClick={onStart}>Create my resume <ArrowRight size={17}/></button></div></section>
    </main>
  </>;
}

function TextField({ label, value, onChange, placeholder, type='text', rows }) {
  return <label className="field"><span>{label}</span>{rows ? <textarea rows={rows} value={value || ''} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/> : <input type={type} value={value || ''} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/>}</label>;
}
function SectionLabel({ icon:Icon, title, note }) { return <div className="editor-section-label"><span className="editor-section-icon"><Icon size={17}/></span><div><h3>{title}</h3>{note&&<p>{note}</p>}</div></div>; }
function ResumeSection({ title, children }) { return <section className="paper-section"><h3>{title}</h3>{children}</section>; }

function ResumePreview({ data }) {
  const contacts = [data.email,data.phone,data.location,data.linkedin,data.website].filter(Boolean);
  const hasData = data.name || data.role || data.summary || data.skills.length || data.experience.length || data.education.length || data.projects.length;
  return <article className="resume-paper"/>}