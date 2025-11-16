<script setup>
  import { Head, Link } from '@inertiajs/vue3'
  import { ref, onMounted } from 'vue'

  // ========================================
  // PROPS: Recibe datos desde el controlador Laravel
  // ========================================
  defineProps({
    laravelVersion: {
      type: String,
      required: true,
    },
    phpVersion: {
      type: String,
      required: true,
    },
  })

  // ========================================
  // ESTADO REACTIVO: Controla las animaciones de entrada
  // ========================================
  const isVisible = ref(false)

  // ========================================
  // HOOK DE CICLO DE VIDA: Se ejecuta cuando el componente se monta
  // Activamos la visibilidad para iniciar animaciones
  // ========================================
  onMounted(() => {
    isVisible.value = true
  })

  // ========================================
  // DATOS ESTÁTICOS: Información del stack tecnologico
  // Cada tecnología tiene su propio ícono y colores para diferenciarlas
  // ========================================
  const techStack = [
    {
      name: 'Laravel',
      version: '12.x',
      icon: '🚀',
      color: 'from-red-500 to-red-600',
    },
    {
      name: 'PHP',
      version: '8.x',
      icon: '🐘',
      color: 'from-purple-500 to-indigo-600',
    },
    {
      name: 'Vue.js',
      version: '3.x',
      icon: '💚',
      color: 'from-green-400 to-green-600',
    },
    {
      name: 'InertiaJS',
      version: 'Latest',
      icon: '⚡',
      color: 'from-blue-500 to-cyan-500',
    },
  ]
</script>

<template>
  <!-- ========================================
       HEAD: Establece el título de la página en el navegador
       InertiaJS maneja automáticamente las meta tags
  ======================================== -->
  <Head title="Welcome" />

  <div class="test relative min-h-screen bg-gradient-to-br from-slate-900">prueba</div>

  <!-- ========================================
       CONTENEDOR PRINCIPAL: Layout con gradiente oscuro
       - relative: Para posicionar elementos absolutos internos
       - overflow-hidden: Oculta elementos que se salgan del contenedor
       - Gradiente: De negro/púrpura para un look moderno
  ======================================== -->
  <div
    class="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden"
  >
    <!-- ========================================
         ELEMENTOS DE FONDO ANIMADOS: Círculos con blur para efecto visual
         - position absolute: Posicionados relativo al contenedor padre
         - filter blur-xl: Desenfoque fuerte para efecto "blob"
         - opacity-20: Transparencia para efecto sutil
         - animate-blob: Animación personalizada CSS (definida abajo)
    ======================================== -->
    <div class="absolute inset-0 overflow-hidden">
      <div
        class="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"
      ></div>
      <div
        class="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"
      ></div>
      <div
        class="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"
      ></div>
    </div>

    <!-- ========================================
         CONTENIDO PRINCIPAL: Centro de la página con espaciado responsivo
         - relative: Por encima de los elementos de fondo
         - p-4 sm:p-6 lg:p-8: Padding responsivo
    ======================================== -->
    <div class="relative flex items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8">
      <div class="w-full max-w-4xl" :class="{ 'animate-fade-in': isVisible }">
        <!-- ========================================
             SECCIÓN HEADER: Título principal y subtítulo
             - text-5xl sm:text-6xl lg:text-7xl: Tamaño responsivo
             - bg-clip-text: Permite usar gradientes en texto
             - mb-6: Margin bottom para separar del contenido siguiente
        ======================================== -->
        <div class="text-center mb-12 animate-fade-in-down">
          <div
            class="inline-flex items-center justify-center mb-6 px-6 py-2 rounded-full bg-white/5 backdrop-blur-lg border border-white/10"
          >
            <svg class="w-5 h-5 mr-2 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z" />
            </svg>
            <span class="text-sm font-medium text-gray-300">Template Base Listo</span>
          </div>
          <h1
            class="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 mb-6 drop-shadow-2xl"
          >
            Full Stack Template
          </h1>
          <p class="text-xl sm:text-2xl text-white/90 mb-6 font-medium">
            Laravel + Vue 3 + InertiaJS
          </p>
          <div class="flex items-center justify-center space-x-2 mb-4">
            <div class="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
            <div
              class="w-2 h-2 rounded-full bg-pink-500 animate-pulse"
              style="animation-delay: 0.2s"
            ></div>
            <div
              class="w-2 h-2 rounded-full bg-red-500 animate-pulse"
              style="animation-delay: 0.4s"
            ></div>
          </div>
          <div
            class="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 mx-auto rounded-full shadow-lg shadow-purple-500/30"
          ></div>
        </div>

        <!-- ========================================
             TARJETAS DE TECNOLOGÍAS: Grid de 4 columnas en desktop
             - grid-cols-1 sm:grid-cols-2 lg:grid-cols-4: Responsive grid
             - gap-6: Espaciado entre tarjetas
             - transition-group: Animaciones de entrada para cada tarjeta
        ======================================== -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <transition-group name="card" tag="div" class="contents">
            <div
              v-for="(tech, index) in techStack"
              :key="tech.name"
              :style="{ animationDelay: `${index * 150}ms` }"
              class="card-hover bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-2xl hover:border-purple-400/50 transition-all duration-300 group relative overflow-hidden"
            >
              <!-- Efecto de brillo al hover -->
              <div
                class="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-pink-600/0 to-purple-600/0 group-hover:from-purple-600/20 group-hover:via-pink-600/20 group-hover:to-purple-600/20 transition-all duration-500 opacity-0 group-hover:opacity-100"
              ></div>

              <div class="relative">
                <div
                  class="text-4xl mb-3 transform transition-all duration-300 hover:scale-110 group-hover:rotate-12"
                >
                  {{ tech.icon }}
                </div>
                <h3
                  class="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors"
                >
                  {{ tech.name }}
                </h3>
                <p class="text-gray-300 text-sm font-medium">{{ tech.version }}</p>
                <div class="mt-4 h-1 bg-gradient-to-r rounded-full overflow-hidden">
                  <div
                    class="h-full bg-gradient-to-r transition-all duration-1000 ease-out"
                    :class="tech.color"
                    :style="{
                      width: isVisible ? '100%' : '0%',
                      animationDelay: `${index * 150 + 200}ms`,
                    }"
                  ></div>
                </div>
              </div>
            </div>
          </transition-group>
        </div>

        <!-- ========================================
             TARJETAS INFORMATIVAS: 2 columnas en desktop (Características y Versiones)
             - grid-cols-1 md:grid-cols-2: Una columna en móvil, dos en desktop
             - bg-white/10: Fondo blanco con 10% de opacidad (efecto cristal)
             - backdrop-blur-lg: Efecto blur del fondo
        ======================================== -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <transition-group name="slide-left" tag="div" class="contents">
            <!-- TARJETA DE CARACTERÍSTICAS -->
            <div
              class="bg-white/5 backdrop-blur-lg rounded-xl p-8 border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300 hover:shadow-purple-500/20 hover:shadow-2xl group"
            >
              <h2 class="text-2xl font-bold text-white mb-4 flex items-center">
                <svg
                  class="w-8 h-8 mr-3 text-purple-400 group-hover:text-purple-300 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Características
              </h2>
              <ul class="space-y-3 text-gray-300">
                <li class="flex items-start group/item hover:text-white transition-colors">
                  <svg
                    class="w-5 h-5 text-emerald-400 mr-2 mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <span class="group-hover/item:translate-x-1 transition-transform"
                    >Routing SPA con InertiaJS</span
                  >
                </li>
                <li class="flex items-start group/item hover:text-white transition-colors">
                  <svg
                    class="w-5 h-5 text-emerald-400 mr-2 mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <span class="group-hover/item:translate-x-1 transition-transform"
                    >Build system optimizado con Vite</span
                  >
                </li>
                <li class="flex items-start group/item hover:text-white transition-colors">
                  <svg
                    class="w-5 h-5 text-emerald-400 mr-2 mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <span class="group-hover/item:translate-x-1 transition-transform"
                    >Styling moderno con TailwindCSS</span
                  >
                </li>
                <li class="flex items-start group/item hover:text-white transition-colors">
                  <svg
                    class="w-5 h-5 text-emerald-400 mr-2 mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <span class="group-hover/item:translate-x-1 transition-transform"
                    >Base de datos SQLite configurada</span
                  >
                </li>
              </ul>
            </div>

            <!-- TARJETA DE VERSIONES -->
            <div
              class="bg-white/5 backdrop-blur-lg rounded-xl p-8 border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300 hover:shadow-purple-500/20 hover:shadow-2xl group"
            >
              <h2 class="text-2xl font-bold text-white mb-4 flex items-center">
                <svg
                  class="w-8 h-8 mr-3 text-pink-400 group-hover:text-pink-300 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                Versiones
              </h2>
              <div class="space-y-4">
                <div
                  class="flex justify-between items-center text-gray-300 pb-3 border-b border-white/10 hover:border-white/20 transition-colors group/item"
                >
                  <span class="font-medium group-hover/item:text-white transition-colors"
                    >Laravel:</span
                  >
                  <span
                    class="text-purple-400 font-mono font-bold group-hover/item:text-pink-400 transition-colors"
                    >{{ laravelVersion }}</span
                  >
                </div>
                <div
                  class="flex justify-between items-center text-gray-300 pb-3 border-b border-white/10 hover:border-white/20 transition-colors group/item"
                >
                  <span class="font-medium group-hover/item:text-white transition-colors"
                    >PHP:</span
                  >
                  <span
                    class="text-purple-400 font-mono font-bold group-hover/item:text-pink-400 transition-colors"
                    >{{ phpVersion }}</span
                  >
                </div>
                <div
                  class="flex justify-between items-center text-gray-300 pb-3 border-b border-white/10 hover:border-white/20 transition-colors group/item"
                >
                  <span class="font-medium group-hover/item:text-white transition-colors"
                    >Vue:</span
                  >
                  <span
                    class="text-purple-400 font-mono font-bold group-hover/item:text-pink-400 transition-colors"
                    >3.x (Latest)</span
                  >
                </div>
                <div
                  class="flex justify-between items-center text-gray-300 hover:border-white/20 transition-colors group/item"
                >
                  <span class="font-medium group-hover/item:text-white transition-colors"
                    >InertiaJS:</span
                  >
                  <span
                    class="text-purple-400 font-mono font-bold group-hover/item:text-pink-400 transition-colors"
                    >Latest</span
                  >
                </div>
              </div>
            </div>
          </transition-group>
        </div>

        <!-- ========================================
             BOTÓN CTA (Call To Action): Enlace al Dashboard
             - relative: Para posicionar elementos absolutos internos
             - overflow-hidden: Evita que el contenido se desborde
             - hover:scale-105: Efecto de zoom al pasar el mouse
             - Doble gradiente: Uno base y otro que aparece en hover
        ======================================== -->
        <div class="text-center animate-fade-in-up" style="animation-delay: 600ms">
          <div class="relative inline-block">
            <!-- Glow effect -->
            <div
              class="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-full blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"
            ></div>
            <Link
              href="/dashboard"
              class="group relative inline-flex items-center px-10 py-4 text-lg font-bold text-white rounded-full overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl"
            >
              <span
                class="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 transition-transform group-hover:scale-105"
              ></span>
              <span
                class="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></span>

              <!-- Animated shine effect -->
              <span
                class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <span
                  class="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shine"
                ></span>
              </span>

              <span class="relative flex items-center">
                <svg
                  class="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                Ir al Dashboard
                <svg
                  class="ml-2 w-5 h-5 transform transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>

        <!-- ========================================
             FOOTER: Texto de cierre
             - mt-16: Margin top para separar del contenido principal
             - text-gray-500: Color gris claro
        ======================================== -->
        <div class="mt-16 text-center">
          <p class="text-gray-500 text-sm">Desarrollado con ❤️ usando las mejores tecnologías</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  body,
  .test {
    background-color: grey;
  }
  /* ========================================
   ANIMACIONES PERSONALIZADAS:
   Estas animaciones CSS crean efectos visuales únicos
======================================== */

  /* Animación de "blob" para los círculos de fondo */
  @keyframes blob {
    0%,
    100% {
      transform: translate(0px, 0px) scale(1);
    }
    33% {
      transform: translate(30px, -50px) scale(1.1);
    }
    66% {
      transform: translate(-20px, 20px) scale(0.9);
    }
  }

  /* Aplicar animación blob */
  .animate-blob {
    animation: blob 7s infinite;
  }

  /* Delay para desincronizar las animaciones */
  .animation-delay-2000 {
    animation-delay: 2s;
  }

  .animation-delay-4000 {
    animation-delay: 4s;
  }

  /* Fade in básico (opacidad + movimiento vertical) */
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Fade in desde arriba */
  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Fade in desde abajo */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Slide in desde la izquierda */
  @keyframes slideLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  /* Expansión de ancho (para las barras de progreso de tech stack) */
  @keyframes expandWidth {
    to {
      width: 100%;
    }
  }

  /* Animación de brillo (shine) */
  @keyframes shine {
    0% {
      transform: translateX(-100%) skewX(-12deg);
    }
    100% {
      transform: translateX(200%) skewX(-12deg);
    }
  }

  /* Animación tilt (ligera inclinación) */
  @keyframes tilt {
    0%,
    100% {
      transform: rotate(0deg);
    }
    50% {
      transform: rotate(1deg);
    }
  }

  /* Aplicar animaciones */
  .animate-fade-in {
    animation: fadeIn 0.6s ease-out forwards;
  }

  .animate-fade-in-down {
    animation: fadeInDown 0.8s ease-out forwards;
  }

  .animate-fade-in-up {
    animation: fadeInUp 0.8s ease-out forwards;
  }

  /* Animaciones adicionales */
  .animate-shine {
    animation: shine 1.5s ease-in-out infinite;
  }

  .animate-tilt {
    animation: tilt 10s infinite;
  }

  /* Transiciones para grupos de elementos */
  .slide-left-enter-active {
    transition: all 0.5s ease-out;
  }

  .slide-left-enter-from {
    opacity: 0;
    transform: translateX(-30px);
  }

  .card-enter-active {
    transition: all 0.5s ease-out;
  }

  .card-enter-from {
    opacity: 0;
    transform: scale(0.9) translateY(20px);
  }

  /* Efecto hover para tarjetas (levantar ligeramente) */
  .card-hover:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  }
</style>
