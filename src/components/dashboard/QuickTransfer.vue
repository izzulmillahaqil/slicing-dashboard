<script setup>
const emit = defineEmits(['transfer'])

const handleSend = () => {
  const target = props.contacts.find((c) => c.id === selectedContactId.value) || props.contacts[0]
  if (!amount.value) {
    emit('transfer', 'Masukkan nominal transfer terlebih dahulu.')
    return
  }
  emit('transfer', `Transfer $${amount.value} ke ${target.name} berhasil!`)
}

import { ChevronRight, Send } from 'lucide-vue-next'

defineProps({
  contacts: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <div class="flex flex-1 flex-col justify-between gap-6 rounded-[25px] bg-white p-5 lg:p-6">
    <!-- Deretan Avatar Kontak + Tombol Panah -->
    <div class="flex items-center justify-between gap-3">
      <div class="flex flex-1 items-start justify-between gap-2 sm:gap-4">
        <div
          v-for="(person, index) in contacts"
          :key="person.id"
          class="flex min-w-0 flex-col items-center text-center"
        >
          <!-- Ganti dengan <img src="@/assets/..." /> hasil export Figma -->
          <div
            :class="[
              'flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold xl:h-[68px] xl:w-[68px]',
              person.avatarBg,
            ]"
          >
            {{ person.initials }}
          </div>
          <p
            :class="[
              'mt-3 truncate text-[13px] text-[#232323] xl:text-[15px]',
              index === 0 ? 'font-bold' : 'font-normal',
            ]"
          >
            {{ person.name }}
          </p>
          <p
            :class="[
              'mt-0.5 text-[12px] text-text-secondary xl:text-[14px]',
              index === 0 ? 'font-semibold' : 'font-normal',
            ]"
          >
            {{ person.role }}
          </p>
        </div>
      </div>

      <button
        type="button"
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-text-secondary shadow-[0_4px_18px_rgba(231,228,232,0.85)]"
        aria-label="Next contact"
      >
        <ChevronRight class="h-5 w-5" />
      </button>
    </div>

    <!-- Bar Write Amount + Send -->
    <div class="flex items-center justify-between gap-3 sm:gap-4">
      <label
        for="quick-transfer-amount"
        class="shrink-0 text-[13px] text-text-secondary xl:text-[15px]"
      >
        Write Amount
      </label>

      <div class="relative flex h-[44px] w-full max-w-[265px] items-center rounded-full bg-[#edf1f7] xl:h-[50px]">
        <input
          id="quick-transfer-amount"
          type="text"
          value="525.50"
          class="w-full bg-transparent pr-28 pl-5 text-[13px] font-medium text-text-secondary focus:outline-none xl:text-[15px]"
          readonly
        />
        <button
          type="button"
          class="absolute inset-y-0 right-0 flex items-center gap-2 rounded-full bg-brand-primary px-6 text-[13px] font-medium text-white shadow-[0_4px_18px_rgba(24,20,243,0.2)] xl:px-7 xl:text-[15px]"
        >
          <span>Send</span>
          <Send class="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
</template>