import { Shield, Github, Twitter, Linkedin } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Security Scanner", href: "#tools" },
    { label: "Pricing", href: "#pricing" },
    { label: "API Docs", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "Community", href: "#" },
    { label: "Support", href: "#" },
    { label: "Status", href: "#" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Security", href: "#" },
    { label: "Cookies", href: "#" },
  ],
};

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

const Footer = () => {
  return (
    <footer className="bg-void-canvas border-t border-almost-white/10">
      <div className="container mx-auto px-4 py-20 max-w-[1200px]">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-6">
            <a href="/" className="flex items-center gap-2">
              <span className="text-[20px] font-medium font-sans text-almost-white tracking-tight">
                Argus AI
              </span>
            </a>
            <p className="text-[14px] text-almost-white/50 font-sans leading-[1.6]">
              Your intelligent security copilot for modern development.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-almost-white/50 hover:text-almost-white transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-sans text-[12px] uppercase tracking-[0.07em] text-almost-white font-medium mb-6">
                {category}
              </h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-sans text-[14px] text-steel hover:text-almost-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-20 pt-8 border-t border-almost-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-sans text-[14px] text-steel">
            © {new Date().getFullYear()} Argus AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-sans text-[14px] text-steel hover:text-almost-white">
              Status: All systems operational
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
