<script setup>
import { computed, ref } from 'vue'
import Sidebar from '@/components/layout/Sidebar.vue'
import Header from '@/components/layout/Header.vue'
import CreditCard from '@/components/dashboard/CreditCard.vue'
import RecentTransactions from '@/components/dashboard/RecentTransactions.vue'
import WeeklyActivityChart from '@/components/dashboard/WeeklyActivityChart.vue'
import ExpenseStatisticsChart from '@/components/dashboard/ExpenseStatisticsChart.vue'
import QuickTransfer from '@/components/dashboard/QuickTransfer.vue'
import BalanceHistoryChart from '@/components/dashboard/BalanceHistoryChart.vue'
import LoansSection from '@/components/dashboard/LoansSection.vue'
import SettingsSection from '@/components/dashboard/SettingsSection.vue'
import DashboardSkeleton from '@/components/dashboard/DashboardSkeleton.vue'
import {
  sidebarMenus,
  myCards,
  recentTransactions,
  weeklyActivityData,
  expenseStatisticsData,
  quickTransferContacts,
  balanceHistoryData,
  loanStats,
  activeLoans,
  userProfileSettings,
} from '@/data/mockData'

const activeMenu = ref('dashboard')
const isSidebarOpen = ref(false)
const searchQuery = ref('')
const isLoading = ref(false)

// State Toast Notifikasi
const toastMessage = ref('')
let toastTimer = null

const showToast = (message) => {
  toastMessage.value = message
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 3000)
}

const activePageTitle = computed(() => {
  const current = sidebarMenus.find((item) => item.id === activeMenu.value)
  return current ? current.pageTitle : 'Overview'
})

// Filter Recent Transactions berdasarkan searchQuery
const filteredTransactions = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()
  if (!keyword) return recentTransactions
  return recentTransactions.filter(
    (tx) =>
      tx.title.toLowerCase().includes(keyword) ||
      tx.date.toLowerCase().includes(keyword) ||
      tx.amount.toLowerCase().includes(keyword),
  )
})

// Filter Active Loans berdasarkan searchQuery
const filteredLoans = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()
  if (!keyword) return activeLoans
  return activeLoans.filter(
    (loan) =>
      loan.slNo.toLowerCase().includes(keyword) ||
      loan.loanMoney.toLowerCase().includes(keyword) ||
      loan.duration.toLowerCase().includes(keyword) ||
      loan.interestRate.toLowerCase().includes(keyword),
  )
})

const handleSelectMenu = (menuId) => {
  if (activeMenu.value === menuId) {
    isSidebarOpen.value = false
    return
  }

  activeMenu.value = menuId
  isSidebarOpen.value = false
  searchQuery.value = ''

  // Simulasi skeleton loading singkat saat pindah halaman
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
  }, 350)
}
</script>

<template>
  <div class="flex min-h-screen bg-bg-main">
    <Sidebar
      :active-menu="activeMenu"
      :is-open="isSidebarOpen"
      @select-menu="handleSelectMenu"
      @close="isSidebarOpen = false"
    />

    <div class="flex min-w-0 flex-1 flex-col">
      <Header
        v-model:search-query="searchQuery"
        :title="activePageTitle"
        @toggle-sidebar="isSidebarOpen = true"
        @open-settings="handleSelectMenu('setting')"
      />

      <main class="flex-1 p-5 lg:p-6 xl:p-8">
        <!-- Skeleton Loading -->
        <DashboardSkeleton v-if="isLoading" />

        <!-- Halaman Overview / Dashboard -->
        <div v-else-if="activeMenu === 'dashboard'" class="space-y-6">
          <!-- Baris 1: My Cards + Recent Transaction -->
          <section class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-5 xl:gap-7">
            <div class="flex flex-col lg:col-span-8">
              <div class="mb-4 flex items-center justify-between xl:mb-5">
                <h2 class="text-[16px] font-semibold text-brand-dark lg:text-[18px] xl:text-[22px]">
                  My Cards
                </h2>
                <button
                  type="button"
                  @click="handleSelectMenu('credit-cards')"
                  class="text-[14px] font-semibold text-brand-dark transition-colors hover:text-brand-primary xl:text-[17px]"
                >
                  See All
                </button>
              </div>

              <div
                class="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:gap-5 xl:gap-7"
              >
                <CreditCard
                  v-for="card in myCards"
                  :key="card.id"
                  :card="card"
                  class="w-[270px] shrink-0 snap-start md:w-auto"
                />
              </div>
            </div>

            <div class="flex flex-col lg:col-span-4">
              <div class="mb-4 flex items-center justify-between xl:mb-5">
                <h2 class="text-[16px] font-semibold text-brand-dark lg:text-[18px] xl:text-[22px]">
                  Recent Transaction
                </h2>
              </div>

              <RecentTransactions :transactions="filteredTransactions" />
            </div>
          </section>

          <!-- Baris 2: Weekly Activity + Expense Statistics -->
          <section class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-5 xl:gap-7">
            <div class="flex flex-col lg:col-span-8">
              <h2 class="mb-4 text-[16px] font-semibold text-brand-dark lg:text-[18px] xl:mb-5 xl:text-[22px]">
                Weekly Activity
              </h2>
              <WeeklyActivityChart :activity="weeklyActivityData" />
            </div>

            <div class="flex flex-col lg:col-span-4">
              <h2 class="mb-4 text-[16px] font-semibold text-brand-dark lg:text-[18px] xl:mb-5 xl:text-[22px]">
                Expense Statistics
              </h2>
              <ExpenseStatisticsChart :expenses="expenseStatisticsData" />
            </div>
          </section>

          <!-- Baris 3: Quick Transfer + Balance History -->
          <section class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-5 xl:gap-7">
            <div class="flex flex-col lg:col-span-5">
              <h2 class="mb-4 text-[16px] font-semibold text-brand-dark lg:text-[18px] xl:mb-5 xl:text-[22px]">
                Quick Transfer
              </h2>
              <QuickTransfer
                :contacts="quickTransferContacts"
                @transfer="showToast"
              />
            </div>

            <div class="flex flex-col lg:col-span-7">
              <h2 class="mb-4 text-[16px] font-semibold text-brand-dark lg:text-[18px] xl:mb-5 xl:text-[22px]">
                Balance History
              </h2>
              <BalanceHistoryChart :history="balanceHistoryData" />
            </div>
          </section>
        </div>

        <!-- Halaman Loans -->
        <LoansSection
          v-else-if="activeMenu === 'loans'"
          :stats="loanStats"
          :loans="filteredLoans"
          @repay="showToast"
        />

        <!-- Halaman Setting -->
        <SettingsSection
          v-else-if="activeMenu === 'setting'"
          :profile="userProfileSettings"
          @save="showToast"
        />

        <!-- Placeholder untuk menu lainnya -->
        <div
          v-else
          class="flex min-h-[260px] flex-col items-center justify-center rounded-[25px] bg-white p-8 text-center"
        >
          <p class="text-base font-semibold text-brand-dark">{{ activePageTitle }}</p>
          <p class="mt-1 text-sm text-text-secondary">
            Halaman ini sedang dalam tahap pengembangan.
          </p>
        </div>
      </main>
    </div>

    <!-- Toast Notifikasi Global -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-y-3 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-3 opacity-0"
    >
      <div
        v-if="toastMessage"
        class="fixed right-5 bottom-5 z-50 rounded-2xl bg-brand-dark px-5 py-3 text-sm font-medium text-white shadow-lg"
      >
        {{ toastMessage }}
      </div>
    </Transition>
  </div>
</template>