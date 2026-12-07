document.addEventListener('DOMContentLoaded', () => {
  
  // 1. MENÚ HAMBURGUESA (Abre y cierra en celulares)
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('nav');
  const navLinks = document.querySelectorAll('nav ul a');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('activo');

      const icon = menuToggle.querySelector('i');
      if (navMenu.classList.contains('activo')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
        menuToggle.setAttribute('aria-expanded', 'true');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Cierra el menú al hacer clic en una sección
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('activo')) {
          navMenu.classList.remove('activo');
          const icon = menuToggle.querySelector('i');
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // 2. MODO CLARO / OSCURO (Cambia los colores al tocar la luna de forma temporal)
  const themeToggle = document.getElementById('theme-toggle');
  
  if (themeToggle) {
    const themeIcon = themeToggle.querySelector('i');

    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('modo-oscuro');

      if (document.body.classList.contains('modo-oscuro')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      }
    });
  }
});

//verificamos si el navegador admite service worker
if ("serviceWorker" in navigator) {

  //Esperamos a que la pagina termine de cargar 
  window.addEventListener("load", () => {

    //Registramos el Service Worker
    navigator.serviceWorker.register("./sw.js")

      //Si se registra correctamente
      .then((registro) => {
        console.log("Service worker registrado correctamente");
        console.log(registro);
      })

      //Si ocurre algun error
      .catch((error) => {
        console.error("Error al registrar el Service worker:", error);
      });
  });
}
