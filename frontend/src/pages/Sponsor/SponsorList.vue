<script setup lang="ts">
  import { ref, computed, onMounted, watch } from 'vue'
  import { useRouter } from 'vue-router';
  import { SponsorService } from '../../services/sponsor.service';
  import AdminLayout from '../../layouts/AdminLayout.vue';

  const router = useRouter()

  // data
  type Sponsor = {
    id: number
    company_name: string
    website?: string | null
    industry_name?: string | null
    industry_id?: number | null
    status: string
    contacts_count?: number
  }

  const sponsors = ref<Sponsor[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // search 
  const q = ref('')
  const page = ref(1)
  const perPage = ref(10)

  const filtered = computed(() => {
    const term = q.value.trim().toLowerCase()
    if (!term) return sponsors.value
    return sponsors.value.filter(s => 
      (s.company_name || '').toLowerCase().includes(term) ||
      (s.website || '').toLowerCase().includes(term)
    )
  })

  const total = computed(() => filtered.value.length)
  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / perPage.value)))
  const paged = computed(() => {
    const start = (page.value - 1) * perPage.value
    return filtered.value.slice(start, start + perPage.value)
  })

  watch(q, () => {
    page.value = 1
  })

  async function fetchSponsors() {
    loading.value = true
    error.value = null
    try {
      const res = await SponsorService.getAll()
      sponsors.value = res.data
    } catch (err: any) {
      console.error(err)
      err.value = err?.response?.data?.message || err?.message || "Failed to loading"
    } finally {
      loading.value = false
    }
  }

  async function removeOne(id: number) {
    if (!confirm('ลบบริษัทนี้จริงหรือไม่? การกระทำนี้ไม่สามารถย้อนกลับได้')) return

    try {
      loading.value = true
      await SponsorService.delete(id)
      await fetchSponsors()
      alert('ลบสำเร็จ')

    } catch (err: any) {
      console.error(err)
      alert('ลบไม่สำเร็จ')

    } finally {
      loading.value = false
    }
  }

  function prevPage() {
    if (page.value > 1) page.value--
  }
  function nextPage() {
    if (page.value < totalPages.value) page.value++
  }

  onMounted(() => {
    fetchSponsors()
  })
</script>

<template>
  <AdminLayout>

    <div class="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow">

      <div class="flex items-center justify-between mb-4">
        <h1 class="text-2xl font-bold">บริษัทที่ให้ทุน</h1>
  
        <div class="flex items-center gap-3">
          <input
            v-model="q"
            type="search"
            placeholder="ค้นหาชื่อ / เว็บไซต์..."
            class="input input-bordered"
          />

          <!-- ปุ่มที่ใช้ไปหน้าเพิ่ม Sponsors -->
          <router-link to="/sponsors/create" class="btn btn-primary">
            + เพิ่มบริษัท
          </router-link>
        </div>

      </div>
  
      <div v-if="loading" class="p-6 text-center">
        <span class="loading loading-spinner text-primary">กำลังโหลด...</span>
      </div>
      <div v-if="error" class="p-4 alert alert-error mb-4">{{ error }}</div>
  
      <div v-if="!loading && !error">

        <table class="table w-full">
          <thead>
            <tr>
              <th class="w-12">#</th>
              <th>ชื่อบริษัท</th>
              <th>เว็บไซต์</th>
              <th>อุตสาหกรรม</th>
              <th>สถานะ</th>
              <th class="text-center">Contacts</th>
              <th class="text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="s in paged" :key="s.id">
              <td>{{ s.id }}</td>
              <td class="font-medium">{{ s.company_name }}</td>
              <td>
                <a v-if="s.website" :href="s.website" target="_blank" rel="noopener" class="link link-primary">
                  {{ s.website }}
                </a>
                <span v-else class="text-sm text-gray-500">-</span>
              </td>
              <td>{{ s.industry_name ?? '-' }}</td>
              <td>
                <span :class="s.status === 'active' ? 'badge badge-success' : 'badge badge-ghost'">
                  {{ s.status }}
                </span>
              </td>
              <td class="text-center">{{ s.contacts_count ?? 0 }}</td>
              <td class="text-right">
                <router-link :to="`/sponsors/${s.id}/edit`" class="btn btn-sm btn-outline mr-2">Edit</router-link>
                <button class="btn btn-sm btn-error" @click="removeOne(s.id)">Delete</button>
              </td>
            </tr>
  
            <tr v-if="paged.length === 0">
              <td colspan="7" class="text-center text-sm text-gray-500">ไม่พบข้อมูล</td>
            </tr>
          </tbody>

        </table>
  
        <div class="flex items-center justify-between mt-4">
          
          <div class="text-sm">
            แสดง
            <strong>{{ (page-1)*perPage + (paged.length ? 1 : 0) }}</strong>
            -
            <strong>{{ Math.min(page*perPage, total) }}</strong>
            จาก <strong>{{ total }}</strong> รายการ
          </div>
  
          <div class="btn-group">
            <button class="btn btn-sm" :disabled="page <= 1" @click="prevPage">Prev</button>
            <button class="btn btn-sm" :disabled="page >= totalPages" @click="nextPage">Next</button>
          
          </div>

        </div>

      </div>
    
    </div>

  </AdminLayout>
</template>