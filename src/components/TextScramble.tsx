import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TextScrambleProps {
  text: string;
  className?: string;
}

const chars = '!<>-_\\/[]{}—=+*^?#________';

export default function TextScramble({ text, className }: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    let iteration = 0;

    const scramble = () => {
      setIsScrambling(true);
      iteration = 0;
      clearInterval(interval);
      
      interval = setInterval(() => {
        setDisplayText((prev) => 
          text
            .split('')
            .map((letter, index) => {
              if (index < iteration) {
                return text[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        if (iteration >= text.length) {
          clearInterval(interval);
          setIsScrambling(false);
        }

        iteration += 1 / 3;
      }, 30);
    };

    // Initial scramble
    scramble();

    return () => clearInterval(interval);
  }, [text]);

  const handleMouseEnter = () => {
    if (!isScrambling) {
        // Trigger scramble on hover
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplayText((prev) => 
              text
                .split('')
                .map((letter, index) => {
                  if (index < iteration) {
                    return text[index];
                  }
                  return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('')
            );
    
            if (iteration >= text.length) {
              clearInterval(interval);
            }
    
            iteration += 1 / 3;
          }, 30);
    }
  };

  return (
    <motion.span 
        className={`inline-block cursor-default ${className}`}
        onMouseEnter={handleMouseEnter}
    >
      {displayText}
    </motion.span>
  );
}
