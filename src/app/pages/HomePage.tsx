import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Header } from "../components/Header";
import { AvatarSelector, avatars } from "../components/AvatarSelector";
import { SketchButton } from "../components/SketchButton";
import { User, Users } from "lucide-react";

export function HomePage() {
  const [username, setUsername] = useState("");
  const [selectedAvatarIndex, setSelectedAvatarIndex] = useState(0);
  const [lastDrawing, setLastDrawing] = useState<string | null>(null);
  const navigate = useNavigate();

  // Charger le dernier dessin depuis localStorage
  useEffect(() => {
    const loadLastDrawing = () => {
      try {
        const savedDrawing = localStorage.getItem("lastDrawing");
        if (savedDrawing) {
          setLastDrawing(savedDrawing);
        }
      } catch (error) {
        console.error("Failed to load last drawing:", error);
      }
    };

    // Charger au montage
    loadLastDrawing();

    // Écouter les changements de localStorage (quand on revient de la page résultat)
    const handleStorageChange = () => {
      loadLastDrawing();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", loadLastDrawing);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", loadLastDrawing);
    };
  }, []);

  const handleSoloGame = () => {
    const soloPlayer = {
      id: 1,
      username: username || "Joueur",
      avatar: avatars[selectedAvatarIndex].image
    };

    navigate("/draw-guess", {
      state: {
        mode: "solo",
        players: [soloPlayer]
      }
    });
  };

  const handleMultiGame = () => {
    navigate("/player-count", {
      state: {
        username: username || "Joueur",
        avatar: avatars[selectedAvatarIndex].image
      }
    });
  };

  return (
    <div
      className="min-h-screen p-4 sm:p-8"
      style={{
        background: "linear-gradient(135deg, #E3F2FD 0%, #FFF9C4 50%, #F8BBD0 100%)"
      }}
    >
      <Header />

      {/* Main Content Area */}
      <div className="mt-4 sm:mt-8 max-w-7xl mx-auto">
        <div
          className="bg-white shadow-2xl rounded-3xl relative"
          style={{
            border: "4px solid #000",
            borderRadius: "20px",
            boxShadow: "8px 8px 0px rgba(0,0,0,0.2), 12px 12px 0px rgba(0,0,0,0.1)",
            transform: "rotate(-0.5deg)"
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8 p-4 sm:p-8 lg:p-12">
            
            {/* Left Side - User Interface */}
            <div className="flex flex-col gap-4 sm:gap-8">

              {/* Username Input */}
              <div className="flex flex-col gap-3">
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Écris ton blaze..."
                  className="px-3 py-2 sm:px-4 sm:py-3 text-lg sm:text-xl border-3 border-black rounded-lg w-full"
                  style={{
                    fontFamily: "'Indie Flower', cursive",
                    border: "3px solid #000",
                    boxShadow: "4px 4px 0px rgba(0,0,0,0.2)",
                    transform: "rotate(-0.5deg)"
                  }}
                />
              </div>

              {/* Avatar Selector */}
              <AvatarSelector onAvatarChange={setSelectedAvatarIndex} />

              {/* Game Mode Buttons */}
              <div className="flex flex-col gap-3 sm:gap-4 mt-2 sm:mt-4">
                <SketchButton
                  icon={<User size={24} color="#10b981" strokeWidth={3} />}
                  variant="primary"
                  onClick={handleSoloGame}
                >
                  Solo
                </SketchButton>

                <SketchButton
                  icon={<Users size={24} strokeWidth={2.5} />}
                  variant="secondary"
                  onClick={handleMultiGame}
                >
                  Multi
                </SketchButton>
              </div>
            </div>

            {/* Right Side - Dernier dessin */}
            <div className="flex items-center justify-center">
              <div
                className="relative w-full h-full min-h-[250px] sm:min-h-[400px] rounded-lg overflow-hidden border-4 border-black bg-white flex items-center justify-center"
                style={{
                  boxShadow: "6px 6px 0px rgba(0,0,0,0.3)",
                  transform: "rotate(1deg)"
                }}
              >
                {lastDrawing ? (
                  <img
                    src={lastDrawing}
                    alt="Dernier dessin"
                    className="max-w-full max-h-full object-contain p-2 sm:p-4"
                  />
                ) : (
                  <p
                    className="text-xl sm:text-3xl text-center text-gray-400 p-4 sm:p-8"
                    style={{ fontFamily: "'Indie Flower', cursive" }}
                  >
                    Ton dernier chef-d'œuvre apparaîtra ici!
                  </p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}