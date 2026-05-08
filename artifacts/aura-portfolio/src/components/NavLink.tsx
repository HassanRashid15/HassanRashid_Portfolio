import { Link, useLocation } from "wouter";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkCompatProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  activeClassName?: string;
  pendingClassName?: string;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ className, activeClassName, pendingClassName, href, ...props }, ref) => {
    const [location] = useLocation();
    const isActive = location === href;
    
    return (
      <Link
        href={href}
        className={cn(className, isActive && activeClassName)}
        {...(props as any)}
      />
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };
