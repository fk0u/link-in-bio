import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface TextScrambleCycleProps {
  texts: string[];
  className?: string;
  interval?: number; // Time between cycles in ms
}

const chars = '!<>-_\\/[]{}—=+*^?#________';

export default function TextScrambleCycle({ texts, className, interval = 3000 }: TextScrambleCycleProps) {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState(texts[0]);
  
  // Cycle timer
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, interval);
    return () => clearInterval(timer);
  }, [texts, interval]);

  // Scramble effect triggers when index changes
  useEffect(() => {
    const targetText = texts[index];
    let iteration = 0;
    let scrambleInterval: NodeJS.Timeout;

    const runScramble = () => {
      clearInterval(scrambleInterval);
      scrambleInterval = setInterval(() => {
        setDisplayText((prev) => 
          targetText
            .split('')
            .map((letter, i) => {
              if (i < iteration) {
                return targetText[i];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        if (iteration >= targetText.length) {
          clearInterval(scrambleInterval);
        }

        iteration += 1 / 3;
      }, 30);
    };

    runScramble();

    return () => clearInterval(scrambleInterval);
  }, [index, texts]);

  return (
    <motion.span 
        className={`inline-block cursor-default ${className}`}
        key={index} // Optional: key change helps accessibility/screen readers notice change, but might cause layout shift if font is diff width. Kept for now.
    >
      {displayText}
    </motion.span>
  );
}
