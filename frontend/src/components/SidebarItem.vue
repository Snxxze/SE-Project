<script setup lang="ts">
  import { defineProps, defineEmits } from 'vue'

  const props = defineProps<{
    id: string
    label: string
    active?: boolean
    isOpen?: boolean
  }>()

  const emits = defineEmits<{ (e: 'click', id: string): void }>()

  const handleClick = () => emits('click', props.id)
</script>

<template>
  <button
    type="button"
    @click="handleClick"
    class="btn btn-ghost gap-3 w-full normal-case transition-all duration-300"
    :class="[
      isOpen ? 'justify-start px-4' : 'justify-center px-2',
      active
        ? 'bg-white text-[#8B0015] rounded-l-xl -mr-4 rounded-tr-3xl rounded-br-3xl shadow-md relative z-10'
        : 'text-white opacity-90 hover:opacity-100'
    ]"
  >
    <slot name="icon" />
    <span v-show="isOpen">{{ label }}</span>
  </button>
</template>
