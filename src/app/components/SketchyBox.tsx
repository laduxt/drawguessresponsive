import { ReactNode } from "react";

interface SketchyBoxProps {
  children: ReactNode;
  rotation?: number;
}

export function SketchyBox({ children, rotation = 0 }: SketchyBoxProps) {
  return (
    <div 
      className="bg-white border-4 border-black rounded-2xl p-8 h-full"
      style={{
        boxShadow: "6px 6px 0px rgba(0,0,0,0.2)",
        transform: `rotate(${rotation}deg)`
      }}
    >
      {children}
    </div>
  );
}
