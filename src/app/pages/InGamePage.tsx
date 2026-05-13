import { useLocation } from "react-router";
import { useRef, useState, useEffect } from "react";

interface Player {
  id: number;
  username: string;
  avatar: string;
}

export function InGamePage() {
  const location = useLocation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Récupérer les données depuis la navigation
  const gameData = location.state as {
    username?: string;
    avatar?: string;
    mode?: string;
    players?: Player[];
  } | null;

  // Déterminer la liste des joueurs selon le mode
  let allPlayers: Player[] = [];

  if (gameData?.mode === "multi" && gameData?.players) {
    // Mode multi : utiliser les joueurs configurés
    allPlayers = gameData.players;
  } else {
    // Mode solo : un seul joueur
    allPlayers = [
      {
        id: 1,
        username: gameData?.username || "Joueur",
        avatar: gameData?.avatar || ""
      }
    ];
  }

  // Configuration du canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Configurer le canvas
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  // Fonctions de dessin
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row"
      style={{
        background: "linear-gradient(135deg, #E3F2FD 0%, #FFF9C4 50%, #F8BBD0 100%)"
      }}
    >
      {/* Zone centrale - Canvas de dessin */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8">
        {/* Titre */}
        <h1
          className="text-2xl sm:text-4xl mb-4 sm:mb-8"
          style={{
            fontFamily: "'Indie Flower', cursive"
          }}
        >
          Complète le dessin
        </h1>

        {/* Canvas de dessin */}
        <div
          className="relative bg-white rounded-lg overflow-x-auto"
          style={{
            border: "4px solid #000",
            boxShadow: "8px 8px 0px rgba(0,0,0,0.2)",
            transform: "rotate(-0.5deg)"
          }}
        >
          {/* Ligne rouge du haut */}
          <div
            className="absolute left-0 right-0 border-t-4 border-red-500"
            style={{
              top: "20%",
              borderStyle: "dashed",
              zIndex: 10,
              pointerEvents: "none"
            }}
          />

          {/* Canvas */}
          <canvas
            ref={canvasRef}
            width={window.innerWidth < 768 ? 350 : 800}
            height={window.innerWidth < 768 ? 400 : 500}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            className="block cursor-crosshair"
            style={{
              borderRadius: "8px"
            }}
          />

          {/* Ligne rouge du bas */}
          <div
            className="absolute left-0 right-0 border-t-4 border-red-500"
            style={{
              bottom: "20%",
              borderStyle: "dashed",
              zIndex: 10,
              pointerEvents: "none"
            }}
          />
        </div>
      </div>

      {/* Panneau des joueurs à droite */}
      <div className="w-full lg:w-80 p-4 sm:p-8">
        <div
          className="bg-white rounded-2xl h-full p-4 sm:p-6"
          style={{
            border: "3px solid #000",
            boxShadow: "6px 6px 0px rgba(0,0,0,0.2)",
            transform: "rotate(0.5deg)"
          }}
        >
          {/* Titre du panneau */}
          <h2
            className="text-2xl sm:text-3xl text-center mb-4 sm:mb-8"
            style={{
              fontFamily: "'Indie Flower', cursive"
            }}
          >
            JOUEURS
          </h2>

          {/* Liste des joueurs */}
          <div className="flex lg:flex-col gap-3 sm:gap-4 overflow-x-auto lg:overflow-x-visible">
            {allPlayers.map((player) => (
              <div
                key={player.id}
                className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg flex-shrink-0 lg:flex-shrink min-w-[150px] lg:min-w-0"
                style={{
                  border: "2px solid #000",
                  boxShadow: "3px 3px 0px rgba(0,0,0,0.1)",
                  transform: `rotate(${Math.sin(player.id) * 1.5}deg)`
                }}
              >
                {/* Avatar */}
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-black flex-shrink-0"
                  style={{
                    boxShadow: "2px 2px 0px rgba(0,0,0,0.2)"
                  }}
                >
                  {player.avatar ? (
                    <img
                      src={player.avatar}
                      alt={player.username}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-400" />
                  )}
                </div>

                {/* Pseudo */}
                <span
                  className="text-base sm:text-lg flex-1 truncate"
                  style={{
                    fontFamily: "'Indie Flower', cursive"
                  }}
                >
                  {player.username}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
