import { motion } from "motion/react";
import { ReactNode } from "react";

interface SketchButtonProps {
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}

export function SketchButton({ children, icon, onClick, variant = "primary" }: SketchButtonProps) {
  const bgColor = variant === "primary" ? "#FFE66D" : "#A8DADC";
  
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        rotate: Math.random() > 0.5 ? 2 : -2,
        y: -3
      }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative w-full px-4 py-3 sm:px-6 sm:py-4 text-lg sm:text-xl cursor-pointer"
      style={{
        fontFamily: "'Indie Flower', cursive",
        backgroundColor: bgColor,
        border: "3px solid #000",
        borderRadius: "15px",
        boxShadow: "5px 5px 0px rgba(0,0,0,0.3)",
        transform: `rotate(${Math.random() * 2 - 1}deg)`
      }}
    >
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        {icon && <span className="text-xl sm:text-2xl">{icon}</span>}
        <span>{children}</span>
      </div>
    </motion.button>
  );
}
