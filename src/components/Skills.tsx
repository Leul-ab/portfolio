import { useEffect, useMemo, useState, type ComponentType, type SVGProps } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  Atom,
  Code2,
  FileCode,
  Wind,
  Zap,
  GitBranch,
  Database,
  Server,
  Hash,
  Cpu,
  Link,
  ShieldCheck,
  RefreshCcw,
  FileText,
  Box,
  Terminal,
  Layers,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react"
import Reveal from "./Reveal"

interface Skill {
  name: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  color: string
}

interface SkillCategory {
  title: string
  description: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  skills: Skill[]
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Interfaces that are responsive, accessible, and intuitive.",
    icon: Atom,
    skills: [
      { name: "React", icon: Atom, color: "#61DAFB" },
      { name: "TypeScript", icon: FileCode, color: "#3178C6" },
      { name: "Tailwind CSS", icon: Wind, color: "#06B6D4" },
      { name: "HTML / CSS", icon: Code2, color: "#E34F26" },
      { name: "JavaScript", icon: Zap, color: "#F7DF1E" },
    ],
  },
  {
    title: "Backend",
    description: "APIs and server-side systems built for reliability.",
    icon: Server,
    skills: [
      { name: "PHP Laravel", icon: Server, color: "#FF2D20" },
      { name: "C# / .NET", icon: Hash, color: "#9B4F96" },
      { name: "Node.js", icon: Cpu, color: "#339933" },
      { name: "Express", icon: Link, color: "#E5E7EB" },
      { name: "REST APIs", icon: Link, color: "#8B5CF6" },
    ],
  },
  {
    title: "Database",
    description: "Structured data models designed for performance and scale.",
    icon: Database,
    skills: [
      { name: "PostgreSQL", icon: Database, color: "#4169E1" },
      { name: "MySQL", icon: Database, color: "#4479A1" },
      { name: "Prisma", icon: Layers, color: "#5A67D8" },
      { name: "Eloquent ORM", icon: Database, color: "#FF2D20" },
    ],
  },
  {
    title: "Tools & DevOps",
    description: "Development workflows and tools for reliable delivery.",
    icon: Terminal,
    skills: [
      { name: "Git", icon: GitBranch, color: "#F05032" },
      { name: "Docker", icon: Box, color: "#2496ED" },
      { name: "Swagger", icon: FileText, color: "#85EA2D" },
      { name: "Linux", icon: Terminal, color: "#F7DF1E" },
      { name: "CI / CD", icon: RefreshCcw, color: "#8B5CF6" },
      { name: "JWT / Auth", icon: ShieldCheck, color: "#F59E0B" },
    ],
  },
]

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.98,
    filter: "blur(6px)",
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -120 : 120,
    opacity: 0,
    scale: 0.98,
    filter: "blur(6px)",
  }),
}

function ToolPill({ skill, index }: { skill: Skill; index: number }) {
  const Icon = skill.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.06, duration: 0.45, ease: "easeOut" }}
      className="group/tool flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/30 hover:bg-white/[0.06]"
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/80 transition-all duration-300 group-hover/tool:scale-110"
        style={{ color: skill.color, boxShadow: `0 0 0 rgba(0,0,0,0)` }}
        onMouseEnter={(e) => {
          ;(e.currentTarget as HTMLElement).style.boxShadow = `0 0 24px ${skill.color}35`
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 rgba(0,0,0,0)"
        }}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 text-sm font-medium text-zinc-300 transition-colors group-hover/tool:text-white">
        {skill.name}
      </span>
      <span
        className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full opacity-60 transition-opacity group-hover/tool:opacity-100"
        style={{ backgroundColor: skill.color }}
      />
    </motion.div>
  )
}

function MarqueeRow({
  items,
  reverse = false,
  speed = 28,
}: {
  items: Skill[]
  reverse?: boolean
  speed?: number
}) {
  // Duplicate for seamless loop
  const loopItems = [...items, ...items, ...items, ...items]
  return (
    <div className="group/marquee relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#09090b] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#09090b] to-transparent sm:w-28" />
      <motion.div
        className="flex w-max gap-4 py-2"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
        style={{ willChange: "transform" }}
      >
        {loopItems.map((skill, i) => {
          const Icon = skill.icon
          return (
            <div
              key={`${skill.name}-${i}`}
              className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm text-zinc-300 backdrop-blur-sm transition-colors duration-300 hover:border-indigo-400/30 hover:text-white"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.04]"
                style={{ color: skill.color }}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="whitespace-nowrap font-medium">{skill.name}</span>
            </div>
          )
        })}
      </motion.div>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isPaused, setIsPaused] = useState(false)

  const allSkills = useMemo(() => skillCategories.flatMap((c) => c.skills), [])

  const paginate = (nextDirection: number) => {
    setDirection(nextDirection)
    setActive((prev) => {
      const total = skillCategories.length
      return (prev + nextDirection + total) % total
    })
  }

  const goTo = (index: number) => {
    if (index === active) return
    setDirection(index > active ? 1 : -1)
    setActive(index)
  }

  useEffect(() => {
    if (!isPlaying || isPaused) return
    const id = window.setInterval(() => {
      setDirection(1)
      setActive((prev) => (prev + 1) % skillCategories.length)
    }, 3800)
    return () => window.clearInterval(id)
  }, [isPlaying, isPaused])

  const category = skillCategories[active]
  const CategoryIcon = category.icon

  return (
    <section id="skills" className="relative overflow-hidden px-4 py-24 md:py-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-15%] top-1/3 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute right-[-15%] bottom-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/[0.04] via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-indigo-400">
                Technical toolkit
              </p>

              <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                My{" "}
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  Skills
                </span>
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />

              <p className="mt-6 max-w-xl leading-7 text-zinc-400">
                A collection of technologies and tools I use to design, develop, connect,
                and deploy modern applications.
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all hover:border-indigo-400/30 hover:bg-indigo-500/10 hover:text-indigo-300"
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                title={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => paginate(-1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all hover:border-indigo-400/30 hover:bg-indigo-500/10 hover:text-indigo-300"
                aria-label="Previous category"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all hover:border-indigo-400/30 hover:bg-indigo-500/10 hover:text-indigo-300"
                aria-label="Next category"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Category tabs */}
        <Reveal delay={80}>
          <div className="mb-6 flex flex-wrap gap-2">
            {skillCategories.map((cat, i) => {
              const Icon = cat.icon
              const isActive = i === active
              return (
                <button
                  key={cat.title}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "border-indigo-400/40 bg-indigo-500/15 text-indigo-200 shadow-[0_0_24px_rgba(99,102,241,0.15)]"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{cat.title}</span>
                  <span
                    className={`ml-1 font-mono text-[11px] ${isActive ? "text-indigo-300/80" : "text-zinc-600"}`}
                  >
                    {String(cat.skills.length).padStart(2, "0")}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Slideshow */}
        <Reveal delay={140}>
          <div
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/60 p-6 backdrop-blur-xl sm:p-8 md:p-10"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-indigo-500/15 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-purple-500/10 blur-[100px]" />

            {/* Progress bar */}
            <div className="absolute left-0 top-0 h-[2px] w-full bg-white/[0.04]">
              <motion.div
                key={`${active}-${isPlaying}-${isPaused}`}
                className="h-full bg-gradient-to-r from-indigo-500 via-indigo-400 to-purple-500"
                initial={{ width: "0%" }}
                animate={{ width: isPlaying && !isPaused ? "100%" : "0%" }}
                transition={{ duration: 3.8, ease: "linear" }}
              />
            </div>

            <div className="relative min-h-[420px] sm:min-h-[360px]">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={active}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] md:gap-10"
                >
                  {/* Category info */}
                  <div className="flex flex-col justify-center">
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
                        <CategoryIcon className="h-7 w-7" />
                      </div>
                      <span className="font-mono text-sm text-zinc-600">
                        {String(active + 1).padStart(2, "0")} / {String(skillCategories.length).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-400/80">
                      Category
                    </p>
                    <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      {category.title}
                    </h3>
                    <p className="mt-4 max-w-md leading-7 text-zinc-400">
                      {category.description}
                    </p>

                    <div className="mt-8 flex items-center gap-4">
                      <div className="flex -space-x-2">
                        {category.skills.slice(0, 5).map((skill, i) => {
                          const Icon = skill.icon
                          return (
                            <span
                              key={skill.name}
                              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-zinc-950 bg-zinc-900"
                              style={{ color: skill.color, zIndex: 10 - i }}
                              title={skill.name}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                          )
                        })}
                      </div>
                      <p className="text-sm text-zinc-500">
                        <span className="font-mono text-zinc-300">{category.skills.length}</span>{" "}
                        tools in this stack
                      </p>
                    </div>
                  </div>

                  {/* Tools showcase */}
                  <div className="relative">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                        Tools & technologies
                      </p>
                      <span className="text-xs text-zinc-600">Hover to explore</span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {category.skills.map((skill, i) => (
                        <ToolPill key={`${category.title}-${skill.name}`} skill={skill} index={i} />
                      ))}
                    </div>

                    {/* Decorative corner */}
                    <div className="pointer-events-none absolute -right-4 -top-4 hidden h-24 w-24 rounded-full border border-indigo-500/10 md:block" />
                    <div className="pointer-events-none absolute -right-1 -top-1 hidden h-16 w-16 rounded-full border border-indigo-500/10 md:block" />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots & counter */}
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2">
                {skillCategories.map((cat, i) => (
                  <button
                    key={cat.title}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to ${cat.title}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === active ? "w-8 bg-indigo-400" : "w-2 bg-white/15 hover:bg-white/30"
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-zinc-500">
                <span className="text-zinc-300">{category.title}</span>
                <span className="mx-2 text-zinc-700">/</span>
                <span className="font-mono">swipe through the stack</span>
              </p>
            </div>
          </div>
        </Reveal>

        {/* Infinite sliding marquee of all tools */}
        <Reveal delay={220}>
          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-600">
                All tools in motion
              </p>
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>
            <MarqueeRow items={allSkills} speed={32} />
            <MarqueeRow items={[...allSkills].reverse()} reverse speed={36} />
          </div>
        </Reveal>

        {/* Development approach */}
        <Reveal delay={300}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
            <div className="grid md:grid-cols-3">
              {[
                {
                  title: "Clean Architecture",
                  text: "Organized codebases that are easier to maintain and extend.",
                },
                {
                  title: "API First",
                  text: "Well-structured APIs that connect frontend and backend systems cleanly.",
                },
                {
                  title: "Continuous Learning",
                  text: "Always exploring better tools, patterns, and development practices.",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className={`px-6 py-7 md:px-8 ${
                    index !== 0
                      ? "border-t border-white/10 md:border-l md:border-t-0"
                      : ""
                  }`}
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    <h3 className="text-sm font-semibold text-zinc-200">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-6 text-zinc-500">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
