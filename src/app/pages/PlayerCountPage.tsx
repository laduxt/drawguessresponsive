import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import { User, Users, ArrowLeft } from "lucide-react";
import { SketchButton } from "../components/SketchButton";

export function PlayerCountPage() {
  const [selectedCount, setSelectedCount] = useState<number | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const playerData = location.state as { username: string; avatar: string } | null;

  const handleStart = () => {
    if (selectedCount === null) return;

    navigate("/blaze-and-skin", {
      state: {
        username: playerData?.username || "Joueur",
        avatar: playerData?.avatar || "",
        playerCount: selectedCount
      }
    });
  };

  const playerOptions = [
    { count: 2, icon: <Users size={48} strokeWidth={2.5} /> },
    { count: 3, icon: <Users size={48} strokeWidth={2.5} /> },
    { count: 4, icon: <Users size={48} strokeWidth={2.5} /> }
  ];

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-8"
      style={{
        background: "linear-gradient(135deg, #E3F2FD 0%, #FFF9C4 50%, #F8BBD0 100%)"
      }}
    >
      {/* Rectangle principal */}
      <div
        className="bg-white rounded-3xl p-6 sm:p-12 max-w-3xl w-full"
        style={{
          border: "4px solid #000",
          boxShadow: "8px 8px 0px rgba(0,0,0,0.2), 12px 12px 0px rgba(0,0,0,0.1)",
          transform: "rotate(-0.5deg)"
        }}
      >
        {/* Titre */}
        <h1
          className="text-2xl sm:text-4xl text-center mb-6 sm:mb-12"
          style={{
            fontFamily: "'Indie Flower', cursive"
          }}
        >
          Choisis le nombre de joueurs
        </h1>

        {/* Boutons de sélection */}
        <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-6 sm:mb-12">
          {playerOptions.map(({ count, icon }) => (
            <motion.button
              key={count}
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCount(count)}
              className="flex flex-col items-center justify-center p-3 sm:p-6 rounded-xl cursor-pointer transition-all"
              style={{
                border: selectedCount === count ? "4px solid #10b981" : "3px solid #000",
                background: selectedCount === count ? "#d1fae5" : "#fff",
                boxShadow: "4px 4px 0px rgba(0,0,0,0.2)",
                transform: `rotate(${Math.sin(count) * 2}deg)`,
                fontFamily: "'Indie Flower', cursive"
              }}
            >
              {/* Icône avec plusieurs silhouettes */}
              <div className="mb-2 sm:mb-3 flex justify-center items-end gap-0.5 sm:gap-1">
                {Array.from({ length: count }).map((_, i) => (
                  <User
                    key={i}
                    size={count === 2 ? 28 : count === 3 ? 24 : 20}
                    strokeWidth={2.5}
                    className="sm:w-auto"
                    style={{
                      transform: `translateY(${i % 2 === 0 ? '0px' : '4px'})`
                    }}
                  />
                ))}
              </div>

              {/* Texte */}
              <span className="text-base sm:text-2xl">
                {count} joueurs
              </span>
            </motion.button>
          ))}
        </div>

        {/* Bouton de validation */}
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05, rotate: -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            disabled={selectedCount === null}
            className="px-6 sm:px-12 py-3 sm:py-4 text-xl sm:text-3xl rounded-xl cursor-pointer transition-all"
            style={{
              border: "4px solid #000",
              background: selectedCount === null ? "#d1d5db" : "#fbbf24",
              boxShadow: "6px 6px 0px rgba(0,0,0,0.3)",
              transform: "rotate(0.5deg)",
              fontFamily: "'Indie Flower', cursive",
              opacity: selectedCount === null ? 0.5 : 1,
              cursor: selectedCount === null ? "not-allowed" : "pointer"
            }}
          >
            ALLONS-ON
          </motion.button>
        </div>
      </div>

      {/* Bouton Retour */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: -5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => navigate("/")}
        className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-lg"
        style={{
          border: "3px solid #000",
          background: "#fff",
          boxShadow: "4px 4px 0px rgba(0,0,0,0.2)",
          fontFamily: "'Indie Flower', cursive",
          fontSize: "1rem"
        }}
      >
        <ArrowLeft size={20} strokeWidth={2.5} className="sm:w-6 sm:h-6" />
        <span className="hidden sm:inline">Retour</span>
      </motion.button>
    </div>
  );
}
