import { Settings, HelpCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

export function Header() {
  const [showOptionsPopup, setShowOptionsPopup] = useState(false);
  const [showHelpPopup, setShowHelpPopup] = useState(false);

  return (
    <>
      <header className="flex justify-between items-start p-3 sm:p-6">
        {/* Logo */}
        <div className="relative">
          <h1
            className="text-3xl sm:text-5xl"
            style={{
              fontFamily: "'Permanent Marker', cursive",
              transform: "rotate(-2deg)"
            }}
          >
            Draw Guess
          </h1>
        </div>

        {/* Icons */}
        <div className="flex gap-3 sm:gap-6">
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowOptionsPopup(true)}
            className="flex flex-col items-center gap-1 sm:gap-2 cursor-pointer"
            style={{ fontFamily: "'Indie Flower', cursive" }}
          >
            <Settings size={28} strokeWidth={1.5} className="sm:w-10 sm:h-10" />
            <span className="text-sm sm:text-lg">Options</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowHelpPopup(true)}
            className="flex flex-col items-center gap-1 sm:gap-2 cursor-pointer"
            style={{ fontFamily: "'Indie Flower', cursive" }}
          >
            <HelpCircle size={28} strokeWidth={1.5} className="sm:w-10 sm:h-10" />
            <span className="text-sm sm:text-lg">Aide</span>
          </motion.button>
        </div>
      </header>

      {/* Pop-up Options */}
      <AnimatePresence>
        {showOptionsPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setShowOptionsPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 5 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-6 sm:p-8 max-w-md mx-4 relative"
              style={{
                border: "4px solid #000",
                boxShadow: "8px 8px 0px rgba(0,0,0,0.3)"
              }}
            >
              {/* Bouton fermer */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowOptionsPopup(false)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-full"
                style={{
                  border: "2px solid #000",
                  background: "#fff"
                }}
              >
                <X size={20} strokeWidth={2.5} className="sm:w-6 sm:h-6" />
              </motion.button>

              {/* Contenu */}
              <h2
                className="text-2xl sm:text-3xl mb-3 sm:mb-4 text-center"
                style={{ fontFamily: "'Indie Flower', cursive" }}
              >
                Options
              </h2>
              <p
                className="text-lg sm:text-2xl text-center"
                style={{ fontFamily: "'Indie Flower', cursive" }}
              >
                utilise ta souris pour dessiner frr
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pop-up Aide */}
      <AnimatePresence>
        {showHelpPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setShowHelpPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.8, rotate: 5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: -5 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-6 sm:p-8 max-w-md mx-4 relative"
              style={{
                border: "4px solid #000",
                boxShadow: "8px 8px 0px rgba(0,0,0,0.3)"
              }}
            >
              {/* Bouton fermer */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowHelpPopup(false)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-full"
                style={{
                  border: "2px solid #000",
                  background: "#fff"
                }}
              >
                <X size={20} strokeWidth={2.5} className="sm:w-6 sm:h-6" />
              </motion.button>

              {/* Contenu */}
              <h2
                className="text-2xl sm:text-3xl mb-3 sm:mb-4 text-center"
                style={{ fontFamily: "'Indie Flower', cursive" }}
              >
                Aide
              </h2>
              <p
                className="text-lg sm:text-2xl text-center"
                style={{ fontFamily: "'Indie Flower', cursive" }}
              >
                débrouille toi
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
