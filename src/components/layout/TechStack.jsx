import React from "react";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import { motion } from "framer-motion";

// ICONS
import {
  SiC,
  SiCplusplus,
  SiMysql,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiAndroid,
  SiPhp,
  SiHtml5,
  SiCss3,
  SiTypescript,
  SiPostgresql,
  SiPrisma,
  SiDocker,
  SiExpress,
  SiElectron,
  SiSqlite,
  SiPython,
  SiPytorch,
  SiSupabase,
  SiCloudflare
} from "react-icons/si";

import { FaJava, FaDatabase } from "react-icons/fa";
import { DiDotnet } from "react-icons/di";

const STACK_CATEGORIES = [
  {
    index: "01",
    label: "Languages",
    items: ["TypeScript", "Python", "Java", "C++", "C", "PHP", "SQL"],
  },
  {
    index: "02",
    label: "Backend & Data",
    items: ["Node.js", "Express.js", "PostgreSQL", "Prisma", "MongoDB", "SQLite"],
  },
  {
    index: "03",
    label: "Frontend & Desktop",
    items: ["React", "Electron", "Android", "HTML", "CSS"],
  },
  {
    index: "04",
    label: "Cloud, Infra & AI",
    items: ["Supabase", "Cloudflare", "Docker", "PyTorch"],
  },
];

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const item = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" }
  }
};

// Labeled Tech Badge Component (Chanh Dai style)
const TechBadge = ({ Icon, name, color }) => (
  <motion.div
    variants={item}
    className="
      inline-flex items-center gap-2 px-2.5 py-1.5
      bg-zinc-900/90 border border-zinc-800
      hover:border-zinc-600 hover:bg-zinc-900
      transition-colors cursor-default
    "
  >
    <Icon size={15} color={color} className="shrink-0" />
    <span className="text-xs font-mono text-zinc-300">{name}</span>
  </motion.div>
);

export default function TechStack() {
  const techStack = PORTFOLIO_DATA?.techStack ?? [];

  const techIcons = {
    "Python": { Icon: SiPython, color: "#3776AB" },
    "PyTorch": { Icon: SiPytorch, color: "#EE4C2C" },
    "TypeScript": { Icon: SiTypescript, color: "#3178C6" },
    "Node.js": { Icon: SiNodedotjs, color: "#339933" },
    "Express.js": { Icon: SiExpress, color: "#FFFFFF" },
    "PostgreSQL": { Icon: SiPostgresql, color: "#4169E1" },
    "Supabase": { Icon: SiSupabase, color: "#3FCF8E" },
    "Cloudflare": { Icon: SiCloudflare, color: "#F38020" },
    "Prisma": { Icon: SiPrisma, color: "#5A67D8" },
    "Docker": { Icon: SiDocker, color: "#2496ED" },
    "React": { Icon: SiReact, color: "#61DAFB" },
    "Electron": { Icon: SiElectron, color: "#9FEAF9" },
    "SQLite": { Icon: SiSqlite, color: "#003B57" },
    "Java": { Icon: FaJava, color: "#ED8B00" },
    "C++": { Icon: SiCplusplus, color: "#00599C" },
    "C": { Icon: SiC, color: "#A8B9CC" },
    "SQL": { Icon: SiMysql, color: "#4479A1" },
    "Database": { Icon: FaDatabase, color: "#6B7280" },
    "MongoDB": { Icon: SiMongodb, color: "#47A248" },
    "Android": { Icon: SiAndroid, color: "#3DDC84" },
    "PHP": { Icon: SiPhp, color: "#777BB4" },
    "HTML": { Icon: SiHtml5, color: "#E34F26" },
    "CSS": { Icon: SiCss3, color: "#1572B6" },
    "VB.NET": { Icon: DiDotnet, color: "#512BD4" }
  };

  return (
    <section id="tech" className="py-12">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-white mb-2">
          Tech Stack
          <sup className="ml-1 text-zinc-500 text-xs font-mono font-normal">
            ({techStack.length})
          </sup>
        </h2>
        <p className="text-xs text-zinc-500 font-mono">
          Languages, backend systems, edge infrastructure &amp; AI frameworks
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="border-t border-zinc-800/70"
      >
        {STACK_CATEGORIES.map((category) => {
          const activeItems = category.items.filter(
            (name) => techStack.includes(name) && techIcons[name]
          );
          if (activeItems.length === 0) return null;

          return (
            <div
              key={category.index}
              className="flex flex-col sm:flex-row border-b border-zinc-800/70"
            >
              {/* Left Category Column */}
              <div className="sm:w-48 shrink-0 px-4 py-4 flex items-center gap-2.5 bg-zinc-950/40">
                <span className="text-[11px] font-mono text-zinc-600">
                  {category.index}
                </span>
                <span className="text-xs font-mono font-medium text-zinc-300">
                  {category.label}
                </span>
              </div>

              {/* Right Badges Cell with Dashed Divider */}
              <div className="flex-1 sm:border-l border-t sm:border-t-0 border-dashed border-zinc-800/80 px-4 py-4 flex flex-wrap gap-2">
                {activeItems.map((name) => {
                  const { Icon, color } = techIcons[name];
                  return (
                    <TechBadge
                      key={name}
                      Icon={Icon}
                      name={name}
                      color={color}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
