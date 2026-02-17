import { motion } from "framer-motion";
import { useState } from "react";

interface LinkCardProps {
  label: string;
  url: string;
  icon?: string;
  preview?: string;
  type?: "primary" | "secondary";
}

export default function LinkCard({ label, url, icon, preview, type = "secondary" }: LinkCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block perspective-1000 group w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className={`relative w-full h-24 sm:h-32 transition-all duration-500 transform-style-3d ${
            isHovered ? "rotate-x-12 scale-105" : ""
        }`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* Glass Card Background */}
        <div 
            className={`
                absolute inset-0 rounded-xl backdrop-blur-xl border border-white/10 shadow-lg
                flex items-center justify-center overflow-hidden
                bg-gradient-to-br ${type === 'primary' ? 'from-neon-cyan/20 to-neon-purple/20 border-neon-cyan/30' : 'from-white/5 to-white/0'}
                group-hover:shadow-[0_0_20px_rgba(0,245,255,0.3)]
                transition-all duration-300
            `}
            onMouseMove={(e) => {
                const { currentTarget, clientX, clientY } = e;
                const { left, top } = currentTarget.getBoundingClientRect();
                const x = clientX - left;
                const y = clientY - top;
                currentTarget.style.setProperty("--mouse-x", `${x}px`);
                currentTarget.style.setProperty("--mouse-y", `${y}px`);
            }}
        >
          
          {/* Spotlight Effect */}
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
                background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.1), transparent 40%)`
            } as any}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-2 text-center p-4">
            {icon && <span className="text-2xl sm:text-3xl filter drop-shadow-neon">{icon}</span>}
            <span className="font-bold tracking-tight text-white/90 text-sm sm:text-lg group-hover:text-neon-cyan transition-colors">
              {label}
            </span>
          </div>

          {/* Hover Preview Overlay (if available) */}
          {preview && (
            <motion.div
                className="absolute inset-0 z-0 bg-cover bg-center opacity-0 group-hover:opacity-40 transition-opacity duration-300"
                style={{ backgroundImage: `url(${preview})` } as any}
            />
          )}

          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
        </div>
      </motion.div>
    </a>
  );
}
