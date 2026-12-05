import { Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { isFilled } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

export function Footer() {
  const { contact, profile } = usePortfolio();
  const links = [
    isFilled(contact.linkedin) && { href: contact.linkedin, label: "LinkedIn", Icon: FaLinkedin },
    isFilled(contact.github) && { href: contact.github, label: "GitHub", Icon: SiGithub },
    isFilled(contact.email) && { href: `mailto:${contact.email}`, label: "Correo electrónico", Icon: Mail },
  ].filter(Boolean) as { href: string; label: string; Icon: React.ComponentType<{ className?: string }> }[];
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <span className="font-display text-2xl font-bold text-gradient">{profile.initials}</span>
        {links.length > 0 && (
          <ul className="flex gap-4">
            {links.map(({ href, label, Icon }) => (
              <li key={label}><a href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-muted-foreground transition-colors hover:text-primary"><Icon className="h-5 w-5" /></a></li>
            ))}
          </ul>
        )}
      </div>
      <hr className="my-6 border-border" />
      <p className="text-center text-sm text-muted-foreground">© {new Date().getFullYear()} {profile.name}. Todos los derechos reservados.</p>
      {isFilled(contact.email) && (
        <p className="mt-2 text-center">
          <a href={`mailto:${contact.email}`} className="text-sm text-muted-foreground transition-colors hover:text-primary">
            {contact.email}
          </a>
        </p>
      )}
    </footer>
  );
}
