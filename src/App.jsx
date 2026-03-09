import Home from "./pages/Home";
import ParticleBackground from "./components/3d/ParticleBackground";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-night text-white">
      <ParticleBackground />
      <div className="pointer-events-none fixed inset-0 bg-mesh-light opacity-80" />
      <div className="pointer-events-none fixed -left-16 top-16 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none fixed bottom-0 right-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      <Home />
    </div>
  );
}

export default App;
