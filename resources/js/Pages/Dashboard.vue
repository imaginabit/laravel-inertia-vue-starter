<script setup>
  import { Head, Link } from '@inertiajs/vue3'
  import { ref, computed, onMounted } from 'vue'

  // ========================================
  // PROPS: Receives user data from Laravel controller
  // ========================================
  defineProps({
    user: {
      type: Object,
      required: true,
      default: () => ({
        name: 'Usuario Demo',
        email: 'demo@example.com',
      }),
    },
  })

  // ========================================
  // REACTIVE STATE: Variables to control animations and data
  // ========================================
  const isVisible = ref(false)
  const stats = ref({
    totalProjects: 42,
    completedTasks: 128,
    activeUsers: 8,
    pendingApprovals: 5,
  })

  // ========================================
  // COMPUTED DATA: Values derived from state
  // ========================================
  const completionRate = computed(() => {
    const completed = stats.value.completedTasks
    const total = stats.value.totalProjects * 5 // Assuming 5 tasks per project on average
    return Math.round((completed / total) * 100)
  })

  // LIFECYCLE HOOK: Activate animations on mount
  // ========================================
  onMounted(() => {
    isVisible.value = true
    // Simulate loading additional data
    animateNumbers()
  })

  // FUNCTION: Incremental number animation
  // ========================================
  const animateNumbers = () => {
    const targets = [
      { ref: stats.value.totalProjects, key: 'totalProjects' },
      { ref: stats.value.completedTasks, key: 'completedTasks' },
      { ref: stats.value.activeUsers, key: 'activeUsers' },
      { ref: stats.value.pendingApprovals, key: 'pendingApprovals' },
    ]

    targets.forEach(({ key }) => {
      let start = 0
      const end = stats.value[key]
      const duration = 1000
      const increment = end / (duration / 16)

      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          stats.value[key] = end
          clearInterval(timer)
        } else {
          stats.value[key] = Math.floor(start)
        }
      }, 16)
    })
  }

  // STATIC DATA: System information
  // ========================================
  const recentActivity = [
    {
      id: 1,
      action: 'Creó nuevo proyecto',
      description: 'Template Laravel + Vue 3',
      time: '2 horas',
      icon: '📁',
      color: 'bg-blue-500',
    },
    {
      id: 2,
      action: 'Completó tarea',
      description: 'Configuración de InertiaJS',
      time: '4 horas',
      icon: '✅',
      color: 'bg-green-500',
    },
    {
      id: 3,
      action: 'Subió archivos',
      description: 'Recursos de diseño',
      time: '1 día',
      icon: '📤',
      color: 'bg-purple-500',
    },
  ]

  const quickActions = [
    {
      name: 'Nuevo Proyecto',
      icon: '🚀',
      href: '/projects/new',
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: 'Crear Tarea',
      icon: '📝',
      href: '/tasks/new',
      color: 'from-emerald-500 to-emerald-600',
    },
    {
      name: 'Subir Archivos',
      icon: '📂',
      href: '/files/upload',
      color: 'from-purple-500 to-purple-600',
    },
    {
      name: 'Ver Reportes',
      icon: '📊',
      href: '/reports',
      color: 'from-orange-500 to-orange-600',
    },
  ]
</script>

<template>
  <Head title="Dashboard" />
  <div
    class="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden"
  >
    <div class="absolute inset-0 overflow-hidden">
      <div
        class="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob"
      ></div>
      <div
        class="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"
      ></div>
      <div
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-5 animate-blob animation-delay-4000"
      ></div>
    </div>
    <header class="relative bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex items-center justify-between">
          <div>
            <h1
              class="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
            >
              Dashboard
            </h1>
            <p class="text-sm text-gray-300 mt-1 flex items-center">
              <span class="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
              Panel de control y estadísticas
            </p>
          </div>
          <div class="flex items-center space-x-4">
            <Link
              href="/"
              class="group inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-lg border border-white/20 hover:border-purple-400/50 transition-all duration-300 backdrop-blur-sm"
            >
              <svg
                class="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Volver al Inicio
            </Link>
            <div class="flex items-center space-x-3 pl-4 border-l border-white/10">
              <div class="text-right">
                <p class="text-sm font-medium text-white">{{ user.name }}</p>
                <p class="text-xs text-gray-300">{{ user.email }}</p>
              </div>
              <div
                class="w-11 h-11 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/30 ring-2 ring-white/20"
              >
                {{ user.name.charAt(0).toUpperCase() }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Stat card: Total Projects -->
        <div
          v-for="(stat, index) in [
            {
              key: 'totalProjects',
              label: 'Proyectos',
              icon: '📁',
              color: 'from-blue-500 to-blue-600',
            },
            {
              key: 'completedTasks',
              label: 'Tareas',
              icon: '✅',
              color: 'from-emerald-500 to-emerald-600',
            },
            {
              key: 'activeUsers',
              label: 'Usuarios',
              icon: '👥',
              color: 'from-purple-500 to-purple-600',
            },
            {
              key: 'pendingApprovals',
              label: 'Pendientes',
              icon: '⏳',
              color: 'from-orange-500 to-orange-600',
            },
          ]"
          :key="stat.key"
          class="stat-card bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-2xl hover:bg-white/15 hover:border-white/30 transition-all duration-300 group"
          :style="{
            animationDelay: `${index * 100}ms`,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s ease-out',
          }"
        >
          <div class="flex items-center justify-between mb-4">
            <div
              class="p-3 rounded-lg bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-colors"
            >
              <span class="text-2xl group-hover:scale-110 transition-transform inline-block">{{
                stat.icon
              }}</span>
            </div>
            <span class="text-sm font-medium text-gray-300">{{ stat.label }}</span>
          </div>
          <div class="flex items-baseline space-x-2">
            <h3 class="text-3xl font-bold text-white group-hover:text-purple-300 transition-colors">
              {{ stats[stat.key] }}
            </h3>
          </div>
          <div class="mt-4 flex items-center text-sm">
            <div class="h-2 w-full bg-white/10 rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-to-r shadow-lg"
                :class="stat.color"
                :style="{ width: isVisible ? '100%' : '0%', transition: 'width 1s ease-out' }"
              ></div>
            </div>
          </div>
        </div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div class="lg:col-span-2 space-y-6">
          <!-- Quick actions card -->
          <transition name="fade-slide" appear>
            <div
              class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 group"
            >
              <h2 class="text-xl font-bold text-white mb-6 flex items-center">
                <svg
                  class="w-6 h-6 mr-3 text-yellow-400 group-hover:rotate-12 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.477.859h4z"
                  />
                </svg>
                Acciones Rápidas
              </h2>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Link
                  v-for="action in quickActions"
                  :key="action.name"
                  :href="action.href"
                  class="group relative overflow-hidden rounded-lg p-5 bg-white/5 hover:bg-white/15 transition-all duration-300 border border-white/20 hover:border-white/40 backdrop-blur-sm"
                >
                  <div class="text-center">
                    <div
                      class="text-3xl mb-3 transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12"
                    >
                      {{ action.icon }}
                    </div>
                    <p
                      class="text-sm font-medium text-gray-200 group-hover:text-white transition-colors"
                    >
                      {{ action.name }}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </transition>

          <!-- Project progress card -->
          <transition name="fade-slide" appear>
            <div
              class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300"
            >
              <div class="flex items-center justify-between mb-6">
                <h2 class="text-xl font-bold text-white flex items-center">
                  <svg
                    class="w-6 h-6 mr-3 text-emerald-400"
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
                  Progreso General
                </h2>
                <span
                  class="text-sm font-medium text-emerald-400 bg-emerald-400/20 px-3 py-1 rounded-full border border-emerald-400/30"
                >
                  {{ completionRate }}% Completado
                </span>
              </div>

              <!-- Main progress bar -->
              <div class="mb-6">
                <div class="flex justify-between text-sm text-gray-300 mb-2">
                  <span class="font-medium">Tareas Completadas</span>
                  <span class="text-purple-300 font-mono"
                    >{{ stats.completedTasks }} / {{ stats.totalProjects * 5 }}</span
                  >
                </div>
                <div class="h-3 w-full bg-white/10 rounded-full overflow-hidden shadow-inner">
                  <div
                    class="h-full bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600 rounded-full transition-all duration-1000 ease-out shadow-lg"
                    :style="{ width: isVisible ? `${completionRate}%` : '0%' }"
                  ></div>
                </div>
              </div>

              <!-- Additional stats -->
              <div class="grid grid-cols-3 gap-4">
                <div
                  class="text-center p-4 bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-sm rounded-lg border border-white/10 hover:from-blue-500/30 hover:to-blue-600/30 transition-all"
                >
                  <p class="text-2xl font-bold text-blue-300">85%</p>
                  <p class="text-xs text-gray-300 mt-1 font-medium">Calidad</p>
                </div>
                <div
                  class="text-center p-4 bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 backdrop-blur-sm rounded-lg border border-white/10 hover:from-emerald-500/30 hover:to-emerald-600/30 transition-all"
                >
                  <p class="text-2xl font-bold text-emerald-300">92%</p>
                  <p class="text-xs text-gray-300 mt-1 font-medium">Eficiencia</p>
                </div>
                <div
                  class="text-center p-4 bg-gradient-to-br from-purple-500/20 to-purple-600/20 backdrop-blur-sm rounded-lg border border-white/10 hover:from-purple-500/30 hover:to-purple-600/30 transition-all"
                >
                  <p class="text-2xl font-bold text-purple-300">78%</p>
                  <p class="text-xs text-gray-300 mt-1 font-medium">Satisfacción</p>
                </div>
              </div>
            </div>
          </transition>
        </div>
        <div class="space-y-6">
          <transition name="fade-slide" appear>
            <div
              class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300"
            >
              <h2 class="text-xl font-bold text-white mb-6 flex items-center">
                <svg
                  class="w-6 h-6 mr-3 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Actividad Reciente
              </h2>

              <!-- Activity list -->
              <div class="space-y-4">
                <div
                  v-for="activity in recentActivity"
                  :key="activity.id"
                  class="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/10 transition-all duration-300 border border-transparent hover:border-white/20"
                >
                  <div class="flex-shrink-0">
                    <div
                      class="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg ring-2 ring-white/20"
                      :class="activity.color"
                    >
                      {{ activity.icon }}
                    </div>
                  </div>
                  <div class="flex-1 min-w-0">
                    <p
                      class="text-sm font-medium text-white group-hover:text-purple-300 transition-colors"
                    >
                      {{ activity.action }}
                    </p>
                    <p class="text-xs text-gray-300 mt-1">{{ activity.description }}</p>
                    <p class="text-xs text-gray-400 mt-1 flex items-center">
                      <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fill-rule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clip-rule="evenodd"
                        />
                      </svg>
                      {{ activity.time }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- View more link -->
              <div class="mt-6 pt-4 border-t border-white/10">
                <Link
                  href="/activity"
                  class="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors inline-flex items-center group"
                >
                  Ver toda la actividad
                  <svg
                    class="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </transition>

          <!-- System information card -->
          <transition name="fade-slide" appear>
            <div
              class="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-xl shadow-2xl p-6 text-white ring-1 ring-white/20"
            >
              <!-- Shimmer effect -->
              <div
                class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -skew-x-12 animate-shimmer"
              ></div>

              <div class="relative">
                <h3 class="text-lg font-bold mb-4 flex items-center">
                  <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    <path
                      fill-rule="evenodd"
                      d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Información del Sistema
                </h3>
                <ul class="space-y-3 text-sm">
                  <li class="flex items-center group/item hover:translate-x-1 transition-transform">
                    <svg
                      class="w-4 h-4 mr-2 text-emerald-300 group-hover/item:scale-110 transition-transform"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <span class="font-medium"
                      >Laravel {{ $page.props.laravelVersion || '12.x' }}</span
                    >
                  </li>
                  <li class="flex items-center group/item hover:translate-x-1 transition-transform">
                    <svg
                      class="w-4 h-4 mr-2 text-emerald-300 group-hover/item:scale-110 transition-transform"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <span class="font-medium">Vue 3 (Composition API)</span>
                  </li>
                  <li class="flex items-center group/item hover:translate-x-1 transition-transform">
                    <svg
                      class="w-4 h-4 mr-2 text-emerald-300 group-hover/item:scale-110 transition-transform"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <span class="font-medium">InertiaJS (SPA Routing)</span>
                  </li>
                  <li class="flex items-center group/item hover:translate-x-1 transition-transform">
                    <svg
                      class="w-4 h-4 mr-2 text-emerald-300 group-hover/item:scale-110 transition-transform"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <span class="font-medium">Vite Build System</span>
                  </li>
                  <li class="flex items-center group/item hover:translate-x-1 transition-transform">
                    <svg
                      class="w-4 h-4 mr-2 text-emerald-300 group-hover/item:scale-110 transition-transform"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <span class="font-medium">TailwindCSS Styling</span>
                  </li>
                </ul>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
  /* ========================================
   CUSTOM ANIMATIONS FOR DASHBOARD:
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

  /* Delay to desynchronize animations */
  .animation-delay-2000 {
    animation-delay: 2s;
  }

  .animation-delay-4000 {
    animation-delay: 4s;
  }

  /* Blob animation */
  .animate-blob {
    animation: blob 7s infinite;
  }

  /* Combined fade + slide in */
  @keyframes fadeSlide {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Apply entry transition */
  .fade-slide-enter-active {
    transition: all 0.5s ease-out;
  }

  .fade-slide-enter-from {
    opacity: 0;
    transform: translateY(30px);
  }

  /* Hover effect for statistics cards */
  .stat-card:hover {
    transform: translateY(-5px);
  }

  /* Shimmer animation (glow) */
  @keyframes shimmer {
    0% {
      transform: translateX(-100%) skewX(-12deg);
    }
    100% {
      transform: translateX(200%) skewX(-12deg);
    }
  }

  .animate-shimmer {
    animation: shimmer 2s infinite;
  }

  /* Animation for progress bars */
  @keyframes expandWidth {
    from {
      width: 0;
    }
    to {
      width: 100%;
    }
  }

  /* Pulse effect for important elements */
  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.7;
    }
  }
</style>
