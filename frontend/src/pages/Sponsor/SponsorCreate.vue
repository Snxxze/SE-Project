<script setup lang="ts">
  import AdminLayout from '../../layouts/AdminLayout.vue'
  import { reactive, ref } from 'vue';

  const industries = [
    { id: 1, name: "Technology" },
    { id: 2, name: "Finance" },
    { id: 3, name: "Real Estate" },
    { id: 4, name: "Manufacturing" },
  ];

  interface Contact {
    name: string;
    email: string;
    phone: string;
    position: string | null;
  }

  interface SponsorForm {
    company_name: string;
    website: string;
    industry_id: number | null;
    status: string;
    description: string;
    contacts: Contact[];
  }

  const form = reactive<SponsorForm>({
    company_name: "",
    website: "",
    industry_id: null,
    status: "active",
    description: "",
    contacts: []
  });

  const addContact = () => {
    form.contacts.push({
      name: "",
      email: "",
      phone: "",
      position: ""
    });
  };

  const resetForm = () => {
    form.company_name = "";
    form.website = "";
    form.industry_id = null;
    form.status = "active";
    form.description = "";
    form.contacts = [];
  };

  const removeContact = (index: number) => {
    form.contacts.splice(index, 1);
  };

  const showSuccess = ref(false)

  const handleSubmit = () => {
    console.log(JSON.parse(JSON.stringify(form)));
    showSuccess.value = true

    setTimeout(() => {
      showSuccess.value = false
    }, 3000)
  };

</script>

<template>
  <AdminLayout>

    <div class="max-w-7xl mx-auto p-6 bg-white shadow rounded-lg" data-theme="light">
      <h2 class="text-2xl font-bold mb-4 text-black">ฟอร์มเพิ่มข้อมูลบริษัท</h2>

      <form @submit.prevent="handleSubmit" class="space-y-6">

        <div v-if="showSuccess" role="alert" class="alert alert-success mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>บันทึกข้อมูลสำเร็จ!</span>
        </div>
        
        <fieldset class="fieldset">
          <legend class="fieldset-legend text-black">ชื่อบริษัท</legend>
          <input 
            v-model="form.company_name" 
            type="text" 
            class="input input-bordered w-full bg-white text-black placeholder:text-black-400
                  focus:border-blue-400
                  focus:outline-blue-400" 
            placeholder="เช่น SCB, Bitkub" 
            required 
          />
          <p class="label text-sm text-base-contant/60 text-black">ต้องกรอก</p>
        </fieldset>

        <fieldset class="fieldset">
          <legend class="fieldset-legend text-black">เว็บไซต์</legend>

          <div class="relative">
            <!-- Icon -->
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <g stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5" fill="none" stroke="currentColor">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
              </g>
            </svg>

            <input 
              v-model="form.website"
              type="url"
              placeholder="https://example.com"
              class="input input-bordered w-full bg-white text-black placeholder:text-gray-400 pl-10
                    focus:border-blue-400
                    focus:outline-blue-400"
              pattern="https?://.*"
              title="ต้องเป็น URL ที่ขึ้นต้นด้วย http:// หรือ https://"
            />
          </div>
        </fieldset>

        <fieldset class="fieldset">
          <legend class="fieldset-legend text-black">อุตสาหกรรม</legend>
          <select
            v-model="form.industry_id"
            class="select select-bordered w-full bg-white"
          >
            <option :value="null">-- เลือกอุตสาหกรรม --</option>
            <option v-for="i in industries" :key="i.id" :value="i.id">{{ i.name }}</option>
          </select>
        </fieldset>

        <fieldset class="fieldset" data-theme="light">
          <legend class="fieldset-legend">สถานะ</legend>

          <div class="flex flex-row gap-2">
            <label class="label cursor-pointer justify-start gap-3">
              <input
                type="radio"
                class="radio radio-success"
                value="active"
                v-model="form.status"
              />
              <span class="label-text">Active</span>
            </label>

            <label class="label cursor-pointer justify-start gap-3">
              <input
                type="radio"
                class="radio radio-error"
                value="inactive"
                v-model="form.status"
              />
              <span class="label-text">Inactive</span>
            </label>
          </div>
        </fieldset>

        <fieldset class="fieldset" data-theme="light">
          <legend class="fieldset-legend">รายละเอียดเพิ่มเติม</legend>
          <textarea v-model="form.description" class="textarea textarea-bordered w-full" rows="3" placeholder="รายละเอียดเพิ่มเติม (ถ้ามี)"></textarea>
        </fieldset>

        <div class="space-y-4">
            <div class="flex justify-between items-center">
              <h3 class="text-lg font-semibold">ผู้ติดต่อ (Contacts)</h3>
              <button type="button" class="btn btn-outline btn-sm" @click="addContact">+ เพิ่มผู้ติดต่อ</button>
            </div>
  
            <div v-if="form.contacts.length === 0" class="p-3 rounded-md bg-base-200 text-sm text-base-content/70">
              ยังไม่มีผู้ติดต่อ — กด "+ เพิ่มผู้ติดต่อ" เพื่อเพิ่ม
            </div>
  
            <div v-for="(c, idx) in form.contacts" :key="idx" class="border rounded-xl p-4 mb-2 bg-base-100">
              <div class="grid grid-cols-2 gap-4">
                <fieldset class="fieldset">
                  <legend class="fieldset-legend">ชื่อ</legend>
                  <input v-model="c.name" type="text" class="input input-bordered w-full bg-white text-black"/>
                </fieldset>
  
                <fieldset class="fieldset">
                  <legend class="fieldset-legend">อีเมล</legend>
                  <input v-model="c.email" type="email" class="input input-bordered w-full bg-white text-black" />
                </fieldset>
  
                <fieldset class="fieldset">
                  <legend class="fieldset-legend">เบอร์โทร</legend>
                  <input v-model="c.phone" type="text" class="input input-bordered w-full bg-white text-black" />
                </fieldset>
  
                <fieldset class="fieldset">
                  <legend class="fieldset-legend">ตำแหน่ง</legend>
                  <input v-model="c.position" type="text" class="input input-bordered w-full bg-white text-black" />
                </fieldset>
              </div>
  
              <div class="flex justify-end mt-3">
                <button type="button" class="btn btn-error btn-sm" @click="removeContact(idx)">ลบผู้ติดต่อ</button>
              </div>
            </div>
          </div>
  
          <div class="flex justify-end gap-3">
            <button type="button" class="btn" @click="resetForm">ล้างฟอร์ม</button>
            <button type="submit" class="btn btn-success hover:text-white">บันทึกข้อมูล</button>
          </div>
      </form>
    </div>

  </AdminLayout>
</template>