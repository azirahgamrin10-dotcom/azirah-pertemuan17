<template>
  <div class="min-h-screen bg-parchment">
    <header class="border-b border-rule">
      <div class="max-w-4xl mx-auto px-5 sm:px-8 py-6 flex items-center justify-between">
        <router-link to="/" class="flex items-baseline gap-2.5 group">
          <span class="font-display text-[22px] sm:text-2xl font-semibold text-ink leading-none">
            👥 User Manager
          </span>
        </router-link>

        <nav class="flex items-center gap-1.5">
          <router-link
            to="/"
            class="px-3.5 py-2 text-sm font-medium rounded-sm transition-colors"
            :class="isHome ? 'bg-ink text-parchment' : 'text-ink hover:bg-ink/5'"
          >
            Home
          </router-link>

          <router-link
            to="/add"
            class="px-3.5 py-2 text-sm font-medium rounded-sm transition-colors"
            :class="route.path === '/add' ? 'bg-ink text-parchment' : 'text-ink hover:bg-ink/5'"
          >
            Tambah User
          </router-link>
        </nav>
      </div>
    </header>

    <main class="max-w-4xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
      <slot />
    </main>

    <footer class="max-w-4xl mx-auto px-5 sm:px-8 py-8 mt-4">
      <p class="font-mono text-[11px] text-muted/70 tracking-wide">
        Vue 3 · Tailwind · MockAPI
      </p>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isHome = computed(() => route.path === '/')
</script>