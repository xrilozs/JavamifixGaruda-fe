<template>
  <div class="flex flex-col">
    <Banner />
    <div class="flex justify-center lg:mx-10 lg:mt-10 mx-5 mt-5">
      <h1 class="lg:text-[40px] text-[21px] font-bold">Input Your Flight Information</h1>
    </div>
    <div class="flex lg:mx-10 mx-5 lg:my-5 my-2 border border-gray-200 shadow-md bg-white rounded-md">
      <form class="grid grid-cols-12 gap-5 p-5 w-full items-end" @submit.prevent="handleSubmit">
        <div class="col-lg:span-6 col-span-12">
          <label for="email" class="block mb-2 text-[16px]">Email</label>
          <input type="email" id="email" class="border border-gray-300 rounded-full p-2 w-full" required/>
        </div>
        <div class="col-lg:span-6 col-span-12">
          <label for="phone" class="block mb-2 text-[16px]">Phone Number</label>
          <div class="flex items-center border border-gray-300 rounded-full w-full px-2 py-2 bg-white">
            <select v-model="countryCode" class="bg-transparent outline-none text-gray-400 pr-2">
              <option v-for="option in countryOptions" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </select>
            <span class="mx-2 text-gray-300">|</span>
            <input
              type="text"
              id="phone"
              class="flex-1 bg-transparent outline-none"
              placeholder="Phone Number"
              required
            />
          </div>
        </div>
        <div class="col-span-12 flex justify-end mt-4">
          <button type="submit" class="main-bg text-white px-10 py-2 rounded-full font-medium">Submit</button>
        </div>
      </form>
    </div>
    <div class="flex justify-center lg:mx-10 lg:mt-10 mx-5 mt-5 mb-3">
      <h1 class="lg:text-[40px] text-[21px] font-bold">About Program</h1>
    </div>
    <div class="flex justify-center lg:mx-10 lg:mb-[150px] mx-5 mb-[50px]">
      <p class="lg:text-[22px] text-[16px] text-center">
        Program ini adalah bentuk kerjasama dari Javamifi dan Garuda Indonesia untuk memberikan keuntungan ekstra buat kamu yang akan bepergian ke luar negeri. Lewat program spesial ini, setiap pembelian tiket internasional Garuda Indonesia berhak mendapatkan eSIM gratis dari JavaMifi
      </p>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import Banner from '../components/Banner.vue';
import { useRouter } from 'vue-router'

const countryCode = ref('+62')
const countryOptions = [
  { label: '+62', value: '+62' },
  { label: '+1', value: '+1' },
  { label: '+44', value: '+44' }
]

const router = useRouter()

const handleSubmit = () => {
  console.log('submit')
  router.push('/iccid')
}
</script>