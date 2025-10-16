let currentSound = null;

// Reproduce un sonido y detiene el anterior si hay uno activo
function playSound(id, button) {
  stopAllSounds(); // Detiene cualquier audio activo antes de reproducir uno nuevo

  const sound = document.getElementById(id);
  sound.currentTime = 0;
  sound.play();
  currentSound = sound;

  // Efecto visual del botón activo
  const allButtons = document.querySelectorAll('.demo-btn');
  allButtons.forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
}

// Detiene todos los sonidos
function stopAllSounds() {
  const sounds = document.querySelectorAll('audio');
  sounds.forEach(audio => {
    audio.pause();
    audio.currentTime = 0;
  });
  currentSound = null;

  // Quita el estado activo de los botones
  const allButtons = document.querySelectorAll('.demo-btn');
  allButtons.forEach(btn => btn.classList.remove('active'));
}
