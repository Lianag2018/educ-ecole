// Écran de veille : après quelques minutes sans toucher l'écran, sur l'accueil seulement, on montre la Terre qui tourne
// (page du globe en mode veille, avec le vrai soleil du moment). Un toucher ramène à l'accueil.
export function armVeille({ canStart, minutes = 5, target = '/meridien/?veille=1' }){
  let last = Date.now();
  const bump = () => { last = Date.now(); };
  for (const type of ['pointerdown', 'pointermove', 'keydown', 'touchstart', 'wheel']) window.addEventListener(type, bump, { passive: true });
  setInterval(() => {
    if (document.hidden) return;
    const playing = [...document.querySelectorAll('audio,video')].some((m) => !m.paused && !m.ended);
    if (playing || !canStart()){ last = Date.now(); return; }
    if (Date.now() - last >= minutes * 60000) location.assign(target);
  }, 5000);
}
