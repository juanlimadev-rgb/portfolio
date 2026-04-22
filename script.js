document.addEventListener("DOMContentLoaded", () => {

  // ===== BOTÃO VER MAIS =====
  const btn = document.getElementById("btn-ver-mais");
  const extras = document.querySelectorAll(".extra");

  let aberto = false;

  if (btn) {
    btn.addEventListener("click", () => {
      aberto = !aberto;

      extras.forEach(card => {
        card.style.display = aberto ? "block" : "none";
      });

      // 🔥 AQUI SIM (dentro do click)
      btn.innerHTML = aberto 
        ? "Ver menos ↑" 
        : "Ver mais ↓";
    });
  }

  // ===== VÍDEO =====
  const video = document.getElementById("avatar-video");
  const START_TIME = 0.3;
  let jaAnimou = false;

  if (video) {

    // HOVER
    video.addEventListener("mouseenter", () => {
      video.currentTime = START_TIME;
      video.play();
    });

    video.addEventListener("mouseleave", () => {
      video.pause();
      video.currentTime = START_TIME;
    });

    // SCROLL
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !jaAnimou) {
          jaAnimou = true;

          video.currentTime = START_TIME;
          video.play();

          setTimeout(() => {
            video.pause();
          }, 3000);
        }
      });
    }, {
      threshold: 0.6
    });

    observer.observe(video);
  }

});