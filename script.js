function abrirCarta() {
  const mensaje = document.getElementById("mensaje");
  const boton = document.getElementById("btnAbrir");
  
  // Agregar clase para animar la desaparición del botón
  boton.classList.add("boton-oculto");
  
  // Esperar a que termine la animación del botón antes de mostrar el mensaje
  setTimeout(() => {
    // Ocultar completamente el botón
    boton.style.display = "none";
    
    // Mostrar el mensaje con animación
    mensaje.classList.remove("mensaje-oculto");
    mensaje.classList.add("mensaje-visible");
    
    // Agregar efecto de confeti (opcional)
    crearConfeti();
  }, 800);
}

// Función para crear efecto de confeti
function crearConfeti() {
  const colores = ['#ff4d6d', '#ff758f', '#ff8fa3', '#ffc9d9', '#ffe6ec'];
  const cantidadConfeti = 50;
  
  for (let i = 0; i < cantidadConfeti; i++) {
    setTimeout(() => {
      const confeti = document.createElement('div');
      confeti.style.position = 'fixed';
      confeti.style.width = '10px';
      confeti.style.height = '10px';
      confeti.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
      confeti.style.left = Math.random() * 100 + '%';
      confeti.style.top = '-10px';
      confeti.style.borderRadius = '50%';
      confeti.style.pointerEvents = 'none';
      confeti.style.zIndex = '1000';
      confeti.style.opacity = '1';
      
      document.body.appendChild(confeti);
      
      // Animación de caída
      const duracion = Math.random() * 3 + 2;
      const rotacion = Math.random() * 360;
      const desplazamiento = (Math.random() - 0.5) * 100;
      
      confeti.animate([
        {
          transform: 'translateY(0) rotate(0deg) translateX(0)',
          opacity: 1
        },
        {
          transform: `translateY(${window.innerHeight + 20}px) rotate(${rotacion}deg) translateX(${desplazamiento}px)`,
          opacity: 0
        }
      ], {
        duration: duracion * 1000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      });
      
      // Eliminar el confeti después de la animación
      setTimeout(() => {
        confeti.remove();
      }, duracion * 1000);
    }, i * 30);
  }
}