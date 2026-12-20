<script setup>
import { ref } from 'vue'
import { ChevronRight, Send } from 'lucide-vue-next'

const props = defineProps({
  contacts: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['transfer'])

const selectedContactId = ref(props.contacts[0]?.id ?? null)
const amount = ref('525.50')

const handleSend = () => {
  const trimmedAmount = amount.value.trim()
  if (!trimmedAmount) {
    emit('transfer', 'Masukkan nominal transfer terlebih dahulu.')
    return
  }

  const target =
    props.contacts.find((contact) => contact.id === selectedContactId.value) || props.contacts[0]
  if (!target) return

  emit('transfer', `Transfer $${trimmedAmount} ke ${target.name} berhasil!`)
}
</script>

<template>
  <div class="flex flex-1 flex-col justify-between gap-6 rounded-[25px] bg-white p-5 lg:p-6">
    <!-- Deretan Avatar Kontak + Tombol Panah -->
    <div class="flex items-center justify-between gap-3">
      <div class="flex flex-1 items-start justify-between gap-2 sm:gap-4">
        <button
          v-for="person in contacts"
          :key="person.id"
          type="button"
          @click="selectedContactId = person.id"
          class="flex min-w-0 cursor-pointer flex-col items-center text-center"
        >
          <div
            :class="[
              'flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold transition-transform hover:scale-105 xl:h-[68px] xl:w-[68px]',
              person.avatarBg,
              selectedContactId === person.id ? 'ring-2 ring-brand-primary/30' : '',
            ]"
          >
            {{ person.initials }}
          </div>
          <p
            :class="[
              'mt-3 truncate text-[13px] text-[#232323] xl:text-[15px]',
              selectedContactId === person.id ? 'font-bold' : 'font-normal',
            ]"
          >
            {{ person.name }}
          </p>
          <p
            :class="[
              'mt-0.5 text-[12px] text-text-secondary xl:text-[14px]',
              selectedContactId === person.id ? 'font-semibold' : 'font-normal',
            ]"
          >
            {{ person.role }}
          </p>
        </button>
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
          v-model="amount"
          type="text"
          placeholder="0.00"
          class="w-full bg-transparent pr-28 pl-5 text-[13px] font-medium text-text-secondary focus:outline-none xl:text-[15px]"
        />
        <button
          type="button"
          @click="handleSend"
          class="absolute inset-y-0 right-0 flex cursor-pointer items-center gap-2 rounded-full bg-brand-primary px-6 text-[13px] font-medium text-white shadow-[0_4px_18px_rgba(24,20,243,0.2)] transition-colors hover:bg-brand-blue xl:px-7 xl:text-[15px]"
        >
          <span>Send</span>
          <Send class="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
</template>