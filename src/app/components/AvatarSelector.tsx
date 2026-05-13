import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import ghostlyImg from "figma:asset/ddc0c7def8d39e0115cfdc88388103e88a100659.png";
import h3lp3rImg from "figma:asset/d266be9deeb5f8bfe907cebadf796c93cf38ae32.png";
import patredImg from "figma:asset/73d22af67a4d7478c82e7b09cf9e8ddf19ce55c2.png";
import builderfanImg from "figma:asset/69ed7909d1eadbe6e65e5fe21eba7b770f10223d.png";

export const avatars = [
  {
    id: 1,
    image: builderfanImg,
    name: "Ghostly",
    description: "Ghostly"
  },
  {
    id: 2,
    image: patredImg,
    name: "H3LP3R",
    description: "H3LP3R"
  },
  {
    id: 3,
    image: h3lp3rImg,
    name: "Patred",
    description: "Patred"
  },
  {
    id: 4,
    image: ghostlyImg,
    name: "Builderfan",
    description: "Builderfan"
  }
];

interface AvatarSelectorProps {
  onAvatarChange?: (index: number) => void;
}

export function AvatarSelector({ onAvatarChange }: AvatarSelectorProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => {
      const newIndex = prev === 0 ? avatars.length - 1 : prev - 1;
      onAvatarChange?.(newIndex);
      return newIndex;
    });
  };

  const goToNext = () => {
    setCurrentIndex((prev) => {
      const newIndex = prev === avatars.length - 1 ? 0 : prev + 1;
      onAvatarChange?.(newIndex);
      return newIndex;
    });
  };

  return (
    <div className="flex flex-col gap-2 sm:gap-3">
      <h3
        className="text-lg sm:text-2xl text-center"
        style={{
          fontFamily: "'Indie Flower', cursive",
          transform: "rotate(-1deg)"
        }}
      >
        Choisis ton skin
      </h3>

      <div className="flex items-center justify-center gap-2 sm:gap-4">
        <motion.button
          whileHover={{ scale: 1.2, rotate: -10 }}
          whileTap={{ scale: 0.9 }}
          onClick={goToPrevious}
          className="p-1 sm:p-2 cursor-pointer"
        >
          <ChevronLeft size={24} strokeWidth={2.5} className="sm:w-8 sm:h-8" />
        </motion.button>

        <motion.div
          key={currentIndex}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-lg flex items-center justify-center border-4 border-black overflow-hidden"
          style={{
            boxShadow: "4px 4px 0px rgba(0,0,0,0.3)",
            transform: `rotate(${Math.sin(currentIndex) * 3}deg)`
          }}
        >
          <img
            src={avatars[currentIndex].image}
            alt={avatars[currentIndex].name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.2, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          onClick={goToNext}
          className="p-1 sm:p-2 cursor-pointer"
        >
          <ChevronRight size={24} strokeWidth={2.5} className="sm:w-8 sm:h-8" />
        </motion.button>
      </div>

      <p
        className="text-center text-base sm:text-lg"
        style={{ fontFamily: "'Indie Flower', cursive" }}
      >
        {avatars[currentIndex].name}
      </p>
    </div>
  );
}