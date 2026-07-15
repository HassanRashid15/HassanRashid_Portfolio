import { memo } from "react";
import { Linkedin, Twitter, Github, Heart } from "lucide-react";

export const Footer = memo(function Footer() {
  const currentYear = new Date().getFullYear();

  // ✅ Properly typed social links
  const socialLinks = [
    { icon: Github, href: "https://github.com/HassanRashid15?tab=repositories", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/hassan-rashid-61136823b/", label: "LinkedIn" },
    { icon: Twitter, href: "https://x.com", label: "X" },
  ];

  return (
    <footer className="py-8 pb-4 px-3 md:px-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg transition-colors hover:text-primary"
                  aria-label={social.label}
                >
                  <Icon className="w-5 h-5 text-white hover:text-primary transition-colors" />
                </a>
              );
            })}
          </div>

          {/* Copyright */}
          <div className="text-center w-full">
            <p className="font-medium text-white text-sm flex items-center gap-2 justify-center">
              &copy; {currentYear} All Rights Reserved. Made with
              <span className="inline-flex items-center justify-center w-5 h-5">
                <Heart className="w-4 h-4 text-destructive fill-destructive" />
              </span>
              by{" "}
              <span className="text-primary font-bold text-lg">
                HRTECH.
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";