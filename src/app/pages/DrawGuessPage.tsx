import { useRef, useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import { Eraser, Pencil, ArrowRight, Check } from "lucide-react";

interface Player {
  id: number;
  username: string;
  avatar: string;
}

interface SavedDrawing {
  playerId: number;
  imageData: string;
}

export function DrawGuessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentTool, setCurrentTool] = useState<"pen" | "eraser">("pen");
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [savedDrawings, setSavedDrawings] = useState<SavedDrawing[]>([]);
  const [previousDrawingLoaded, setPreviousDrawingLoaded] = useState(false);

  const gameData = location.state as {
    mode?: string;
    players?: Player[];
  } | null;

  const players = gameData?.players || [];
  const currentPlayer = players[currentPlayerIndex];
  const isSoloMode = gameData?.mode === "solo" || players.length === 1;

  // Rediriger vers la page d'accueil si aucun joueur n'est défini
  useEffect(() => {
    if (players.length === 0) {
      navigate("/");
    }
  }, [players.length, navigate]);

  // Dimensions du canvas - responsive
  const isMobile = window.innerWidth < 768;
  const CANVAS_WIDTH = isMobile ? 350 : 900;
  const CANVAS_HEIGHT = isMobile ? 400 : 600;
  const BASE_HEIGHT = CANVAS_HEIGHT * 0.25; // 25% pour chaque base

  // Configuration du canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fond blanc
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Configurer le style de dessin
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Dessiner les lignes rouges BASE 1 et BASE 2
    drawBaselines(ctx);

    // Charger le dessin précédent si nécessaire
    if (currentPlayerIndex > 0 && !previousDrawingLoaded) {
      loadPreviousDrawing();
    }
  }, [currentPlayerIndex, previousDrawingLoaded]);

  const drawBaselines = (ctx: CanvasRenderingContext2D) => {
    ctx.save();
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 5]);

    // Ligne BASE 1 (haut)
    ctx.beginPath();
    ctx.moveTo(0, BASE_HEIGHT);
    ctx.lineTo(CANVAS_WIDTH, BASE_HEIGHT);
    ctx.stroke();

    // Ligne BASE 2 (bas)
    ctx.beginPath();
    ctx.moveTo(0, CANVAS_HEIGHT - BASE_HEIGHT);
    ctx.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT - BASE_HEIGHT);
    ctx.stroke();

    ctx.restore();
  };

  const loadPreviousDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const previousDrawing = savedDrawings[currentPlayerIndex - 1];
    if (previousDrawing) {
      const img = new Image();
      img.onload = () => {
        // Créer un canvas temporaire pour extraire la BASE 2 du joueur précédent
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = CANVAS_WIDTH;
        tempCanvas.height = CANVAS_HEIGHT;
        const tempCtx = tempCanvas.getContext("2d");

        if (tempCtx) {
          // Dessiner l'image complète du joueur précédent
          tempCtx.drawImage(img, 0, 0);

          // Extraire uniquement la partie inférieure de la BASE 2 du joueur précédent
          const base2StartY = BASE_HEIGHT;
          const base2Height = CANVAS_HEIGHT - (2 * BASE_HEIGHT);

          // Calculer la position de la partie inférieure de la BASE 2
          // On prend seulement la partie basse de la BASE 2 (équivalent à la hauteur de BASE 1)
          const base2BottomStartY = base2StartY + base2Height - BASE_HEIGHT;

          // Placer la partie inférieure de la BASE 2 dans la BASE 1 du joueur actuel
          ctx.globalAlpha = 1.0;
          ctx.drawImage(
            tempCanvas,
            0, base2BottomStartY, // source x, y (partie inférieure de la BASE 2 du joueur précédent)
            CANVAS_WIDTH, BASE_HEIGHT, // source width, height (on prend une hauteur égale à BASE 1)
            0, 0, // destination x, y (BASE 1 du joueur actuel)
            CANVAS_WIDTH, BASE_HEIGHT // destination width, height (même taille)
          );
        }

        // Redessiner les lignes par dessus
        drawBaselines(ctx);
        setPreviousDrawingLoaded(true);
      };
      img.src = previousDrawing.imageData;
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDrawing(true);

    ctx.beginPath();
    ctx.moveTo(x, y);

    if (currentTool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 20;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 3;
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsDrawing(false);

    // Réinitialiser les paramètres
    ctx.globalCompositeOperation = "source-over";
    ctx.lineWidth = 3;
    ctx.globalAlpha = 1.0;

    // Redessiner la BASE 1 si elle existe (pour s'assurer qu'elle n'a pas été effacée par la gomme)
    if (currentPlayerIndex > 0 && savedDrawings[currentPlayerIndex - 1]) {
      const previousDrawing = savedDrawings[currentPlayerIndex - 1];
      const img = new Image();
      img.onload = () => {
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = CANVAS_WIDTH;
        tempCanvas.height = CANVAS_HEIGHT;
        const tempCtx = tempCanvas.getContext("2d");

        if (tempCtx) {
          tempCtx.drawImage(img, 0, 0);

          const base2StartY = BASE_HEIGHT;
          const base2Height = CANVAS_HEIGHT - (2 * BASE_HEIGHT);

          // Calculer la position de la partie inférieure de la BASE 2
          const base2BottomStartY = base2StartY + base2Height - BASE_HEIGHT;

          // Redessiner seulement la partie inférieure de la BASE 2 dans la BASE 1
          ctx.drawImage(
            tempCanvas,
            0, base2BottomStartY, // source x, y (partie inférieure de la BASE 2)
            CANVAS_WIDTH, BASE_HEIGHT, // source width, height
            0, 0, // destination x, y (BASE 1 du joueur actuel)
            CANVAS_WIDTH, BASE_HEIGHT // destination width, height
          );
        }

        // Redessiner les lignes
        drawBaselines(ctx);
      };
      img.src = previousDrawing.imageData;
    } else {
      // Juste redessiner les lignes
      drawBaselines(ctx);
    }
  };

  const handleNext = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Vérifier que le joueur actuel existe
    if (!currentPlayer) {
      console.error("No current player found");
      return;
    }

    // Sauvegarder le dessin actuel
    const imageData = canvas.toDataURL();
    const newSavedDrawings = [
      ...savedDrawings,
      { playerId: currentPlayer.id, imageData }
    ];
    setSavedDrawings(newSavedDrawings);

    // En mode solo ou si c'est le dernier joueur en mode multi
    if (isSoloMode || currentPlayerIndex === players.length - 1) {
      // Fin de la partie - aller au résultat final
      navigate("/final-result", {
        state: {
          players,
          drawings: newSavedDrawings,
          mode: gameData?.mode
        }
      });
    } else {
      // Passer au joueur suivant (mode multi uniquement)
      setPreviousDrawingLoaded(false);
      setCurrentPlayerIndex(currentPlayerIndex + 1);
    }
  };

  // Ne rien afficher si aucun joueur n'est défini
  if (players.length === 0 || !currentPlayer) {
    return null;
  }

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row p-4 sm:p-8 gap-4 sm:gap-6"
      style={{
        background: "linear-gradient(135deg, #E3F2FD 0%, #FFF9C4 50%, #F8BBD0 100%)"
      }}
    >
      {/* Zone centrale - Canvas */}
      <div className="flex-1 flex flex-col">
        {/* Titre */}
        <h1
          className="text-2xl sm:text-4xl lg:text-5xl text-center mb-3 sm:mb-6"
          style={{
            fontFamily: "'Indie Flower', cursive"
          }}
        >
          Dessine et complète
        </h1>

        {/* Canvas de dessin */}
        <div
          className="relative bg-white rounded-2xl mb-4 overflow-x-auto"
          style={{
            border: "4px solid #000",
            boxShadow: "8px 8px 0px rgba(0,0,0,0.2)",
            transform: "rotate(-0.3deg)",
            alignSelf: "center"
          }}
        >
          {/* Labels BASE */}
          <div
            className="absolute left-2 sm:left-4 text-red-500 text-sm sm:text-xl flex items-center gap-1 sm:gap-2"
            style={{
              top: `${BASE_HEIGHT - 25}px`,
              fontFamily: "'Indie Flower', cursive",
              zIndex: 10,
              pointerEvents: "none"
            }}
          >
            BASE 1
            {currentPlayerIndex > 0 && (
              <span className="text-xs sm:text-sm text-gray-500 hidden sm:inline">(Dessin du joueur précédent)</span>
            )}
          </div>
          <div
            className="absolute left-2 sm:left-4 text-red-500 text-sm sm:text-xl flex items-center gap-1 sm:gap-2"
            style={{
              top: `${CANVAS_HEIGHT - BASE_HEIGHT - 25}px`,
              fontFamily: "'Indie Flower', cursive",
              zIndex: 10,
              pointerEvents: "none"
            }}
          >
            BASE 2
            <span className="text-xs sm:text-sm text-blue-600 hidden sm:inline">(Sera transmis au suivant)</span>
          </div>

          {/* Canvas */}
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            className="block cursor-crosshair"
            style={{
              borderRadius: "12px"
            }}
          />
        </div>

        {/* Info joueur actuel */}
        <div
          className="flex flex-col gap-1 sm:gap-2 px-2 sm:px-0"
          style={{
            fontFamily: "'Indie Flower', cursive",
            marginLeft: "0",
            textAlign: "center"
          }}
        >
          {!isSoloMode && (
            <>
              <div className="text-xl sm:text-2xl lg:text-3xl">
                Au tour de{" "}
                <span className="font-bold text-green-600">
                  {currentPlayer?.username || `Joueur ${currentPlayerIndex + 1}`}
                </span>
              </div>
              <div className="text-sm sm:text-lg lg:text-xl text-gray-600">
                {currentPlayerIndex === 0
                  ? "Dessine ce que tu veux ! Seule la partie BASE 2 sera transmise."
                  : "Continue le dessin ! La BASE 2 du joueur précédent est visible en BASE 1."}
              </div>
            </>
          )}
          {isSoloMode && (
            <>
              <div className="text-xl sm:text-2xl lg:text-3xl">
                <span className="font-bold text-green-600">
                  {currentPlayer?.username}
                </span>
                , dessine ce que tu veux !
              </div>
              <div className="text-sm sm:text-lg lg:text-xl text-gray-600">
                Laisse libre cours à ton imagination 🎨
              </div>
            </>
          )}
        </div>
      </div>

      {/* Panneau droit */}
      <div className="w-full lg:w-80 flex flex-col gap-4 sm:gap-6">
        {/* Panneau des joueurs - uniquement en mode multi */}
        {!isSoloMode && (
          <div
            className="bg-white rounded-2xl p-4 sm:p-6"
            style={{
              border: "3px solid #000",
              boxShadow: "6px 6px 0px rgba(0,0,0,0.2)",
              transform: "rotate(0.5deg)"
            }}
          >
            <h2
              className="text-2xl sm:text-3xl text-center mb-4 sm:mb-6"
              style={{
                fontFamily: "'Indie Flower', cursive"
              }}
            >
              JOUEURS
            </h2>

            <div className="flex lg:flex-col gap-2 sm:gap-3 overflow-x-auto lg:overflow-x-visible">
              {players.map((player, index) => (
                <div
                  key={player.id}
                  className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg transition-all flex-shrink-0 lg:flex-shrink min-w-[180px] lg:min-w-0"
                  style={{
                    border: "2px solid #000",
                    background:
                      index === currentPlayerIndex
                        ? "#d1fae5"
                        : index < currentPlayerIndex
                        ? "#f3f4f6"
                        : "#fff",
                    boxShadow: "2px 2px 0px rgba(0,0,0,0.1)"
                  }}
                >
                  {/* Checkbox / Indicateur */}
                  <div
                    className="w-5 h-5 sm:w-6 sm:h-6 rounded border-2 border-black flex items-center justify-center flex-shrink-0"
                    style={{
                      background: index < currentPlayerIndex ? "#10b981" : "#fff"
                    }}
                  >
                    {index < currentPlayerIndex && (
                      <Check size={14} color="#fff" strokeWidth={3} className="sm:w-4 sm:h-4" />
                    )}
                    {index === currentPlayerIndex && (
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400 animate-pulse" />
                    )}
                  </div>

                  {/* Avatar */}
                  <div
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-black flex-shrink-0"
                    style={{
                      boxShadow: "2px 2px 0px rgba(0,0,0,0.2)"
                    }}
                  >
                    <img
                      src={player.avatar}
                      alt={player.username}
                      className="w-full h-full object-cover"
                    />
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
        )}

        {/* Toolbox */}
        <div
          className="bg-white rounded-2xl p-4 sm:p-6"
          style={{
            border: "3px solid #000",
            boxShadow: "6px 6px 0px rgba(0,0,0,0.2)",
            transform: "rotate(-0.5deg)"
          }}
        >
          <h3
            className="text-xl sm:text-2xl text-center mb-3 sm:mb-4"
            style={{
              fontFamily: "'Indie Flower', cursive"
            }}
          >
            Outils
          </h3>

          <div className="flex gap-3 sm:gap-4">
            {/* Pinceau */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentTool("pen")}
              className="flex-1 p-3 sm:p-4 rounded-xl flex flex-col items-center gap-1 sm:gap-2 cursor-pointer"
              style={{
                border: "3px solid #000",
                background: currentTool === "pen" ? "#fbbf24" : "#fff",
                boxShadow: "3px 3px 0px rgba(0,0,0,0.2)"
              }}
            >
              <Pencil size={28} strokeWidth={2.5} className="sm:w-8 sm:h-8" />
              <span
                className="text-xs sm:text-sm"
                style={{ fontFamily: "'Indie Flower', cursive" }}
              >
                Crayon
              </span>
            </motion.button>

            {/* Gomme */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentTool("eraser")}
              className="flex-1 p-3 sm:p-4 rounded-xl flex flex-col items-center gap-1 sm:gap-2 cursor-pointer"
              style={{
                border: "3px solid #000",
                background: currentTool === "eraser" ? "#fbbf24" : "#fff",
                boxShadow: "3px 3px 0px rgba(0,0,0,0.2)"
              }}
            >
              <Eraser size={28} strokeWidth={2.5} className="sm:w-8 sm:h-8" />
              <span
                className="text-xs sm:text-sm"
                style={{ fontFamily: "'Indie Flower', cursive" }}
              >
                Gomme
              </span>
            </motion.button>
          </div>
        </div>

        {/* Bouton Next */}
        <motion.button
          whileHover={{ scale: 1.05, rotate: 1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
          className="p-3 sm:p-4 rounded-xl flex items-center justify-center gap-2 text-xl sm:text-2xl cursor-pointer"
          style={{
            border: "4px solid #000",
            background: "#10b981",
            boxShadow: "6px 6px 0px rgba(0,0,0,0.3)",
            fontFamily: "'Indie Flower', cursive",
            color: "#fff"
          }}
        >
          {isSoloMode ? "Terminer" : "Next"}
          <ArrowRight size={24} strokeWidth={3} className="sm:w-7 sm:h-7" />
        </motion.button>
      </div>
    </div>
  );
}
