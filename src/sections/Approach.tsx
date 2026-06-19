import { useEffect, useRef, useState } from "react";

export type ApproachPhase = {
  title: string;
  label: string;
  description: string;
  colors: string[]; // Gradient colors e.g. ["#10b981", "#047857"]
  themeClass: string; // e.g. "from-emerald-950/20 to-emerald-900/10 border-emerald-500/20 text-emerald-400"
};

export const defaultApproachPhases: ApproachPhase[] = [
  {
    title: "Planning & Strategy",
    label: "Phase 1",
    description:
      "We'll collaborate to map out your website's goals, target audience, and key functionalities. We'll discuss things like site structure, navigation, and content requirements.",
    colors: ["#10b981", "#059669"], // Emerald
    themeClass: "from-emerald-950/40 to-emerald-900/20 border-emerald-500/30 text-emerald-400",
  },
  {
    title: "Deployment & Progress Update",
    label: "Phase 2",
    description:
      "Once we agree on the plan, I cue my lofi playlist and dive into coding. From initial sketches to polished code, I keep you updated every step of the way.",
    colors: ["#ec4899", "#d946ef"], // Pink / Purple
    themeClass: "from-pink-950/40 to-fuchsia-900/20 border-pink-500/30 text-pink-400",
  },
  {
    title: "Development & Launch",
    label: "Phase 3",
    description:
      "This is where the magic happens! Based on the approved design, I'll translate everything into functional code, building your website from the ground up.",
    colors: ["#0ea5e9", "#38bdf8"], // Sky blue
    themeClass: "from-sky-950/40 to-blue-900/20 border-sky-500/30 text-sky-400",
  },
];

export const Approach = () => {
  return (
    <section className="c-space my-20" id="approach">
      <div className="w-full text-white-600">
        <h3 className="head-text mb-4">
          My <span className="text-emerald-400">Approach</span>
        </h3>
        <p className="text-gray-400 max-w-xl mb-12">
          How I turn design concepts, blueprints, and ideas into functional, production-ready web platforms.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          {defaultApproachPhases.map((phase) => (
            <PhaseCard key={phase.title} {...phase} />
          ))}
        </div>
      </div>
    </section>
  );
};

const PhaseCard = ({ title, label, description, colors, themeClass }: ApproachPhase) => {
  const [hovered, setHovered] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  // Handle Canvas Dots Reveal Animation on Hover
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw dot grid pattern
      const dotSpacing = 16;
      const dotRadius = 1.2;

      for (let x = 8; x < width; x += dotSpacing) {
        for (let y = 8; y < height; y += dotSpacing) {
          // Calculate distance from mouse to dot
          const dx = mousePos.current.x - x;
          const dy = mousePos.current.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Reveal radius of 140px around mouse
          const maxDist = 140;
          let opacity = 0.08; // default dot opacity

          if (hovered && dist < maxDist) {
            opacity = 0.08 + (1 - dist / maxDist) * 0.8;
          }

          ctx.fillStyle = hovered && dist < maxDist 
            ? colors[0] 
            : "#ffffff";
          ctx.globalAlpha = opacity;
          ctx.beginPath();
          ctx.arc(x, y, hovered && dist < maxDist ? dotRadius * 1.5 : dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw glowing radial gradient under mouse
      if (hovered) {
        ctx.globalAlpha = 0.15;
        const gradient = ctx.createRadialGradient(
          mousePos.current.x,
          mousePos.current.y,
          10,
          mousePos.current.x,
          mousePos.current.y,
          120
        );
        gradient.addColorStop(0, colors[0]);
        gradient.addColorStop(0.5, colors[1]);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mousePos.current.x, mousePos.current.y, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [hovered, colors]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mousePos.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={`group relative mx-auto flex w-full flex-col justify-between overflow-hidden rounded-3xl border bg-black-200 p-8 min-h-[380px] lg:min-h-[460px] transition-all duration-500 hover:shadow-[0_0_30px_rgba(16,185,129,0.05)] cursor-pointer ${themeClass.split(" ")[2]}`}
    >
      {/* Absolute Corner Crosshair Icons for Aceternity Style */}
      <CornerIcon className="absolute -left-2 -top-2 h-5 w-5 text-neutral-600 transition-colors duration-300 group-hover:text-emerald-400" />
      <CornerIcon className="absolute -bottom-2 -left-2 h-5 w-5 text-neutral-600 transition-colors duration-300 group-hover:text-emerald-400" />
      <CornerIcon className="absolute -right-2 -top-2 h-5 w-5 text-neutral-600 transition-colors duration-300 group-hover:text-emerald-400" />
      <CornerIcon className="absolute -bottom-2 -right-2 h-5 w-5 text-neutral-600 transition-colors duration-300 group-hover:text-emerald-400" />

      {/* HTML5 Canvas Reveal Effect Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full pointer-events-none z-0 transition-opacity duration-500"
      />

      {/* Card Body */}
      <div className="relative z-10 flex flex-col justify-between h-full w-full">
        {/* Phase Badge Container */}
        <div className="transition duration-500 transform group-hover:-translate-y-2">
          {/* Magic Button Look-alike Badge */}
          <div className="relative inline-flex overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
            <span className={`absolute inset-0 animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#34d399_0%,#10b981_50%,#34d399_100%)]`} />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-3xl">
              {label}
            </span>
          </div>
        </div>

        {/* Content Section - Reveal/Move up on hover */}
        <div className="mt-8 transition-all duration-500 transform translate-y-6 group-hover:translate-y-0">
          <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300">
            {title}
          </h4>
          
          <p className="text-neutral-400 text-sm leading-relaxed opacity-0 max-h-0 overflow-hidden transition-all duration-500 group-hover:opacity-100 group-hover:max-h-[200px] group-hover:mt-2">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export const CornerIcon = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};
