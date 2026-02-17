import { motion } from 'framer-motion';
import { 
  siReact, 
  siAstro, 
  siTypescript, 
  siTailwindcss, 
  siFramer, 
  siNodedotjs, 
  siNextdotjs, 
  siVite, 
  siGit, 
  siFigma,
  siPostgresql,
  siDocker,
  siRust,
  siGo
} from 'simple-icons/icons';

const technologies = [
  { name: 'React', icon: siReact, color: '#61DAFB' },
  { name: 'Astro', icon: siAstro, color: '#BC52EE' },
  { name: 'TypeScript', icon: siTypescript, color: '#3178C6' },
  { name: 'TailwindCSS', icon: siTailwindcss, color: '#06B6D4' },
  { name: 'Framer', icon: siFramer, color: '#0055FF' },
  { name: 'Node.js', icon: siNodedotjs, color: '#339933' },
  { name: 'Next.js', icon: siNextdotjs, color: '#ffffff' }, // White for dark mode
  { name: 'Vite', icon: siVite, color: '#646CFF' },
  { name: 'Git', icon: siGit, color: '#F05032' },
  { name: 'Figma', icon: siFigma, color: '#F24E1E' },
  { name: 'Docker', icon: siDocker, color: '#2496ED' },
  { name: 'PostgreSQL', icon: siPostgresql, color: '#4169E1' },
];

export default function TechStack() {
  return (
    <div className="w-full overflow-hidden py-10 relative">
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none" />
      
      <div className="flex">
        <motion.div
          className="flex gap-8 px-4"
          initial={{ x: 0 }}
          animate={{ x: '-50%' }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 40 
          }}
          style={{ width: "max-content" } as any}
        >
          {[...technologies, ...technologies].map((tech, index) => (
            <div 
              key={index} 
              className="group flex items-center gap-3 px-5 py-3 rounded-full border border-white/5 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-brand-green/30 transition-all cursor-default"
            >
              <div 
                className="w-6 h-6 transition-transform group-hover:scale-110"
                dangerouslySetInnerHTML={{ __html: tech.icon.svg }}
                style={{ fill: tech.color }}
              />
              <span className="font-semibold text-gray-300 group-hover:text-white transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
