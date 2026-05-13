import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { InGamePage } from "./pages/InGamePage";
import { PlayerCountPage } from "./pages/PlayerCountPage";
import { BlazeAndSkinPage } from "./pages/BlazeAndSkinPage";
import { DrawGuessPage } from "./pages/DrawGuessPage";
import { FinalResultPage } from "./pages/FinalResultPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/player-count",
    Component: PlayerCountPage,
  },
  {
    path: "/blaze-and-skin",
    Component: BlazeAndSkinPage,
  },
  {
    path: "/draw-guess",
    Component: DrawGuessPage,
  },
  {
    path: "/final-result",
    Component: FinalResultPage,
  },
  {
    path: "/game",
    Component: InGamePage,
  },
]);
