<script setup lang="ts">
  import { ref } from 'vue'
  import Sidebar from '../components/Sidebar.vue'

  const isSidebarOpen = ref(true)
  const currentPage = ref('applications')

  function handleNavigate(page: string) {
    currentPage.value = page
  }
</script>

<template>
  <div class="flex h-screen w-full bg-white">
    <Sidebar
      v-model:modelValue="isSidebarOpen"
      :currentPage="currentPage"
      @navigate="handleNavigate"
    />

    <main class="flex-1 p-8 overflow-y-auto">
      <h1 class="text-2xl font-bold">
        หน้า {{ 
          currentPage === 'dashboard' ? 'แดชบอร์ด' 
          : currentPage === 'application' ? 'เอกสารสมัคร' 
          : currentPage === 'sponsor' ? 'บริษัทผู้ให้ทุน'
          : currentPage
        }}
      </h1>
      
      <section class="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <slot>
          <p class="text-gray-500">ไม่มีเนื้อหา — ใส่คอนเทนต์ใน <code>&lt;AdminLayout&gt;</code> slot</p>
        </slot>
      </section>
    </main>
  </div>
</template>
