import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { avatars } from "../components/AvatarSelector";

interface Player {
  id: number;
  username: string;
  avatarIndex: number;
}

export function BlazeAndSkinPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const playerData = location.state as {
    username: string;
    avatar: string;
    playerCount: number;
  } | null;

  const playerCount = playerData?.playerCount || 2;

  // Initialiser les joueurs (sauf le joueur 1 qui est déjà configuré)
  const [players, setPlayers] = useState<Player[]>(
    Array.from({ length: playerCount - 1 }, (_, i) => ({
      id: i + 2,
      username: "",
      avatarIndex: 0
    }))
  );

  const handleUsernameChange = (playerId: number, username: string) => {
    setPlayers(prevPlayers =>
      prevPlayers.map(p =>
        p.id === playerId ? { ...p, username } : p
      )
    );
  };

  const handleAvatarChange = (playerId: number, direction: "prev" | "next") => {
    setPlayers(prevPlayers =>
      prevPlayers.map(p => {
        if (p.id !== playerId) return p;

        const newIndex =
          direction === "next"
            ? (p.avatarIndex + 1) % avatars.length
            : (p.avatarIndex - 1 + avatars.length) % avatars.length;

        return { ...p, avatarIndex: newIndex };
      })
    );
  };

  const handleContinue = () => {
    // Vérifier que tous les pseudos sont remplis
    const allFilled = players.every(p => p.username.trim() !== "");

    if (!allFilled) {
      alert("Tous les joueurs doivent entrer leur blaze!");
      return;
    }

    // Créer la liste complète des joueurs avec le joueur 1
    const allPlayers = [
      {
        id: 1,
        username: playerData?.username || "Joueur 1",
        avatar: playerData?.avatar || avatars[0].image
      },
      ...players.map(p => ({
        id: p.id,
        username: p.username,
        avatar: avatars[p.avatarIndex].image
      }))
    ];

    navigate("/draw-guess", {
      state: {
        mode: "multi",
        players: allPlayers
      }
    });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-8"
      style={{
        background: "linear-gradient(135deg, #E3F2FD 0%, #FFF9C4 50%, #F8BBD0 100%)"
      }}
    >
      {/* Rectangle principal */}
      <div
        className="bg-white rounded-3xl p-4 sm:p-8 lg:p-12 max-w-4xl w-full"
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
          Blaze et Skin
        </h1>

        {/* Grille des joueurs */}
        <div className="flex flex-col gap-4 sm:gap-8 mb-6 sm:mb-12">
          {players.map((player) => (
            <div
              key={player.id}
              className="flex flex-col sm:grid sm:grid-cols-[150px_1fr_100px] lg:grid-cols-[200px_1fr_100px] gap-3 sm:gap-6 items-center p-3 sm:p-4 bg-gray-50 rounded-xl"
              style={{
                border: "3px solid #000",
                boxShadow: "4px 4px 0px rgba(0,0,0,0.1)",
                transform: `rotate(${Math.sin(player.id) * 0.5}deg)`
              }}
            >
              {/* Colonne 1 : Sélecteur d'avatar */}
              <div className="flex items-center justify-center gap-2 w-full sm:w-auto">
                {/* Flèche gauche */}
                <motion.button
                  whileHover={{ scale: 1.2, rotate: -10 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleAvatarChange(player.id, "prev")}
                  className="p-1 cursor-pointer"
                >
                  <ChevronLeft size={24} strokeWidth={2.5} className="sm:w-7 sm:h-7" />
                </motion.button>

                {/* Avatar */}
                <motion.div
                  key={player.avatarIndex}
                  initial={{ scale: 0.8, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-lg flex items-center justify-center border-3 border-black overflow-hidden"
                  style={{
                    border: "3px solid #000",
                    boxShadow: "3px 3px 0px rgba(0,0,0,0.2)"
                  }}
                >
                  <img
                    src={avatars[player.avatarIndex].image}
                    alt={avatars[player.avatarIndex].name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Flèche droite */}
                <motion.button
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleAvatarChange(player.id, "next")}
                  className="p-1 cursor-pointer"
                >
                  <ChevronRight size={24} strokeWidth={2.5} className="sm:w-7 sm:h-7" />
                </motion.button>
              </div>

              {/* Colonne 2 : Champ de pseudo */}
              <input
                type="text"
                value={player.username}
                onChange={(e) => handleUsernameChange(player.id, e.target.value)}
                placeholder="Entre ton blaze..."
                maxLength={15}
                className="px-3 py-2 sm:px-4 sm:py-3 text-lg sm:text-xl rounded-lg w-full"
                style={{
                  fontFamily: "'Indie Flower', cursive",
                  border: "3px solid #000",
                  boxShadow: "3px 3px 0px rgba(0,0,0,0.15)"
                }}
              />

              {/* Colonne 3 : Numéro du joueur */}
              <div
                className="text-xl sm:text-2xl text-center w-full sm:w-auto"
                style={{
                  fontFamily: "'Indie Flower', cursive"
                }}
              >
                Joueur {player.id}
              </div>
            </div>
          ))}
        </div>

        {/* Bouton de validation */}
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05, rotate: -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleContinue}
            className="px-6 sm:px-12 py-3 sm:py-4 text-xl sm:text-3xl rounded-xl cursor-pointer transition-all"
            style={{
              border: "4px solid #000",
              background: "#fbbf24",
              boxShadow: "6px 6px 0px rgba(0,0,0,0.3)",
              transform: "rotate(0.5deg)",
              fontFamily: "'Indie Flower', cursive"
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
        onClick={() => navigate("/player-count", { state: playerData })}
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
