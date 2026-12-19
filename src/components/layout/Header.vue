<script setup>
import { Menu, Search, Settings, Bell } from 'lucide-vue-next'

defineProps({
  title: {
    type: String,
    default: 'Overview',
  },
  searchQuery: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['toggle-sidebar', 'update:searchQuery', 'open-settings'])
</script>

<template>
  <header
    class="sticky top-0 z-30 border-b border-border-light bg-white px-5 py-4 lg:flex lg:h-[90px] lg:items-center lg:justify-between lg:px-8 lg:py-0"
  >
    <!-- Baris Utama (Mobile: hamburger | judul tengah | avatar, Desktop: judul kiri) -->
    <div class="flex items-center justify-between lg:justify-start">
      <button
        @click="emit('toggle-sidebar')"
        class="rounded-lg p-1.5 text-brand-dark hover:bg-bg-main lg:hidden"
        aria-label="Open menu"
      >
        <Menu class="h-6 w-6" />
      </button>

      <h1 class="text-[20px] font-semibold text-brand-dark lg:text-[28px]">
        {{ title }}
      </h1>

      <!-- Avatar khusus Mobile -->
      <button
        class="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-brand-primary/10 text-xs font-bold text-brand-primary lg:hidden"
        aria-label="Profile"
      >
        <!-- Ganti dengan <img src="@/assets/avatar.png" class="h-full w-full object-cover" /> -->
        CR
      </button>
    </div>

    <!-- Sisi Kanan Desktop & Baris Search Mobile -->
    <div class="mt-4 flex items-center gap-6 lg:mt-0">
      <!-- Search Bar berbentuk pill -->
      <div class="relative w-full lg:w-[255px]">
        <Search
          class="pointer-events-none absolute top-1/2 left-5 h-[18px] w-[18px] -translate-y-1/2 text-text-secondary"
        />
        <input
          :value="searchQuery"
          @input="emit('update:searchQuery', $event.target.value)"
          type="text"
          placeholder="Search for something"
          class="h-[40px] w-full rounded-full bg-bg-main pr-5 pl-12 text-[14px] text-brand-dark placeholder:text-text-muted transition-all focus:ring-2 focus:ring-brand-primary/20 focus:outline-none lg:h-[50px] lg:text-[15px]"
        />
      </div>

      <!-- Tombol Settings (Desktop & Tablet) -->
      <button
        @click="emit('open-settings')"
        class="hidden h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-bg-main text-text-secondary transition-colors hover:bg-border-light lg:flex"
        aria-label="Setting"
      >
        <Settings class="h-[22px] w-[22px]" />
      </button>

      <!-- Tombol Notifikasi (Desktop & Tablet) -->
      <button
        class="hidden h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-bg-main text-accent-pink transition-colors hover:bg-border-light lg:flex"
        aria-label="Notifications"
      >
        <Bell class="h-[22px] w-[22px]" />
      </button>

      <!-- Avatar User (Desktop & Tablet) -->
      <button
        class="hidden h-[56px] w-[56px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-primary/10 text-sm font-bold text-brand-primary ring-2 ring-transparent transition-all hover:ring-brand-primary/30 lg:flex"
        aria-label="Profile"
      >
        <!-- Ganti dengan <img src="@/assets/avatar.png" class="h-full w-full object-cover" /> -->
        CR
      </button>
    </div>
  </header>
</template>