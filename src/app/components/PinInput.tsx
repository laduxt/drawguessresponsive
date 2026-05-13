import { useState, useRef, KeyboardEvent, ChangeEvent } from "react";
import { motion } from "motion/react";

interface PinInputProps {
  length?: number;
  onComplete?: (pin: string) => void;
}

export function PinInput({ length = 4, onComplete }: PinInputProps) {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    
    // Only allow numbers
    if (value && !/^\d$/.test(value)) return;

    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);

    // Move to next input if value entered
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Call onComplete if all filled
    if (newValues.every(v => v !== "") && onComplete) {
      onComplete(newValues.join(""));
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex gap-2 sm:gap-3 justify-center">
      {values.map((value, index) => (
        <motion.input
          key={index}
          ref={el => inputRefs.current[index] = el}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          whileHover={{ scale: 1.1, rotate: 2 }}
          whileFocus={{ scale: 1.15, rotate: -2 }}
          className="w-12 h-16 sm:w-16 sm:h-20 text-center text-2xl sm:text-3xl font-bold border-4 border-black rounded-lg bg-white"
          style={{
            fontFamily: "'Indie Flower', cursive",
            boxShadow: "4px 4px 0px rgba(0,0,0,0.3)",
            transform: `rotate(${Math.sin(index) * 2}deg)`
          }}
        />
      ))}
    </div>
  );
}
