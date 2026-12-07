"use client";

import { memo } from "react";
import { Linkedin, Github, Heart, Instagram, Mail } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export const Footer = memo(function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: "https://github.com/HassanRashid15?tab=repositories", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/hassan-rashid-61136823b/", label: "LinkedIn" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: FaXTwitter, href: "https://x.com", label: "X" },
    { icon: Mail, href: "mailto:hassanrashid0018@gmail.com", label: "Email" },
  ];

  return (
    <footer id="site-footer" className="pt-12 md:pt-16 pb-2 px-3 md:px-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <TooltipProvider delayDuration={150}>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Tooltip key={social.label}>
                    <TooltipTrigger asChild>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg transition-colors hover:text-primary cursor-pointer"
                        aria-label={social.label}
                      >
                        <Icon className="w-5 h-5 text-white hover:text-primary transition-colors" />
                      </a>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="bg-background text-foreground border-border">
                      {social.label}
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </TooltipProvider>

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
