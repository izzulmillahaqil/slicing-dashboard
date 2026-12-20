<script setup>
import { User, Briefcase, BarChart3, Wrench } from 'lucide-vue-next'

defineProps({
  stats: {
    type: Array,
    required: true,
  },
  loans: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['repay'])
const iconMap = {
  User,
  Briefcase,
  BarChart3,
  Wrench,
}
</script>

<template>
  <div class="space-y-6">
    <!-- Baris 1: 4 KPI Cards -->
    <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7">
      <div
        v-for="stat in stats"
        :key="stat.id"
        class="flex items-center gap-4 rounded-[25px] bg-white px-5 py-5 xl:px-6 xl:py-6"
      >
        <div
          :class="[
            'flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full xl:h-[70px] xl:w-[70px]',
            stat.bgClass,
            stat.textClass,
          ]"
        >
          <component :is="iconMap[stat.icon]" class="h-6 w-6 xl:h-7 xl:w-7" />
        </div>

        <div class="min-w-0">
          <p class="truncate text-[13px] text-text-secondary xl:text-[15px]">
            {{ stat.label }}
          </p>
          <p class="mt-1 truncate text-[18px] font-semibold text-[#232323] xl:text-[20px]">
            {{ stat.value }}
          </p>
        </div>
      </div>
    </section>

    <!-- Baris 2: Active Loans Overview Table -->
    <section>
      <h2 class="mb-4 text-[16px] font-semibold text-brand-dark lg:text-[18px] xl:mb-5 xl:text-[22px]">
        Active Loans Overview
      </h2>

      <div class="rounded-[25px] bg-white px-5 py-4 xl:px-7 xl:py-5">
        <div class="overflow-x-auto">
          <table class="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr class="border-b border-border-light text-[13px] font-medium text-text-secondary xl:text-[15px]">
                <th class="py-3 pr-4 font-medium">SL No</th>
                <th class="py-3 pr-4 font-medium">Loan Money</th>
                <th class="py-3 pr-4 font-medium">Left to repay</th>
                <th class="py-3 pr-4 font-medium">Duration</th>
                <th class="py-3 pr-4 font-medium">Interest rate</th>
                <th class="py-3 pr-4 font-medium">Installment</th>
                <th class="py-3 text-right font-medium">Repay</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-[#f2f4f7] text-[13px] text-[#232323] xl:text-[15px]">
              <template v-if="loans.length > 0">
                <tr v-for="loan in loans" :key="loan.slNo">
                  <td class="py-3.5 pr-4">{{ loan.slNo }}</td>
                  <td class="py-3.5 pr-4">{{ loan.loanMoney }}</td>
                  <td class="py-3.5 pr-4">{{ loan.leftToRepay }}</td>
                  <td class="py-3.5 pr-4">{{ loan.duration }}</td>
                  <td class="py-3.5 pr-4">{{ loan.interestRate }}</td>
                  <td class="py-3.5 pr-4">{{ loan.installment }}</td>
                  <td class="py-3.5 text-right">
                    <button
                      type="button"
                      @click="emit('repay', `Pembayaran pinjaman ${loan.slNo} (${loan.installment}) berhasil!`)"
                      :class="[
                        'rounded-full border px-6 py-1.5 text-[13px] font-medium transition-colors xl:text-[14px]',
                        loan.isHighlighted
                          ? 'border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white'
                          : 'border-[#232323] text-[#232323] hover:border-brand-primary hover:text-brand-primary',
                      ]"
                    >
                      Repay
                    </button>
                  </td>
                </tr>

                <!-- Baris Total -->
                <tr class="font-semibold text-[#fe5c73]">
                  <td class="pt-4 pr-4">Total</td>
                  <td class="pt-4 pr-4">$125,0000</td>
                  <td class="pt-4 pr-4">$750,000</td>
                  <td class="pt-4 pr-4"></td>
                  <td class="pt-4 pr-4"></td>
                  <td class="pt-4 pr-4">$50,000 / month</td>
                  <td class="pt-4"></td>
                </tr>
              </template>

              <!-- Empty State jika pencarian kosong -->
              <tr v-else>
                <td colspan="7" class="py-10 text-center text-sm text-text-secondary">
                  Data pinjaman tidak ditemukan.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>