<template>
  <div class="flex flex-col min-h-[calc(100vh-200px)] justify-center my-10 iccid-page">
    <div class="flex lg:mx-10 mx-5 lg:my-5 my-2 border border-gray-200 shadow-md bg-white rounded-md">
      <form class="grid grid-cols-12 gap-2 p-5 w-full items-end" @submit.prevent="handleSubmit">
        <h1 class="lg:text-[40px] text-[21px] font-bold col-span-12">Check eSIM Balance</h1>
        <p class="col-span-12 text-[18px] text-gray-500 mb-5">
          Please Input your ICCID number for check your eSIM balance
        </p>
        <div class="col-span-12">
          <label for="iccid" class="block mb-2 text-[16px]">ICCID Number</label>
          <input type="text" id="iccid" class="border border-gray-300 rounded-full p-2 w-full" required/>
        </div>
        <div class="col-span-12 flex justify-end mt-4">
          <button type="submit" class="main-bg text-white px-10 py-2 rounded-full font-medium">Submit</button>
        </div>
      </form>
    </div>
  </div>
</template>
  
<script setup lang="ts">
  // import { ref } from 'vue';
  // import api from '../api';
  // import { useAuthStore } from '../store/auth';
  import { useRouter } from 'vue-router';

  const router = useRouter()

  const handleSubmit = () => {
    console.log('submit')
    router.push('/quota')
  }
  
  // const email = ref('');
  // const password = ref('');
  // const auth = useAuthStore();
  // const router = useRouter();
  
  // async function handleLogin() {
  //   try {
  //     const res = await api.post('/login', { email: email.value, password: password.value });
  //     auth.login(res.data);
  //     router.push('/');
  //   } catch (e) {
  //     alert('Login failed');
  //   }
  // }
</script>

<style scoped>
.iccid-page {
  background-image: url('@/assets/background.png');
  background-size: cover;
  background-position: left;
}
</style>