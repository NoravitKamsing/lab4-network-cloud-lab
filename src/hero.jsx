import { createRoot } from 'react-dom/client';
import GradientWaves from './gradient-waves/GradientWaves.jsx';

const mount = document.querySelector('#hero-waves');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let root;

function syncBackground() {
  if (motion.matches) {
    root?.unmount();
    root = undefined;
    return;
  }
  root ??= createRoot(mount);
  root.render(
    <GradientWaves
      horizonColor="#5752bc"
      waveColor="#6958aa"
      crestColor="#9bc4e0"
      speed={0.18}
      opacity={0.82}
      quality="low"
      dpr={1}
      intro={false}
      mouseInteraction={false}
      swellOnClick={false}
    />,
  );
}

syncBackground();
motion.addEventListener('change', syncBackground);
