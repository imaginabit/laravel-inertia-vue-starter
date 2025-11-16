<script setup>
import { Head, Link } from '@inertiajs/vue3'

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
</script>

<template>
  <Head title="Welcome" />

  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-8">
    <div class="max-w-2xl w-full bg-white rounded-lg shadow p-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-6 text-center">
        🎉 ¡Vue 3 + InertiaJS Funcionando!
      </h1>
      
      <p class="text-lg text-gray-700 mb-8 text-center">
        Tu aplicación Laravel está perfectamente integrada con Vue 3 e InertiaJS.
      </p>

      <div class="space-y-4 mb-8">
        <div class="flex items-center space-x-3">
          <div class="w-3 h-3 bg-emerald-500 rounded-full"></div>
          <p class="text-gray-700">
            <span class="font-medium">Laravel:</span> {{ laravelVersion }}
          </p>
        </div>

        <div class="flex items-center space-x-3">
          <div class="w-3 h-3 bg-emerald-500 rounded-full"></div>
          <p class="text-gray-700">
            <span class="font-medium">PHP:</span> {{ phpVersion }}
          </p>
        </div>

        <div class="flex items-center space-x-3">
          <div class="w-3 h-3 bg-emerald-500 rounded-full"></div>
          <p class="text-gray-700">
            <span class="font-medium">Vue 3:</span> Instalado ✓
          </p>
        </div>

        <div class="flex items-center space-x-3">
          <div class="w-3 h-3 bg-emerald-500 rounded-full"></div>
          <p class="text-gray-700">
            <span class="font-medium">InertiaJS:</span> Conectado ✓
          </p>
        </div>
      </div>

      <div class="text-center">
        <Link
          href="/dashboard"
          class="inline-flex items-center px-6 py-3 bg-emerald-600 text-white font-semibold rounded-md hover:bg-emerald-700 transition"
        >
          Ir al Dashboard →
        </Link>
      </div>
    </div>
  </div>
</template>
