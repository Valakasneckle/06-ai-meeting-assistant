import Link from "next/link";
import { Zap, X, ExternalLink, GitBranch } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Security", href: "/security" },
    { label: "Changelog", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "/contact" },
  ],
  Integrations: [
    { label: "Zoom", href: "#" },
    { label: "Google Meet", href: "#" },
    { label: "Slack", href: "#" },
    { label: "Notion", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "GDPR", href: "/security" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-btn flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-[17px] tracking-tight">
                MeetMind <span className="text-[#0ea5e9]">AI</span>
              </span>
            </Link>
            <p className="text-[14px] text-[#94a3b8] leading-relaxed mb-6 max-w-[260px]">
              Turn every meeting into clear decisions and action items. Built for teams that move fast.
            </p>
            <div className="flex items-center gap-3">
              {[X, ExternalLink, GitBranch].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-[#1e293b] hover:bg-[#334155] flex items-center justify-center transition-colors duration-150"
                  aria-label="Social link"
                >
                  <Icon className="w-4 h-4 text-[#94a3b8]" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-[12px] font-semibold text-[#64748b] uppercase tracking-wider mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-[#94a3b8] hover:text-white transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#1e293b] mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-[#64748b]">
            © 2026 MeetMind AI, Inc. All rights reserved.
          </p>
          <p className="text-[13px] text-[#64748b]">
            Made with precision for high-performing teams
          </p>
        </div>
      </div>
    </footer>
  );
}
