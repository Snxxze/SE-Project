<script setup lang="ts">
  import { computed } from 'vue'
  import SidebarItem from './SidebarItem.vue'

  const props = defineProps({
    modelValue: { type: Boolean, default: true }, // ใช้ v-model:isOpen
    currentPage: { type: String, default: 'dashboard' }
  })

  const emits = defineEmits<{
    (e: 'update:modelValue', value: boolean): void
    (e: 'navigate', page: string): void
  }>()

  const isOpen = computed({
    get: () => props.modelValue,
    set: (v: boolean) => emits('update:modelValue', v)
  })

  const toggle = () => (isOpen.value = !isOpen.value)

  const asideStyle = computed(() => ({
    transitionProperty: 'width, border-radius',
    transitionDuration: `${isOpen.value ? 400 : 900}ms`,
    transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)'
  }))

  const menuItems = [
    { id: 'dashboard', label: 'แดชบอร์ด', icon: 'home' },
    { id: 'applications', label: 'เอกสารสมัคร', icon: 'file' },
    { id: 'sponsor', label: 'บริษัทผู้ให้ทุน', icon: 'star' },
  ]

  function handleNavigate(page: string) {
    emits('navigate', page)
  }
</script>

<template>
  <aside
    class="relative h-screen shrink-0 bg-[#8B0015] text-white shadow-lg overflow-visible"
    :class="[isOpen ? 'w-72 rounded-tr-[80px]' : 'w-20 rounded-tr-none']"
    :style="asideStyle"
  >
    <!-- Header -->
    <div class="pt-6 pb-4" :class="[isOpen ? 'px-6' : 'px-4']">
      <div class="flex items-center gap-3" :class="[isOpen ? 'flex-row' : 'flex-col items-center']">
        <svg class="w-10 h-10 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10.325 4.317a1 1 0 0 1 .894-.553h1.562a1 1 0 0 1 .894.553l.48.96a1 1 0 0 0 .708.536l1.053.21a1 1 0 0 1 .72.6l.593 1.48a1 1 0 0 1-.235 1.07l-.757.757a1 1 0 0 0 0 1.414l.757.757a1 1 0 0 1 .235 1.07l-.593 1.48a1 1 0 0 1-.72.6l-1.053.21a1 1 0 0 0-.708.536l-.48.96a1 1 0 0 1-.894.553h-1.562a1 1 0 0 1-.894-.553l-.48-.96a1 1 0 0 0-.708-.536l-1.053-.21a1 1 0 0 1-.72-.6l-.593-1.48a1 1 0 0 1 .235-1.07l.757-.757a1 1 0 0 0 0-1.414l-.757-.757a1 1 0 0 1-.235-1.07l.593-1.48a1 1 0 0 1 .72-.6l1.053-.21a1 1 0 0 0 .708.536l.48-.96z"/>
          <circle cx="12" cy="12" r="3.25" fill="#fff"/>
        </svg>
        <div class="leading-tight text-center" v-show="isOpen">
          <div class="text-sm font-semibold">ทุนการศึกษา</div>
          <div class="text-xs opacity-90">สำนักวิชาวิศวกรรมศาสตร์</div>
        </div>
      </div>
    </div>

    <!-- Menu -->
    <div class="pr-0" :class="[isOpen ? 'pl-4' : 'pl-2']">
      <ul class="space-y-2">
        <li v-for="item in menuItems" :key="item.id">
          <SidebarItem
            :id="item.id"
            :label="item.label"
            :isOpen="isOpen"
            :active="props.currentPage === item.id"
            @click="handleNavigate"
          >
            <template #icon>
              <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path v-if="item.icon === 'home'" d="M3 3h8v8H3V3zm10 0h8v6h-8V3zM3 13h6v8H3v-8zm8 4h10v4H11v-4z"/>
                <path v-if="item.icon === 'file'" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path v-if="item.icon === 'file'" d="M14 2v6h6" fill="#ffffff55"/>
              </svg>
            </template>
          </SidebarItem>
        </li>
      </ul>
    </div>

    <!-- ปุ่มพับ -->
    <div class="absolute top-1/2 right-0 -translate-y-1/2 z-0">
      <!-- วงกลมสีแดง notch -->
      <div
        v-show="isOpen"
        class="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#8B0015]"
      ></div>

      <!-- ปุ่มจริง -->
      <button
        type="button"
        aria-label="Toggle sidebar"
        @click="toggle"
        class="absolute -right-5 top-1/2 -translate-y-1/2
              w-8 h-8 rounded-full flex items-center justify-center
              bg-white border-2 border-[#8B0015] cursor-pointer"
      >
        <svg
          class="w-4 h-4 transition-transform duration-300"
          :class="[isOpen ? '' : 'rotate-180']"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M15 19l-7-7 7-7" />
        </svg>
      </button>
    </div>
  </aside>
</template>
