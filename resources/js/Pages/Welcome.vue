<script setup>
  import { Head, Link } from '@inertiajs/vue3'
  import { ref, onMounted } from 'vue'

  // ========================================
  // PROPS: Receives data from Laravel controller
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
  // REACTIVE STATE: Controls entry animations
  // ========================================
  const isVisible = ref(false)

  // ========================================
  // LIFECYCLE HOOK: Runs when component mounts
  // Activate visibility to start animations
  // ========================================
  onMounted(() => {
    isVisible.value = true
  })

  // ========================================
  // STATIC DATA: Technology stack information
  // Each technology has its own icon and colors to differentiate them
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
  <Head title="Welcome" />

  <!-- Main container with animated background blobs -->
  <div class="relative min-h-screen overflow-hidden bg-black">
    <div class="absolute inset-0 overflow-hidden">
      <div class="blob-bg-purple"></div>
      <div class="blob-bg-yellow"></div>
      <div class="blob-bg-pink"></div>
    </div>

    <!-- Centered content container -->
    <div class="relative flex items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8">
      <div class="w-full max-w-4xl" :class="{ 'animate-fade-in': isVisible }">
        <!-- Header section with title and badge -->
        <div class="text-center mb-12 animate-fade-in-down">
          <div class="main-badge">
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
            <div class="pulse-dot-purple"></div>
            <div class="pulse-dot-pink"></div>
            <div class="pulse-dot-red"></div>
          </div>
          <div class="decorative-line"></div>
        </div>

        <!-- Technology stack cards grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <transition-group name="card" tag="div" class="contents">
            <div
              v-for="(tech, index) in techStack"
              :key="tech.name"
              :style="{ animationDelay: `${index * 150}ms` }"
              class="tech-card bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-2xl hover:border-purple-400/50 transition-all duration-300 group relative overflow-hidden"
            >
              <!-- Hover glow effect -->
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

        <!-- Information cards section -->
        ======================================== -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <transition-group name="slide-left" tag="div" class="contents">
            <!-- Features list -->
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

            <!-- Versions list -->
            <div class="info-card">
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
                <div class="info-row">
                  <span class="info-label">Laravel:</span>
                  <span class="info-value">{{ laravelVersion }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">PHP:</span>
                  <span class="info-value">{{ phpVersion }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Vue:</span>
                  <span class="info-value">3.x (Latest)</span>
                </div>
                <div class="info-row">
                  <span class="info-label">InertiaJS:</span>
                  <span class="info-value">Latest</span>
                </div>
              </div>
            </div>
          </transition-group>
        </div>

        <!-- Versions card -->
        <div class="text-center animate-fade-in-up" style="animation-delay: 600ms">
          <div class="relative inline-block">
            <Link href="/dashboard" class="group cta-button">
              <span class="cta-button-base"></span>
              <span class="cta-button-hover"></span>
              <span class="shine-effect">
                <span class="shine-bar"></span>
              </span>
              <span class="cta-button-content">
                <svg class="cta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                Ir al Dashboard
                <svg class="cta-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

        <!-- CTA button section -->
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
   CUSTOM ANIMATIONS:
   These CSS animations create unique visual effects
======================================== */

  /* Blob animation for background circles */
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

  /* Apply blob animation */
  .animate-blob {
    animation: blob 7s infinite;
  }

  /* Delay to desynchronize animations */
  .animation-delay-2000 {
    animation-delay: 2s;
  }

  .animation-delay-4000 {
    animation-delay: 4s;
  }

  /* Basic fade in (opacity + vertical movement) */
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

  /* Fade in from top */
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

  /* Fade in from bottom */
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

  /* Slide in from left */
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

  /* Width expansion (for tech stack progress bars) */
  @keyframes expandWidth {
    to {
      width: 100%;
    }
  }

  /* Shine animation */
  @keyframes shine {
    0% {
      transform: translateX(-100%) skewX(-12deg);
    }
    100% {
      transform: translateX(200%) skewX(-12deg);
    }
  }

  /* Tilt animation (slight inclination) */
  @keyframes tilt {
    0%,
    100% {
      transform: rotate(0deg);
    }
    50% {
      transform: rotate(1deg);
    }
  }

  /* Apply animations */
  .animate-fade-in {
    animation: fadeIn 0.6s ease-out forwards;
  }

  .animate-fade-in-down {
    animation: fadeInDown 0.8s ease-out forwards;
  }

  .animate-fade-in-up {
    animation: fadeInUp 0.8s ease-out forwards;
  }

  /* Additional animations */
  .animate-shine {
    animation: shine 1.5s ease-in-out infinite;
  }

  .animate-tilt {
    animation: tilt 10s infinite;
  }

  /* Transitions for element groups */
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

  /* Hover effect for cards (lift slightly) */
  .card-hover:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  }

  /* ========================================
     COMPONENTES PERSONALIZADOS
  ======================================== */

  /* Animated background elements (blob circles) */
  .blob-bg-purple {
    position: absolute;
    top: -10rem;
    right: -10rem;
    width: 20rem;
    height: 20rem;
    background-color: rgb(168 85 247);
    border-radius: 9999px;
    mix-blend-mode: multiply;
    filter: blur(64px);
    opacity: 0.2;
    animation: blob 7s infinite;
  }

  .blob-bg-yellow {
    position: absolute;
    bottom: -10rem;
    left: -10rem;
    width: 20rem;
    height: 20rem;
    background-color: rgb(234 179 8);
    border-radius: 9999px;
    mix-blend-mode: multiply;
    filter: blur(64px);
    opacity: 0.2;
    animation: blob 7s infinite;
    animation-delay: 2s;
  }

  .blob-bg-pink {
    position: absolute;
    top: 10rem;
    left: 10rem;
    width: 20rem;
    height: 20rem;
    background-color: rgb(236 72 153);
    border-radius: 9999px;
    mix-blend-mode: multiply;
    filter: blur(64px);
    opacity: 0.2;
    animation: blob 7s infinite;
    animation-delay: 4s;
  }

  /* Main badge (Template Ready) */
  .main-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.5rem;
    padding: 0.5rem 1.5rem;
    border-radius: 9999px;
    background-color: rgb(255 255 255 / 0.05);
    backdrop-filter: blur(16px);
    border: 1px solid rgb(255 255 255 / 0.1);
  }

  /* Animated loading dots */
  .pulse-dot {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 9999px;
  }

  .pulse-dot-purple {
    background-color: rgb(168 85 247);
    animation: pulse 2s infinite;
  }

  .pulse-dot-pink {
    background-color: rgb(236 72 153);
    animation: pulse 2s infinite;
    animation-delay: 0.2s;
  }

  .pulse-dot-red {
    background-color: rgb(239 68 68);
    animation: pulse 2s infinite;
    animation-delay: 0.4s;
  }

  /* Technology card */
  .tech-card {
    transition:
      transform 0.3s,
      box-shadow 0.3s;
  }

  .tech-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  }

  /* Info card (Features and Versions) */
  .info-card {
    background-color: rgb(255 255 255 / 0.05);
    backdrop-filter: blur(16px);
    border-radius: 0.75rem;
    padding: 2rem;
    border: 1px solid rgb(255 255 255 / 0.1);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    transition: all 0.3s;
  }

  .info-card:hover {
    background-color: rgb(255 255 255 / 0.1);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  }

  /* Information row (Laravel:, PHP:, etc.) */
  .info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgb(255 255 255 / 0.1);
    color: rgb(209 213 219);
    transition: all 0.3s;
  }

  .info-row:hover {
    border-bottom-color: rgb(255 255 255 / 0.2);
  }

  .info-label {
    font-weight: 500;
    transition: color 0.3s;
  }

  .info-row:hover .info-label {
    color: white;
  }

  .info-value {
    color: rgb(168 85 247);
    font-family:
      ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Monaco, Consolas, 'Liberation Mono',
      'Courier New', monospace;
    font-weight: 700;
    transition: color 0.3s;
  }

  .info-row:hover .info-value {
    color: rgb(236 72 153);
  }

  /* Decorative line */
  .decorative-line {
    width: 8rem;
    height: 0.25rem;
    background: linear-gradient(to right, rgb(168 85 247), rgb(236 72 153), rgb(239 68 68));
    margin-left: auto;
    margin-right: auto;
    border-radius: 9999px;
    box-shadow:
      0 10px 15px -3px rgba(0, 0, 0, 0.1),
      0 4px 6px -2px rgba(0, 0, 0, 0.05);
  }

  /* Main CTA button */
  .cta-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    padding: 1rem 2.5rem;
    font-size: 1.125rem;
    font-weight: 700;
    color: white;
    border-radius: 9999px;
    overflow: hidden;
    transition: all 0.3s;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  }

  .cta-button:hover {
    transform: scale(1.05);
  }

  .cta-button:active {
    transform: scale(0.95);
  }

  .cta-button-base {
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, rgb(147 51 234), rgb(219 39 119), rgb(239 68 68));
    transition: transform 0.3s;
  }

  .cta-button:hover .cta-button-base {
    transform: scale(1.05);
  }

  .cta-button-hover {
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, rgb(168 85 247), rgb(236 72 153), rgb(239 68 68));
    opacity: 0;
    transition: opacity 0.3s;
  }

  .cta-button:hover .cta-button-hover {
    opacity: 1;
  }

  .cta-button-content {
    position: relative;
    display: flex;
    align-items: center;
  }

  .cta-icon {
    width: 1.25rem;
    height: 1.25rem;
    margin-right: 0.5rem;
    transition: transform 0.3s;
  }

  .cta-button:hover .cta-icon {
    transform: rotate(12deg);
  }

  .cta-arrow {
    margin-left: 0.5rem;
    width: 1.25rem;
    height: 1.25rem;
    transition: transform 0.3s;
  }

  .cta-button:hover .cta-arrow {
    transform: translateX(0.25rem);
  }

  /* Glow effect */
  .shine-effect {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 0.5s;
  }

  .cta-button:hover .shine-effect {
    opacity: 1;
  }

  .shine-bar {
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, transparent, rgb(255 255 255 / 0.3), transparent);
    transform: skewX(-12deg);
    animation: shine 1.5s infinite;
  }
</style>
