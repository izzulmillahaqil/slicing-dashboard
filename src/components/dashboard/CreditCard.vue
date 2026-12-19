<script setup>
import { computed } from 'vue'

const props = defineProps({
  card: {
    type: Object,
    required: true,
  },
})

const isPrimary = computed(() => props.card.variant === 'primary')
</script>

<template>
  <article
    :class="[
      'flex flex-col justify-between overflow-hidden rounded-[25px] transition-transform duration-200 hover:-translate-y-0.5',
      isPrimary
        ? 'bg-linear-to-br from-[#4c49ed] via-[#2f35f4] to-[#0a06f4] text-white'
        : 'border border-border-input bg-white text-brand-dark',
    ]"
  >
    <!-- Bagian Atas & Tengah Kartu -->
    <div class="px-5 pt-5 pb-4 lg:px-4 lg:pt-4 lg:pb-3 xl:px-6 xl:pt-6 xl:pb-5">
      <div class="flex items-start justify-between">
        <div>
          <p
            :class="[
              'text-[11px] font-normal xl:text-[12px]',
              isPrimary ? 'text-white/80' : 'text-text-secondary',
            ]"
          >
            Balance
          </p>
          <p class="mt-0.5 text-[18px] font-semibold tracking-tight xl:text-[20px]">
            {{ card.balance }}
          </p>
        </div>

        <!-- Ikon Chip Kartu (ganti dengan SVG export Figma jika perlu) -->
        <svg
          class="h-7 w-7 shrink-0 xl:h-9 xl:w-9"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="6"
            width="30"
            height="24"
            rx="5"
            :fill="isPrimary ? 'rgba(255,255,255,0.22)' : '#eef2f6'"
            :stroke="isPrimary ? 'rgba(255,255,255,0.85)' : '#475569'"
            stroke-width="1.6"
          />
          <path
            d="M3 14.5H13M3 21.5H13M23 14.5H33M23 21.5H33M13 6V30M23 6V30"
            :stroke="isPrimary ? 'rgba(255,255,255,0.85)' : '#475569'"
            stroke-width="1.4"
          />
          <rect
            x="13"
            y="14.5"
            width="10"
            height="7"
            :fill="isPrimary ? 'rgba(255,255,255,0.12)' : '#dde3ec'"
          />
        </svg>
      </div>

      <!-- Info Card Holder & Valid Thru -->
      <div class="mt-6 flex items-center gap-8 lg:mt-4 lg:gap-5 xl:mt-7 xl:gap-12">
        <div class="min-w-0">
          <p
            :class="[
              'text-[10px] tracking-wide uppercase xl:text-[12px]',
              isPrimary ? 'text-white/70' : 'text-text-secondary',
            ]"
          >
            Card Holder
          </p>
          <p class="mt-0.5 truncate text-[13px] font-semibold xl:text-[15px]">
            {{ card.holder }}
          </p>
        </div>

        <div class="shrink-0">
          <p
            :class="[
              'text-[10px] tracking-wide uppercase xl:text-[12px]',
              isPrimary ? 'text-white/70' : 'text-text-secondary',
            ]"
          >
            Valid Thru
          </p>
          <p class="mt-0.5 text-[13px] font-semibold xl:text-[15px]">
            {{ card.validThru }}
          </p>
        </div>
      </div>
    </div>

    <!-- Bar Bawah Nomor Kartu + Logo 2 Lingkaran -->
    <div
      :class="[
        'flex items-center justify-between gap-2 px-5 py-3.5 lg:px-4 lg:py-3 xl:px-6 xl:py-4.5',
        isPrimary
          ? 'bg-linear-to-r from-white/15 to-white/5'
          : 'border-t border-border-input',
      ]"
    >
      <p class="whitespace-nowrap text-[14px] font-semibold tracking-wider lg:text-[13px] xl:text-[20px]">
        {{ card.number }}
      </p>

      <div class="flex shrink-0 items-center -space-x-2.5 xl:-space-x-3.5" aria-hidden="true">
        <span
          :class="[
            'h-6 w-6 rounded-full xl:h-7.5 xl:w-7.5',
            isPrimary ? 'bg-white/50' : 'bg-[#9199af]/50',
          ]"
        />
        <span
          :class="[
            'h-6 w-6 rounded-full xl:h-7.5 xl:w-7.5',
            isPrimary ? 'bg-white/50' : 'bg-[#9199af]/50',
          ]"
        />
      </div>
    </div>
  </article>
</template>