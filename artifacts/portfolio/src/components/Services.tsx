import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { PanelTop, LayoutDashboard, Smartphone, Sparkles, ArrowRight, Check } from "lucide-react";

const services = [
  {
    icon: PanelTop,
    title: "Landing Pages",
    description: "A clear story, a strong first screen, and one obvious next step.",
    gets: [
      "Page structure and copy direction",
      "Responsive design in Figma",
      "Build in Framer, Webflow or React",
    ],
    tools: ["Figma", "Framer", "Webflow"],
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/10",
    iconBorder: "border-violet-500/20",
    activeCard: "border-violet-500/40",
    checkColor: "text-violet-400",
  },
  {
    icon: LayoutDashboard,
    title: "Web Design",
    description: "Websites and dashboards that stay easy to use as they grow.",
    gets: [
      "Information architecture and user flows",
      "High-fidelity responsive UI",
      "Design system and developer handoff",
    ],
    tools: ["Figma", "FigJam", "Figma Dev Mode"],
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/10",
    iconBorder: "border-cyan-500/20",
    activeCard: "border-cyan-500/40",
    checkColor: "text-cyan-400",
  },
  {
    icon: Smartphone,
    title: "Mobile App Design",
    description: "iOS and Android apps that feel natural from the first tap.",
    gets: [
      "User flows and wireframes",
      "Interactive prototype",
      "Usability testing with real users",
    ],
    tools: ["Figma", "ProtoPie", "Maze"],
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10",
    iconBorder: "border-emerald-500/20",
    activeCard: "border-emerald-500/40",
    checkColor: "text-emerald-400",
  },
  {
    icon: Sparkles,
    title: "AI-Assisted Prototyping",
    description:
      "I use Claude, ChatGPT and Figma AI to turn ideas into working prototypes fast. You see real screens early, not slide decks.",
    gets: [
      "Quick concept exploration",
      "Clickable or coded prototype",
      "Faster feedback rounds",
    ],
    tools: ["Claude", "ChatGPT", "Figma AI"],
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/10",
    iconBorder: "border-amber-500/20",
    activeCard: "border-amber-500/40",
    checkColor: "text-amber-400",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % services.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + services.length) % services.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = services.length - 1;
    if (next < 0) return;
    e.preventDefault();
    select(next, true);
  };

  const service = services[active];

  return (
    <section id="services" ref={ref} className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-violet-500/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-primary font-mono text-base font-medium tracking-widest uppercase">05</span>
          <div className="h-px flex-1 bg-border max-w-[60px]" />
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tighter">Services</h2>
        </motion.div>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground text-lg mb-16 max-w-xl"
        >
          I design landing pages, websites and mobile apps. AI tools get me to a working prototype fast.
        </motion.p>

        <div className="grid lg:grid-cols-[300px_1fr] gap-6 lg:gap-10">
          {/* tab list */}
          <div
            role="tablist"
            aria-label="Services"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex lg:flex-col gap-3 overflow-x-auto pb-1 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {services.map((s, i) => {
              const selected = i === active;
              return (
                <button
                  key={s.title}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`service-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`service-panel-${i}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  data-testid={`service-tab-${s.title.toLowerCase().replace(/[\s&/]+/g, "-")}`}
                  className={`shrink-0 lg:w-full flex items-center gap-3 rounded-xl border px-4 py-3.5 min-h-[44px] text-left transition-colors cursor-pointer
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background
                    ${
                      selected
                        ? `bg-card ${s.activeCard}`
                        : "bg-card/40 border-card-border hover:border-muted-foreground/30"
                    }`}
                >
                  <span
                    className={`w-9 h-9 rounded-lg ${s.iconBg} border ${s.iconBorder} flex items-center justify-center shrink-0`}
                  >
                    <s.icon className={`w-4 h-4 ${s.iconColor}`} />
                  </span>
                  <span className={`font-display font-semibold text-base tracking-tight whitespace-nowrap ${selected ? "text-foreground" : "text-muted-foreground"}`}>
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* panel */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={service.title}
              role="tabpanel"
              id={`service-panel-${active}`}
              aria-labelledby={`service-tab-${active}`}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? {} : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={`rounded-2xl bg-card border border-card-border ${service.activeCard} p-6 sm:p-8`}
              data-testid={`service-panel-${service.title.toLowerCase().replace(/[\s&/]+/g, "-")}`}
            >
              <div className="flex items-start gap-4 mb-5">
                <div className={`w-12 h-12 rounded-xl ${service.iconBg} border ${service.iconBorder} flex items-center justify-center shrink-0`}>
                  <service.icon className={`w-5 h-5 ${service.iconColor}`} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-2xl tracking-tight mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed max-w-xl">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-base font-medium text-foreground/80 mb-3">What you get</p>
                <ul className="space-y-2.5">
                  {service.gets.map((g) => (
                    <li key={g} className="flex items-start gap-2.5 text-base text-muted-foreground">
                      <Check className={`w-4 h-4 mt-1 shrink-0 ${service.checkColor}`} />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {service.tools.map((t) => (
                    <span
                      key={t}
                      className="text-sm px-3 py-1.5 rounded-full bg-muted text-muted-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-base font-medium text-primary hover:underline underline-offset-4 cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Start a project
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
