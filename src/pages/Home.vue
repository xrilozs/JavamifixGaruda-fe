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
          <input 
            v-model="formData.email"
            type="email" 
            id="email" 
            class="border border-gray-300 rounded-full p-2 w-full" 
            :disabled="isLoading"
            required
          />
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
              v-model="formData.phone"
              type="text"
              id="phone"
              class="flex-1 bg-transparent outline-none"
              placeholder="Phone Number"
              :disabled="isLoading"
              required
            />
          </div>
        </div>
        <div class="col-lg:span-6 col-span-12">
          <label for="flight-number" class="block mb-2 text-[16px]">Flight Number</label>
          <input 
            v-model="formData.pnr"
            type="text" 
            id="flight-number" 
            class="border border-gray-300 rounded-full p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
            :disabled="isLoading"
            required
          />
        </div>
        <div class="col-span-12 flex justify-end mt-4">
          <button 
            type="submit" 
            :disabled="isLoading"
            class="main-bg text-white px-10 py-2 rounded-full font-medium flex items-center space-x-2 transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >            
            <!-- Button Text -->
            <span>{{ isLoading ? 'Submitting... It may take a while' : 'Submit' }}</span>
          </button>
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
import Swal from 'sweetalert2'
import { useSweetAlert } from '@/composables/useSweetAlert'
import { esimRedemption } from '@/network/esim'

const { showAlert } = useSweetAlert()
const router = useRouter()

// Form data
const formData = ref({
  email: '',
  phone: '',
  pnr: ''
})

// Loading state
const isLoading = ref(false)

const countryCode = ref('+62')
const countryOptions = [
  { label: '+62', value: '+62' },
]

const handleSubmit = async () => {
  if (isLoading.value) return // Prevent multiple submissions
  
  // Validate form
  if (!formData.value.email || !formData.value.phone || !formData.value.pnr) {
    console.log("formData", formData.value)
    showAlert('Validation Error', 'Please fill in all required fields', 'error')
    return
  }

  // Set loading state
  isLoading.value = true

  try {
    // Prepare phone number with country code
    const fullPhone = `${countryCode.value}${formData.value.phone}`
    
    console.log('Submitting form:', {
      email: formData.value.email,
      phone: fullPhone,
      pnr: formData.value.pnr
    })

    const res = await esimRedemption({
      email: formData.value.email,
      phone: fullPhone,
      pnr: formData.value.pnr
    })
    
    console.log(res)
    showAlert('Success!', 'Information has been submitted.<br>Please check your email for your free eSIM.', 'success', true)
    
    // Reset form
    formData.value.email = ''
    formData.value.phone = ''
    formData.value.pnr = ''
    
  } catch (error) {
    console.error('Submission error:', error)
    const errorTitle = error.response?.data?.message || 'Request Failed'
    const errorMessage = error.response?.data?.message ? '' : 'Please try again later'
    showAlert(errorTitle, errorMessage, 'error')
  } finally {
    // Reset loading state
    isLoading.value = false
  }
}
</script>
