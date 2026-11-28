import { useCallback, useEffect, useRef, useState } from "react";
import { useHashLocation } from "@/hooks/use-hash-location";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight, LayoutDashboard, Smartphone, Palette, Gamepad2, MessagesSquare } from "lucide-react";
import TiltCard from "@/components/TiltCard";

const FILTERS = ["All", "Landing Page", "Web Design", "Mobile App", "Branding"] as const;

const toolColors: Record<string, string> = {
  "Figma":              "text-violet-400 bg-violet-400/10 border-violet-400/20",
  "Adobe Illustrator":  "text-orange-400 bg-orange-400/10 border-orange-400/20",
  "Adobe Photoshop":    "text-sky-400 bg-sky-400/10 border-sky-400/20",
  "Brand Identity":     "text-pink-400 bg-pink-400/10 border-pink-400/20",
  "Logo Design":        "text-amber-400 bg-amber-400/10 border-amber-400/20",
  "Typography":         "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  "UX Research":        "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  "Interaction Design": "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
  "Prototyping":        "text-rose-400 bg-rose-400/10 border-rose-400/20",
  "Web Design":         "text-teal-400 bg-teal-400/10 border-teal-400/20",
  "UI Design":          "text-purple-400 bg-purple-400/10 border-purple-400/20",
  "Branding":           "text-fuchsia-400 bg-fuchsia-400/10 border-fuchsia-400/20",
  "Notion":             "text-stone-300 bg-stone-300/10 border-stone-300/20",
  "Information Architecture": "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  "Stationery":         "text-lime-400 bg-lime-400/10 border-lime-400/20",
};

const getToolColor = (tool: string) =>
  toolColors[tool] ?? "text-muted-foreground bg-muted border-border";

const getGroupHoverClasses = (chipColor?: string) => {
  if (!chipColor) return "";
  return chipColor.split(" ").map(cls => `group-hover:${cls}`).join(" ");
};

export const projects = [
  {
    id: 6,
    name: "Koel",
    subtitle: "AI Front Desk Landing Page",
    description: "A landing page for an AI front desk that answers calls, texts and chats for small clinics. I designed it and coded it in React, with a live demo, pricing, and sign up pages.",
    tools: ["UI Design", "Web Design", "Prototyping", "Interaction Design"],
    category: "Landing Page",
    badge: "Concept",
    gradient: "from-[#0C3A2E]/40 via-[#2FA37A]/15 to-[#F5A524]/10",
    accent: "from-[#0C3A2E] to-[#F5A524]",
    icon: MessagesSquare,
    href: "/concept/koel",
    thumbnail: "/koel-thumbnail.png",
    chipColor: "text-[#2FA37A] bg-[#2FA37A]/10 border-[#2FA37A]/20",
  },
  {
    id: 1,
    name: "PayGoDash",
    subtitle: "Website Design",
    description: "A fintech dashboard website, redesigned for clarity and conversion. Clean data visuals, simple navigation, and a bold identity.",
    tools: ["Figma", "UI Design", "Prototyping", "Branding"],
    category: "Web Design",
    badge: "Case Study",
    gradient: "from-[#6366F1]/20 via-[#a855f7]/10 to-[#6366F1]/5",
    accent: "from-[#6366F1] to-[#a855f7]",
    icon: LayoutDashboard,
    href: "/case-study/paygo-dash",
    thumbnail: "/paygo-dash-thumbnail.png",
    chipColor: "text-[#6366F1] bg-[#6366F1]/10 border-[#6366F1]/20",
  },
  {
    id: 3,
    name: "Lumen",
    subtitle: "IoT Companion App",
    description: "A smart-home app with a guided 60-second pairing flow. 7 of 7 test users paired a device without help.",
    tools: ["Figma", "UX Research", "Interaction Design", "Prototyping"],
    category: "Mobile App",
    badge: "Design Project",
    gradient: "from-[#FF8A3D]/25 via-amber-300/15 to-orange-200/10",
    accent: "from-[#FF8A3D] to-amber-400",
    icon: Smartphone,
    href: "/case-study/lumen",
    thumbnail: "/lumen-thumbnail.png",
    chipColor: "text-[#FF8A3D] bg-[#FF8A3D]/10 border-[#FF8A3D]/20",
    screens: [
      "/lumen/Timer connecting deivces.png",
      "/lumen/Home- listing devices.png",
      "/lumen/Scene.png",
    ],
  },
  {
    id: 2,
    name: "Jsoor",
    subtitle: "Brand Guidelines",
    description: "Brand identity for Jsoor Global, a GCC consultancy for startups and SMEs. Logo system, colour palette, typography, and stationery.",
    tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Brand Identity", "Logo Design", "Typography"],
    category: "Branding",
    badge: "Brand Guidelines",
    gradient: "from-[#00796B]/30 via-[#00796B]/15 to-[#AAF2E3]/10",
    accent: "from-[#00796B] to-[#AAF2E3]",
    icon: Palette,
    href: "/brand-guide/jsoor",
    thumbnail: "/jsoor/01.png",
    chipColor: "text-[#00796B] bg-[#00796B]/10 border-[#00796B]/20",
  },
  {
    id: 4,
    name: "Nicotina",
    subtitle: "Gamified Quit-Smoking App",
    description: "A gamified quit-smoking app for iOS and Android. A veggie mascot tracks habits, money saved, and lung health across 29 screens.",
    tools: ["Figma", "UX Research", "Interaction Design", "Prototyping", "Notion"],
    category: "Mobile App",
    badge: "Project",
    gradient: "from-[#3DCB7A]/20 via-[#FF5A5F]/10 to-[#3DCB7A]/5",
    accent: "from-[#3DCB7A] to-[#FF5A5F]",
    icon: Gamepad2,
    href: "/case-study/nicotina",
    thumbnail: "/nicotina/thumbnail.png",
    chipColor: "text-[#3DCB7A] bg-[#3DCB7A]/10 border-[#3DCB7A]/20",
  },
  {
    id: 5,
    name: "Serene",
    subtitle: "Mental Health & Self-Care Companion",
    description: "A mental health app that connects clients with licensed therapists. It also tracks sleep, mood, and activity across 25 screens.",
    tools: ["Figma", "UX Research", "Interaction Design", "Prototyping", "Information Architecture"],
    category: "Mobile App",
    badge: "Design Project",
    gradient: "from-[#5E8B7E]/25 via-[#C3D9D1]/15 to-[#F5F2EC]/10",
    accent: "from-[#5E8B7E] to-[#C3D9D1]",
    icon: Smartphone,
    href: "/case-study/serene",
    thumbnail: "/serene-thumbnail.png",
    chipColor: "text-[#5E8B7E] bg-[#5E8B7E]/10 border-[#5E8B7E]/20",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [, navigate] = useHashLocation();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const updateEnds = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    updateEnds();
  }, [filtered.length, updateEnds]);

  const selectFilter = (f: (typeof FILTERS)[number]) => {
    setFilter(f);
    scrollRef.current?.scrollTo({ left: 0 });
  };

  const scrollByCard = (dir: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 380) + 24), behavior: "smooth" });
  };

  const openProject = (project: (typeof projects)[number]) => {
    if (project.href) {
      sessionStorage.setItem("scroll_to_projects", "true");
      navigate(project.href);
    } else if ((project as any).externalHref) {
      window.open((project as any).externalHref, "_blank", "noopener");
    }
  };

  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
  const getAssetUrl = (url: string) => {
    if (!url) return "";
    return url.startsWith("http") ? url : `${basePath}/${url.replace(/^\//, "")}`;
  };

  return (
    <section id="projects" ref={ref} className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[400px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header row */}
        <div className="flex items-end justify-between mb-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-4"
          >
            <span className="text-primary font-mono text-base font-medium tracking-widest uppercase">02</span>
            <div className="h-px flex-1 bg-border max-w-[60px]" />
            <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tighter">Selected Work</h2>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground text-lg mb-10 max-w-xl"
        >
          A few projects I'm proud of. Each one started with a real problem.
        </motion.p>

        {/* Filter pills + strip arrows */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex gap-2 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => selectFilter(f)}
                className={`px-4 py-2 min-h-11 rounded-full border text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  filter === f
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground border-card-border hover:text-foreground hover:border-primary/40"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="hidden sm:flex gap-2 shrink-0">
            <button
              type="button"
              aria-label="Scroll projects left"
              disabled={atStart}
              onClick={() => scrollByCard(-1)}
              className="w-11 h-11 rounded-full border border-card-border bg-card flex items-center justify-center text-foreground transition-colors hover:border-primary/40 disabled:opacity-30 disabled:cursor-default cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll projects right"
              disabled={atEnd}
              onClick={() => scrollByCard(1)}
              className="w-11 h-11 rounded-full border border-card-border bg-card flex items-center justify-center text-foreground transition-colors hover:border-primary/40 disabled:opacity-30 disabled:cursor-default cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/*
          Horizontal scroll strip that starts aligned inside the container
          but bleeds out dynamically to the right up to a max-width of 1440px.
        */}
        <div
          ref={scrollRef}
          onScroll={updateEnds}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            marginRight: "calc(-1 * max(0px, 100vw - 100%) / 2)",
            paddingRight: "2rem",
          }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, i) => (
              <TiltCard
                key={project.id}
                data-card
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                role="link"
                tabIndex={0}
                onClick={() => openProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProject(project);
                  }
                }}
                className={`group relative rounded-2xl border border-card-border bg-card overflow-hidden shrink-0 snap-start w-[320px] sm:w-[360px] lg:w-[380px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${project.href || (project as any).externalHref ? "cursor-pointer" : ""}`}
                data-testid={`card-project-${project.id}`}
              >
                {/* Card thumbnail / placeholder */}
                <div className={`relative h-52 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                  {(project as any).mockupThumbnail ? (
                    <>
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80`} />
                      <div className="relative flex items-center justify-center w-full h-full pt-4 pb-0">
                        <div 
                          style={{ width: 104, transformOrigin: "bottom center" }}
                          className="relative transition-all duration-500 transform translate-y-4 -rotate-3 group-hover:translate-y-2 group-hover:rotate-0 group-hover:scale-105"
                        >
                          <div style={{
                            borderRadius: 18,
                            background: "#fff",
                            padding: 2.5,
                            border: "1.5px solid #d2d2d2",
                            boxShadow: "0 12px 30px -8px rgba(0,0,0,0.22)",
                            overflow: "hidden",
                            position: "relative"
                          }}>
                            {/* Phone Notch in preview */}
                            <div style={{
                              position: "absolute", top: 3, left: "50%", transform: "translateX(-50%)",
                              width: 32, height: 5, borderRadius: 100, background: "#0F1417", zIndex: 10
                            }} />
                            <img
                              src={getAssetUrl((project as any).mockupThumbnail)}
                              alt={project.name}
                              style={{
                                borderRadius: 15,
                                display: "block",
                                width: "100%",
                                height: "auto",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-card/70 via-transparent to-transparent" />
                    </>
                  ) : project.thumbnail ? (
                    <>
                      <img
                        src={getAssetUrl(project.thumbnail)}
                        alt={project.name}
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent" />
                    </>
                  ) : (project as any).screens ? (
                    <>
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80`} />
                      <div className="relative flex items-end justify-center w-full h-full pb-0" style={{ gap: 0 }}>
                        {((project as any).screens as string[]).map((src, j) => {
                          const offsets = [-38, 0, 38];
                          const rotations = [-14, 0, 14];
                          const scales = [0.82, 0.95, 0.82];
                          const zIndex = [1, 3, 1];
                          return (
                            <div
                              key={src}
                              className="absolute bottom-0 transition-transform duration-500 group-hover:translate-y-[-6px]"
                              style={{
                                transform: `translateX(${offsets[j]}px) rotate(${rotations[j]}deg) scale(${scales[j]})`,
                                transformOrigin: "bottom center",
                                zIndex: zIndex[j],
                                transitionDelay: `${j * 40}ms`,
                                width: 110,
                              }}
                            >
                              <div style={{
                                borderRadius: 18,
                                background: "#fff",
                                padding: 2.5,
                                border: "1.5px solid #d2d2d2",
                                boxShadow: "0 12px 30px -8px rgba(0,0,0,0.2)",
                                overflow: "hidden",
                                position: "relative"
                              }}>
                                {/* Phone Notch in preview */}
                                <div style={{
                                  position: "absolute", top: 3, left: "50%", transform: "translateX(-50%)",
                                  width: 32, height: 5, borderRadius: 100, background: "#0F1417", zIndex: 10
                                }} />
                                <img
                                  src={getAssetUrl(src)}
                                  alt=""
                                  style={{
                                    borderRadius: 15,
                                    display: "block",
                                    width: "100%",
                                    height: "auto",
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent" />
                    </>
                  ) : (
                    <>
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60`} />
                      <div className="relative flex flex-col items-center gap-3">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.accent} flex items-center justify-center shadow-lg`}>
                          <project.icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex gap-2">
                          {[...Array(3)].map((_, j) => (
                            <div key={j} className={`${j === 1 ? "w-12" : "w-8"} h-1.5 rounded-full bg-white/30`} />
                          ))}
                        </div>
                        <div className="flex gap-1.5">
                          {[...Array(4)].map((_, j) => (
                            <div key={j} className="w-6 h-6 rounded bg-white/20" />
                          ))}
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                    </>
                  )}
                </div>

                {/* Card body */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`text-sm font-medium px-2.5 py-1 rounded-full border ${(project as any).chipColor ?? "text-primary bg-primary/10 border-primary/20"}`}>
                        {project.category}
                      </span>
                      {(project.href || (project as any).externalHref) && (
                        <span className={`text-sm font-medium px-2.5 py-1 rounded-full border ${(project as any).chipColor ?? "text-primary bg-primary/10 border-primary/20"}`}>
                          {(project as any).badge ?? "Case Study"}
                        </span>
                      )}
                    </div>
                     <div
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        project.href || (project as any).externalHref
                          ? `text-white/80 border-white/20 bg-transparent ${getGroupHoverClasses(project.chipColor)} group-hover:scale-110`
                          : "text-muted-foreground/30 border-border/50 bg-transparent"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-2xl tracking-tight mb-1 group-hover:text-white transition-colors duration-300">
                    {project.name}
                  </h3>
                  <p className="text-foreground/70 text-base font-medium mb-2">{project.subtitle}</p>
                  <p className="text-muted-foreground text-base mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </TiltCard>
            ))}
          </AnimatePresence>
          </div>
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          <button
            onClick={() => navigate("/projects")}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border border-border bg-card/50 hover:bg-card hover:border-primary/50 text-foreground hover:text-primary transition-all duration-300 font-medium group shadow-lg"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>
    </section>
  );
}
