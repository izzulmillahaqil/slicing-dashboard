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

const activePageTitle = computed(() => {
  const current = sidebarMenus.find((item) => item.id === activeMenu.value)
  return current ? current.pageTitle : 'Overview'
})

const handleSelectMenu = (menuId) => {
  activeMenu.value = menuId
  isSidebarOpen.value = false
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
        <!-- Halaman Overview / Dashboard -->
        <div v-if="activeMenu === 'dashboard'" class="space-y-6">
          <!-- Baris 1: My Cards + Recent Transaction -->
          <section class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-5 xl:gap-7">
            <div class="flex flex-col lg:col-span-8">
              <div class="mb-4 flex items-center justify-between xl:mb-5">
                <h2 class="text-[16px] font-semibold text-brand-dark lg:text-[18px] xl:text-[22px]">
                  My Cards
                </h2>
                <button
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

              <RecentTransactions :transactions="recentTransactions" />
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
              <QuickTransfer :contacts="quickTransferContacts" />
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
          :loans="activeLoans"
        />

        <!-- Halaman Setting -->
        <SettingsSection
          v-else-if="activeMenu === 'setting'"
          :profile="userProfileSettings"
        />

        <!-- Placeholder sementara untuk menu selain Dashboard -->
        <p v-else class="text-sm text-text-secondary">
          Konten halaman <span class="font-semibold text-brand-dark">{{ activePageTitle }}</span> menyusul...
        </p>
      </main>
    </div>
  </div>
</template>