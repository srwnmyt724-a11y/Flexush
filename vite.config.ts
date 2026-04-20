import { useState, useEffect, useRef, type ReactNode } from "react";
import profileAvatar from "@/assets/profile-avatar.png";
import { DiscordIcon, KickIcon, DonateIcon, YoutubeIcon, TiktokIcon, UnbanIcon } from "@/components/PlatformIcons";

interface LinkItem {
  title: string;
  subtitle?: string;
  url: string;
  colorVar: string;
  icon: ReactNode;
}

const links: LinkItem[] = [
  {
    title: "הדיסקורד הרשמי",
    url: "https://discord.gg/cXsH4SP3hW",
    colorVar: "var(--discord)",
    icon: <DiscordIcon className="h-6 w-6" />,
  },
  {
    title: "Kick - לייבים",
    url: "https://kick.com/f1exush",
    colorVar: "var(--kick)",
    icon: <KickIcon className="h-6 w-6" />,
  },
  {
    title: "בקשת אנבאן",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSfghYAyz9PEUIl9_MV7gzn_EsHbrd-xUvWtZT4QJHymKyar_w/viewform?usp=publish-editor",
    colorVar: "0 0% 100%",
    icon: <UnbanIcon className="h-6 w-6" />,
  },
  {
    title: "הערוץ הרשמי",
    url: "https://www.youtube.com/@Flexy14209",
    colorVar: "var(--youtube)",
    icon: <YoutubeIcon className="h-6 w-6" />,
  },
  {
    title: "ערוץ הקליפים",
    url: "https://www.youtube.com/@Flexyclip",
    colorVar: "var(--youtube)",
    icon: <YoutubeIcon className="h-6 w-6" />,
  },
  {
    title: "Tiktok – טיקטוק",
    url: "https://www.tiktok.com/@notflexy_",
    colorVar: "var(--tiktok)",
    icon: <TiktokIcon className="h-6 w-6" />,
  },
];

const particleField = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 100}%`,
  top: `${(i * 29 + 13) % 100}%`,
  size: 2 + (i % 3) * 2,
  delay: `${(i % 8) * 0.45}s`,
  duration: `${5 + (i % 5)}s`,
}));

const LinkCard = ({ link }: { link: LinkItem }) => {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        block w-full rounded-xl border border-border
        bg-gradient-to-r from-secondary to-card
        px-6 py-4 text-center transition-all duration-300 ease-out
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
        ${isPressed ? "scale-[0.97]" : "hover:scale-[1.02]"}
      `}
      onClick={(e) => {
        e.preventDefault();
        window.open(link.url, "_blank", "noopener,noreferrer");
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 0 20px hsl(${link.colorVar} / 0.4), 0 0 40px hsl(${link.colorVar} / 0.15)`;
        e.currentTarget.style.borderColor = `hsl(${link.colorVar} / 0.5)`;
      }}
      onMouseLeave={(e) => {
        setIsPressed(false);
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "";
      }}>
      <div className="flex items-center justify-center gap-3" style={{ color: `hsl(${link.colorVar})` }}>
        {link.icon}
        <p className="text-lg font-bold">{link.title}</p>
      </div>
      {link.subtitle && <p className="mt-1 text-sm text-muted-foreground">{link.subtitle}</p>}
    </a>
  );
};

const Index = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const spotlight = spotlightRef.current;
    if (!container || !spotlight) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      spotlight.style.opacity = "1";
      spotlight.style.background = `radial-gradient(350px circle at ${x}px ${y}px, hsl(270 60% 50% / 0.12), transparent 60%)`;
    };

    const handleMouseLeave = () => {
      spotlight.style.opacity = "0";
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center px-4 py-12 overflow-hidden"
      style={{ background: "linear-gradient(135deg, hsl(220 30% 6%) 0%, hsl(260 40% 8%) 30%, hsl(220 35% 7%) 60%, hsl(280 30% 6%) 100%)" }}>
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{ opacity: 0 }}
      />

      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden" aria-hidden="true">
        {particleField.map((particle) => (
          <span
            key={particle.id}
            className="particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <div
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, hsl(270 60% 50% / 0.4), transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, hsl(200 80% 50% / 0.3), transparent 70%)" }}
      />

      <div className="relative z-10 mb-8 flex flex-col items-center">
        <div className="mb-4 h-28 w-28 overflow-hidden rounded-full border-2 border-primary/40 shadow-lg shadow-primary/10 opacity-0 animate-scale-fade-in" style={{ animationDelay: "0.1s" }}>
          <img src={profileAvatar} alt="Flexy" className="h-full w-full object-cover" />
        </div>
        <h1 className="text-3xl font-black text-foreground tracking-tight opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>Flexy</h1>
        <span className="text-lg font-medium text-muted-foreground tracking-widest uppercase opacity-0 animate-slide-fade-in" style={{ animationDelay: "0.6s" }}>כל הקישורים שלי</span>
      </div>

      <div className="relative z-10 flex w-full max-w-lg flex-col gap-3">
        {links.map((link, i) => (
          <div key={i} className="opacity-0 animate-fade-in-up" style={{ animationDelay: `${0.7 + i * 0.1}s` }}>
            <LinkCard link={link} />
          </div>
        ))}
      </div>

      <footer className="relative z-10 mt-12 text-center text-sm text-muted-foreground/60 opacity-0 animate-fade-in" style={{ animationDelay: "1.3s" }}>
        © 2026 Flexy Links
      </footer>
    </div>
  );
};

export default Index;
