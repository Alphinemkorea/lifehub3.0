import confetti from 'canvas-confetti';

/**
 * Triggers a crisp, colorful celebration confetti animation
 */
export function triggerCelebrationConfetti(type = 'default') {
  try {
    if (type === 'fireworks') {
      const duration = 2.5 * 1000;
      const end = Date.now() + duration;

      const interval = setInterval(function () {
        if (Date.now() > end) {
          return clearInterval(interval);
        }

        confetti({
          startVelocity: 30,
          spread: 360,
          ticks: 60,
          origin: {
            x: Math.random(),
            y: Math.random() - 0.2,
          },
          colors: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899'],
        });
      }, 250);
      return;
    }

    if (type === 'stars') {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
        shapes: ['star', 'circle'],
        colors: ['#fbbf24', '#f59e0b', '#3b82f6', '#10b981'],
      });
      return;
    }

    // Default celebratory burst
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#2563eb', '#7c3aed', '#059669', '#d97706', '#db2777'],
      disableForReducedMotion: true,
    });
  } catch (err) {
    console.warn('Confetti effect failed', err);
  }
}
