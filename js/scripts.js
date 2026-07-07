// Промпты для генерации изображений (для справки)
const PROMPTS = {
  hero: `Photorealistic portrait of a confident businesswoman aged 45+, wearing a grey tailored suit, sitting at a wooden desk with a laptop. Soft natural daylight from the left window. Calm gaze directed slightly away from camera. White ceramic cup and notebook on desk. Blurred modern office background. Muted tones, graphite shadows, warm golden highlights. Minimalist composition, 40% negative space on the right side for text overlay. High-end editorial photography style --ar 16:9`,

  about: `Professional headshot of a woman aged 45+ in three-quarter profile. Warm studio lighting, dark graphite background. Friendly but confident expression. Beige blouse and dark blazer. Space for text on the left side. Premium boutique consulting aesthetic, soft focus, warm copper accents in lighting --ar 4:3`,

  bonus: `Minimalist mockup of a tablet on a wooden desk next to a white coffee cup. Screen displays a clean PDF report with growth chart and Russian text "Где вы теряете 15 часов". Soft overhead lighting, no screen glare. Muted color palette, graphite and gold accents. High-resolution product photography style --ar 16:9`
};

// Вывод промптов в консоль
console.log('=== Промпты для генерации изображений ===');
Object.entries(PROMPTS).forEach(([key, val]) => {
  console.log(`\n[${key.toUpperCase()}]\n${val}`);
});

// Лёгкая анимация появления секций
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.about, .bonus').forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.visible').forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });
});

// При появлении — плавно показать
const style = document.createElement('style');
style.textContent = `
  .about.visible, .bonus.visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);
