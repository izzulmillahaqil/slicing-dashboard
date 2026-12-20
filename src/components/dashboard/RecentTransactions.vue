<script setup>
import { CreditCard, Wallet, CircleDollarSign } from 'lucide-vue-next'

defineProps({
  transactions: {
    type: Array,
    required: true,
  },
})

const iconConfig = {
  card: {
    component: CreditCard,
    bgClass: 'bg-[#fff5d9]',
    textClass: 'text-[#ffbb38]',
  },
  paypal: {
    component: Wallet,
    bgClass: 'bg-[#e7edff]',
    textClass: 'text-[#396aff]',
  },
  dollar: {
    component: CircleDollarSign,
    bgClass: 'bg-[#dcfaf8]',
    textClass: 'text-[#16dbcc]',
  },
}
</script>

<template>
  <div
    class="flex flex-1 flex-col justify-between gap-3.5 rounded-[25px] bg-white p-5 lg:p-4 xl:gap-4 xl:p-6"
  >
    <!-- Jika ada transaksi -->
    <template v-if="transactions.length > 0">
      <div
        v-for="item in transactions"
        :key="item.id"
        class="flex items-center justify-between gap-3 lg:gap-2.5 xl:gap-4"
      >
        <div class="flex min-w-0 items-center gap-3.5 lg:gap-2.5 xl:gap-4">
          <div
            :class="[
              'flex h-12 w-12 shrink-0 items-center justify-center rounded-full lg:h-10 lg:w-10 xl:h-[52px] xl:w-[52px]',
              iconConfig[item.iconType]?.bgClass || 'bg-bg-main',
              iconConfig[item.iconType]?.textClass || 'text-brand-primary',
            ]"
          >
            <component
              :is="iconConfig[item.iconType]?.component || CreditCard"
              class="h-5 w-5 lg:h-4.5 lg:w-4.5 xl:h-6 xl:w-6"
            />
          </div>

          <div class="min-w-0">
            <p class="truncate text-[14px] font-medium text-[#232323] lg:text-[13px] xl:text-[15px]">
              {{ item.title }}
            </p>
            <p class="mt-0.5 truncate text-[12px] text-text-secondary lg:text-[11px] xl:text-[14px]">
              {{ item.date }}
            </p>
          </div>
        </div>

        <span
          :class="[
            'shrink-0 text-[13px] font-semibold lg:text-[12px] xl:text-[15px]',
            item.isPositive ? 'text-[#41d4a8]' : 'text-[#ff4b4a]',
          ]"
        >
          {{ item.amount }}
        </span>
      </div>
    </template>

    <!-- Jika hasil pencarian kosong -->
    <div
      v-else
      class="flex flex-1 flex-col items-center justify-center py-8 text-center"
    >
      <p class="text-sm font-medium text-brand-dark">Transaksi tidak ditemukan</p>
      <p class="mt-1 text-xs text-text-secondary">Coba gunakan kata kunci lain.</p>
    </div>
  </div>
</template>