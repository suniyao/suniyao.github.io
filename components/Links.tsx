'use client'
import Link from "next/link";
import { usePathname } from 'next/navigation'

type LinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

export function CustomLink({ href, className, children }: LinkProps) {
  return (
    <Link href={href} className={`inline-link ${className ?? ""}`}>
      {children}
    </Link>
  );
}

export function NavLink({ href, className, children }: LinkProps) {
  const pathname = usePathname()
  return (
    <Link href={href} className={`${pathname === href ? "underline decoration-accent underline-offset-4 hover:no-underline" : ""} ${className || ""} relative hover:text-accent focus-visible:text-accent dark:hover:text-white transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-[2px] after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100`}>
      {children}
    </Link>
  );
}