import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import { Home, Download } from "lucide-react";

interface Player {
  id: number;
  username: string;
  avatar: string;
}

interface SavedDrawing {
  playerId: number;
  imageData: string;
}

export function FinalResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const resultData = location.state as {
    players: Player[];
    drawings: SavedDrawing[];
    mode?: string;
  } | null;

  const players = resultData?.players || [];
  const drawings = resultData?.drawings || [];
  const isSoloMode = resultData?.mode === "solo" || players.length === 1;

  // Rediriger vers la page d'accueil si aucune donnée n'est disponible
  useEffect(() => {
    if (drawings.length === 0 || players.length === 0) {
      navigate("/");
    }
  }, [drawings.length, players.length, navigate]);

  // Sauvegarder le dessin final dans localStorage
  const saveFinalDrawing = (imageData: string) => {
    try {
      localStorage.setItem("lastDrawing", imageData);
    } catch (error) {
      console.error("Failed to save drawing:", error);
    }
  };

  // Fusionner tous les dessins verticalement
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || drawings.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Dimensions
    const drawingWidth = 900;
    const drawingHeight = 600;

    if (isSoloMode) {
      // Mode solo : afficher le dessin complet tel quel
      canvas.width = drawingWidth;
      canvas.height = drawingHeight;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, drawingWidth, drawingHeight);

      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0);

        // Sauvegarder le dessin final une fois chargé
        setTimeout(() => {
          const finalImageData = canvas.toDataURL();
          saveFinalDrawing(finalImageData);
        }, 100);
      };
      img.src = drawings[0].imageData;
    } else {
      // Mode multi : fusionner les parties BASE 2
      const baseHeight = drawingHeight * 0.25; // 25% pour chaque base
      const base2Height = drawingHeight - (2 * baseHeight); // Zone centrale

      // Le premier joueur contribue BASE 1 + BASE 2, les autres seulement BASE 2
      const totalHeight = baseHeight + (base2Height * drawings.length);

      // Redimensionner le canvas
      canvas.width = drawingWidth;
      canvas.height = totalHeight;

      // Fond blanc
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, drawingWidth, totalHeight);

      let loadedCount = 0;

      // Charger et dessiner chaque dessin
      drawings.forEach((drawing, index) => {
        const img = new Image();
        img.onload = () => {
          // Créer un canvas temporaire pour extraire la bonne partie
          const tempCanvas = document.createElement("canvas");
          tempCanvas.width = drawingWidth;
          tempCanvas.height = drawingHeight;
          const tempCtx = tempCanvas.getContext("2d");

          if (tempCtx) {
            tempCtx.drawImage(img, 0, 0);

            if (index === 0) {
              // Pour le premier joueur, prendre BASE 1 + BASE 2
              const firstPartHeight = baseHeight + base2Height;
              const imageData = tempCtx.getImageData(0, 0, drawingWidth, firstPartHeight);
              ctx.putImageData(imageData, 0, 0);
            } else {
              // Pour les autres joueurs, ne prendre que la BASE 2
              const base2StartY = baseHeight;
              // Calculer la position Y de manière déterministe
              const targetY = baseHeight + (base2Height * index);
              const imageData = tempCtx.getImageData(
                0,
                base2StartY,
                drawingWidth,
                base2Height
              );
              ctx.putImageData(imageData, 0, targetY);
            }
          }

          loadedCount++;

          // Une fois tous les dessins chargés, sauvegarder le résultat final
          if (loadedCount === drawings.length) {
            setTimeout(() => {
              const finalImageData = canvas.toDataURL();
              saveFinalDrawing(finalImageData);
            }, 100);
          }
        };
        img.src = drawing.imageData;
      });
    }
  }, [drawings, isSoloMode]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = "draw-guess-result.png";
    link.href = canvas.toDataURL();
    link.click();
  };

  // Ne rien afficher si aucune donnée n'est disponible
  if (drawings.length === 0 || players.length === 0) {
    return null;
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8"
      style={{
        background: "linear-gradient(135deg, #E3F2FD 0%, #FFF9C4 50%, #F8BBD0 100%)"
      }}
    >
      {/* Titre */}
      <h1
        className="text-3xl sm:text-5xl text-center mb-4 sm:mb-8"
        style={{
          fontFamily: "'Indie Flower', cursive"
        }}
      >
        Résultat Final
      </h1>

      <p
        className="text-lg sm:text-2xl text-center mb-4 sm:mb-8 px-4"
        style={{
          fontFamily: "'Indie Flower', cursive"
        }}
      >
        {isSoloMode
          ? "Voici ton chef-d'œuvre! 🎨"
          : "Voici votre chef-d'œuvre collaboratif! 🎨"}
      </p>

      {/* Canvas avec le résultat fusionné */}
      <div
        className="bg-white rounded-2xl p-2 sm:p-4 mb-4 sm:mb-8 max-h-[60vh] sm:max-h-[70vh] overflow-auto w-full max-w-[95vw]"
        style={{
          border: "4px solid #000",
          boxShadow: "8px 8px 0px rgba(0,0,0,0.2)",
          transform: "rotate(-0.3deg)"
        }}
      >
        <canvas
          ref={canvasRef}
          className="block mx-auto"
          style={{
            borderRadius: "8px",
            maxWidth: "100%",
            height: "auto"
          }}
        />
      </div>

      {/* Boutons */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 w-full max-w-md px-4 sm:px-0">
        <motion.button
          whileHover={{ scale: 1.05, rotate: -1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-lg sm:text-xl cursor-pointer w-full sm:w-auto"
          style={{
            border: "4px solid #000",
            background: "#fbbf24",
            boxShadow: "6px 6px 0px rgba(0,0,0,0.3)",
            fontFamily: "'Indie Flower', cursive"
          }}
        >
          <Download size={20} strokeWidth={2.5} className="sm:w-6 sm:h-6" />
          Télécharger
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, rotate: 1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/")}
          className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-lg sm:text-xl cursor-pointer w-full sm:w-auto"
          style={{
            border: "4px solid #000",
            background: "#10b981",
            boxShadow: "6px 6px 0px rgba(0,0,0,0.3)",
            fontFamily: "'Indie Flower', cursive",
            color: "#fff"
          }}
        >
          <Home size={20} strokeWidth={2.5} className="sm:w-6 sm:h-6" />
          Accueil
        </motion.button>
      </div>

      {/* Liste des contributeurs */}
      {!isSoloMode && (
        <div
          className="mt-4 sm:mt-8 bg-white rounded-2xl p-4 sm:p-6 mx-4 sm:mx-0"
          style={{
            border: "3px solid #000",
            boxShadow: "6px 6px 0px rgba(0,0,0,0.2)",
            transform: "rotate(0.5deg)"
          }}
        >
          <h2
            className="text-xl sm:text-2xl text-center mb-3 sm:mb-4"
            style={{
              fontFamily: "'Indie Flower', cursive"
            }}
          >
            Artistes
          </h2>
          <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
            {players.map((player) => (
              <div
                key={player.id}
                className="flex flex-col items-center gap-1 sm:gap-2"
              >
                <div
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden border-3 border-black"
                  style={{
                    boxShadow: "3px 3px 0px rgba(0,0,0,0.2)"
                  }}
                >
                  <img
                    src={player.avatar}
                    alt={player.username}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className="text-sm sm:text-lg text-center"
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
    </div>
  );
}
