import { Link } from 'react-router-dom'
import { FileText, Globe, ExternalLink, Link2 } from 'lucide-react'

const footerLinks = {
  Platform: [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'About', href: '#about' },
  ],
  Account: [
    { label: 'Log in', to: '/login' },
    { label: 'Register', to: '/register' },
  ],
}

const socials = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: ExternalLink, href: '#', label: 'Twitter / X' },
  { icon: Link2, href: '#', label: 'LinkedIn' },
]

const Footer = () => (
  <footer className="bg-gray-950 text-gray-400">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-10">

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800">

        {/* Brand */}
        <div className="lg:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <FileText size={18} className="text-white" strokeWidth={2.2} />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Resu<span className="text-indigo-400">mate</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed max-w-xs mt-4">
            Your AI-powered career partner. Build better resumes, improve your ATS score
            and move closer to your dream job.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white transition-all duration-200"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([heading, items]) => (
          <div key={heading}>
            <h3 className="text-white text-sm font-semibold mb-4">{heading}</h3>
            <ul className="flex flex-col gap-2.5">
              {items.map((item) => (
                <li key={item.label}>
                  {'to' in item ? (
                    <Link
                      to={item.to}
                      className="text-sm hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="text-sm hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}

      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-7 text-xs text-gray-600">
        <p>© {new Date().getFullYear()} Resumate. All rights reserved.</p>
        <p>Built with React, FastAPI &amp; AI.</p>
      </div>

    </div>
  </footer>
)

export default Footer
