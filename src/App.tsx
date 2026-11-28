import { Outlet } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { Footer } from "./components/layout/Footer.tsx";
import { Header } from "./components/layout/Header.tsx";

/** Layout shared by every route: the page itself is the router outlet. */
export const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">
        <Outlet />
      </main>
      <Footer />
    </MotionConfig>
  );
};
