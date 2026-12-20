<script setup>
import { ref } from 'vue'
import { Pencil, ChevronDown } from 'lucide-vue-next'

defineProps({
  profile: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['save'])

const activeTab = ref('edit-profile')

const tabs = [
  { id: 'edit-profile', label: 'Edit Profile' },
  { id: 'preferences', label: 'Preferences' },
  { id: 'security', label: 'Security' },
]

// State visual toggle switch
const notifDigitalCurrency = ref(true)
const notifMerchantOrder = ref(false)
const notifRecommendations = ref(true)
const twoFactorAuth = ref(true)
</script>

<template>
  <div class="rounded-[25px] bg-white p-5 lg:p-8">
    <!-- Navigasi 3 Tab -->
    <div class="flex gap-6 overflow-x-auto border-b border-border-light sm:gap-12">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        @click="activeTab = tab.id"
        :class="[
          'relative shrink-0 pb-3 text-[13px] font-medium transition-colors sm:text-[16px]',
          activeTab === tab.id
            ? 'text-brand-primary'
            : 'text-text-secondary hover:text-brand-dark',
        ]"
      >
        {{ tab.label }}
        <span
          v-if="activeTab === tab.id"
          class="absolute inset-x-0 bottom-0 h-[3px] rounded-t-[10px] bg-brand-primary"
        />
      </button>
    </div>

    <!-- TAB 1: Edit Profile -->
    <form
      v-if="activeTab === 'edit-profile'"
      @submit.prevent="emit('save', 'Profil berhasil diperbarui!')"
      class="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12"
    >
      <!-- Avatar + Tombol Edit Pensil -->
      <div class="flex justify-center lg:justify-start">
        <div class="relative h-[110px] w-[110px] shrink-0 lg:h-[130px] lg:w-[130px]">
          <div
            class="flex h-full w-full items-center justify-center rounded-full bg-brand-primary/10 text-2xl font-bold text-brand-primary"
          >
            CR
          </div>

          <button
            type="button"
            class="absolute right-0 bottom-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-white shadow-sm hover:bg-brand-blue"
            aria-label="Edit avatar"
          >
            <Pencil class="h-4 w-4" />
          </button>
        </div>
      </div>

      <!-- Form 2 Kolom -->
      <div class="flex-1">
        <div class="grid grid-cols-1 gap-x-7 gap-y-5 md:grid-cols-2">
          <div>
            <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Your Name</label>
            <input
              type="text"
              :value="profile.fullName"
              class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
            />
          </div>

          <div>
            <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">User Name</label>
            <input
              type="text"
              :value="profile.userName"
              class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
            />
          </div>

          <div>
            <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Email</label>
            <input
              type="email"
              :value="profile.email"
              class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
            />
          </div>

          <div>
            <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Password</label>
            <input
              type="password"
              :value="profile.password"
              class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
            />
          </div>

          <div>
            <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Date of Birth</label>
            <div class="relative">
              <input
                type="text"
                :value="profile.dob"
                class="h-[46px] w-full rounded-[15px] border border-border-input pr-11 pl-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
              />
              <ChevronDown
                class="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-text-secondary"
              />
            </div>
          </div>

          <div>
            <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Present Address</label>
            <input
              type="text"
              :value="profile.presentAddress"
              class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
            />
          </div>

          <div>
            <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Permanent Address</label>
            <input
              type="text"
              :value="profile.permanentAddress"
              class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
            />
          </div>

          <div>
            <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">City</label>
            <input
              type="text"
              :value="profile.city"
              class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
            />
          </div>

          <div>
            <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Postal Code</label>
            <input
              type="text"
              :value="profile.postalCode"
              class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
            />
          </div>

          <div>
            <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Country</label>
            <input
              type="text"
              :value="profile.country"
              class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
            />
          </div>
        </div>

        <div class="mt-7 flex justify-end">
          <button
            type="submit"
            class="h-[46px] w-full rounded-[15px] bg-brand-primary px-16 text-[15px] font-medium text-white transition-colors hover:bg-brand-blue sm:h-[50px] sm:w-auto sm:text-[16px]"
          >
            Save
          </button>
        </div>
      </div>
    </form>

    <!-- TAB 2: Preferences -->
    <form
      v-else-if="activeTab === 'preferences'"
      @submit.prevent="emit('save', 'Preferensi berhasil disimpan!')"
      class="mt-8 space-y-7"
    >
      <div class="grid grid-cols-1 gap-x-7 gap-y-5 md:grid-cols-2">
        <div>
          <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Currency</label>
          <input
            type="text"
            :value="profile.currency"
            class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
          />
        </div>

        <div>
          <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Time Zone</label>
          <input
            type="text"
            :value="profile.timeZone"
            class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
          />
        </div>
      </div>

      <div>
        <h3 class="mb-4 text-[15px] font-medium text-brand-dark sm:text-[17px]">Notification</h3>
        <div class="space-y-4">
          <label class="flex cursor-pointer items-center gap-4">
            <button
              type="button"
              role="switch"
              :aria-checked="notifDigitalCurrency"
              @click="notifDigitalCurrency = !notifDigitalCurrency"
              :class="[
                'relative h-[28px] w-[52px] shrink-0 rounded-full transition-colors',
                notifDigitalCurrency ? 'bg-accent-teal' : 'bg-[#dfeaf2]',
              ]"
            >
              <span
                :class="[
                  'absolute top-[3px] left-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-xs transition-transform',
                  notifDigitalCurrency ? 'translate-x-6' : 'translate-x-0',
                ]"
              />
            </button>
            <span class="text-[13px] text-[#232323] sm:text-[15px]">
              I send or receive digital currency
            </span>
          </label>

          <label class="flex cursor-pointer items-center gap-4">
            <button
              type="button"
              role="switch"
              :aria-checked="notifMerchantOrder"
              @click="notifMerchantOrder = !notifMerchantOrder"
              :class="[
                'relative h-[28px] w-[52px] shrink-0 rounded-full transition-colors',
                notifMerchantOrder ? 'bg-accent-teal' : 'bg-[#dfeaf2]',
              ]"
            >
              <span
                :class="[
                  'absolute top-[3px] left-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-xs transition-transform',
                  notifMerchantOrder ? 'translate-x-6' : 'translate-x-0',
                ]"
              />
            </button>
            <span class="text-[13px] text-[#232323] sm:text-[15px]">
              I receive merchant order
            </span>
          </label>

          <label class="flex cursor-pointer items-center gap-4">
            <button
              type="button"
              role="switch"
              :aria-checked="notifRecommendations"
              @click="notifRecommendations = !notifRecommendations"
              :class="[
                'relative h-[28px] w-[52px] shrink-0 rounded-full transition-colors',
                notifRecommendations ? 'bg-accent-teal' : 'bg-[#dfeaf2]',
              ]"
            >
              <span
                :class="[
                  'absolute top-[3px] left-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-xs transition-transform',
                  notifRecommendations ? 'translate-x-6' : 'translate-x-0',
                ]"
              />
            </button>
            <span class="text-[13px] text-[#232323] sm:text-[15px]">
              There are recommendation for my account
            </span>
          </label>
        </div>
      </div>

      <div class="flex justify-end pt-4">
        <button
          type="submit"
          class="h-[46px] w-full rounded-[15px] bg-brand-primary px-16 text-[15px] font-medium text-white transition-colors hover:bg-brand-blue sm:h-[50px] sm:w-auto sm:text-[16px]"
        >
          Save
        </button>
      </div>
    </form>

    <!-- TAB 3: Security -->
    <form
      v-else
      @submit.prevent="emit('save', 'Pengaturan keamanan berhasil diperbarui!')"
      class="mt-8 space-y-7"
    >
      <div>
        <h3 class="mb-4 text-[15px] font-medium text-brand-dark sm:text-[17px]">
          Two-factor Authentication
        </h3>
        <label class="flex cursor-pointer items-center gap-4">
          <button
            type="button"
            role="switch"
            :aria-checked="twoFactorAuth"
            @click="twoFactorAuth = !twoFactorAuth"
            :class="[
              'relative h-[28px] w-[52px] shrink-0 rounded-full transition-colors',
              twoFactorAuth ? 'bg-accent-teal' : 'bg-[#dfeaf2]',
            ]"
          >
            <span
              :class="[
                'absolute top-[3px] left-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-xs transition-transform',
                twoFactorAuth ? 'translate-x-6' : 'translate-x-0',
              ]"
            />
          </button>
          <span class="text-[13px] text-[#232323] sm:text-[15px]">
            Enable or disable two factor authentication
          </span>
        </label>
      </div>

      <div class="max-w-[510px] space-y-5">
        <h3 class="text-[15px] font-medium text-brand-dark sm:text-[17px]">Change Password</h3>

        <div>
          <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">Current Password</label>
          <input
            type="password"
            value="**********"
            class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
          />
        </div>

        <div>
          <label class="mb-2 block text-[13px] text-[#232323] sm:text-[15px]">New Password</label>
          <input
            type="password"
            value="**********"
            class="h-[46px] w-full rounded-[15px] border border-border-input px-5 text-[13px] text-text-secondary focus:border-brand-primary focus:outline-none sm:h-[50px] sm:text-[15px]"
          />
        </div>
      </div>

      <div class="flex justify-end pt-4">
        <button
          type="submit"
          class="h-[46px] w-full rounded-[15px] bg-brand-primary px-16 text-[15px] font-medium text-white transition-colors hover:bg-brand-blue sm:h-[50px] sm:w-auto sm:text-[16px]"
        >
          Save
        </button>
      </div>
    </form>
  </div>
</template>