import { Header } from "./Header";
import { Footer } from "./Footer";
import { ParticleBackground } from "../effects/ParticleBackground";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-cyber-black text-gray-300 selection:bg-cyan-500/30 selection:text-cyan-200">
      <ParticleBackground />
      <div className="fixed inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] pointer-events-none opacity-20"></div>
      <Header />
      <main className="flex-grow relative z-10 pt-20">{children}</main>
      <Footer />
    </div>
  );
};
