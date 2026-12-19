<script setup>
import {
  Home,
  Receipt,
  User,
  TrendingUp,
  CreditCard,
  HandCoins,
  Wrench,
  Lightbulb,
  Settings,
  X,
} from 'lucide-vue-next'
import { sidebarMenus } from '@/data/mockData'

defineProps({
  activeMenu: {
    type: String,
    default: 'dashboard',
  },
  isOpen: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['select-menu', 'close'])

const iconMap = {
  Home,
  Receipt,
  User,
  TrendingUp,
  CreditCard,
  HandCoins,
  Wrench,
  Lightbulb,
  Settings,
}
</script>

<template>
  <!-- Overlay gelap khusus Mobile/Tablet -->
  <div
    v-if="isOpen"
    @click="emit('close')"
    class="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs transition-opacity lg:hidden"
  />

  <aside
    :class="[
      'fixed inset-y-0 left-0 z-50 flex w-[230px] shrink-0 flex-col border-r border-border-light bg-white transition-transform duration-300 lg:static lg:translate-x-0 xl:w-[250px]',
      isOpen ? 'translate-x-0' : '-translate-x-full',
    ]"
  >
    <!-- Area Logo Bankku. (tanpa garis border bawah) -->
    <div class="flex h-20 items-center justify-between px-8 lg:h-[90px]">
      <div class="flex items-center gap-2.5">
        <!-- Ganti dengan <img src="@/assets/logo.svg" /> hasil export Figma -->
        <CreditCard class="h-7 w-7 text-brand-primary" :stroke-width="2.5" />
        <span class="text-[24px] font-extrabold tracking-tight text-brand-dark">
          Bankku.
        </span>
      </div>

      <button
        @click="emit('close')"
        class="rounded-lg p-1.5 text-text-inactive hover:bg-bg-main hover:text-brand-dark lg:hidden"
        aria-label="Close sidebar"
      >
        <X class="h-5 w-5" />
      </button>
    </div>

    <!-- Daftar Menu Navigasi -->
    <nav class="mt-2 flex-1 overflow-y-auto pb-6">
      <button
        v-for="item in sidebarMenus"
        :key="item.id"
        @click="emit('select-menu', item.id)"
        :class="[
          'group relative flex h-[54px] w-full items-center gap-5 px-9 text-[16px] font-medium transition-colors duration-200',
          activeMenu === item.id
            ? 'text-brand-primary'
            : 'text-text-inactive hover:text-brand-dark',
        ]"
      >
        <!-- Garis indikator biru vertikal di tepi kiri saat aktif -->
        <span
          v-if="activeMenu === item.id"
          class="absolute inset-y-1.5 left-0 w-[6px] rounded-r-[10px] bg-brand-primary"
        />

        <component
          :is="iconMap[item.icon]"
          :class="[
            'h-[22px] w-[22px] shrink-0 transition-colors',
            activeMenu === item.id
              ? 'text-brand-primary'
              : 'text-text-inactive group-hover:text-brand-dark',
          ]"
        />
        <span>{{ item.label }}</span>
      </button>
    </nav>
  </aside>
</template>