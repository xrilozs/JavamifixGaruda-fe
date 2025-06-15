<template>
  <div class="min-h-screen flex flex-col">
    <div class="flex px-10 py-5 shadow-md bg-white">
      <RouterLink to="/">
        <img src="@/assets/JavaMifi-Logo.png" alt="">
      </RouterLink>
    </div>
    <main class="flex-grow p-0 m-0">
      <RouterView />
    </main>

    <footer class="w-full font-poppins">
      <div class="flex main-bg text-white py-10 px-10">
        <div class="flex flex-col">
          <img src="@/assets/JavaMifi-Logo-White.png" alt="">
          <p class="lg:text-[16px] text-[12px] font-light pt-5">
            JavaMifi Citywalk Sudirman
            <br>
            Level 5 (Kantorkuu) Jl KH Mas Mansyur No 121
            <br>
            Tanah Abang, Jakarta Pusat, DKI Jakarta, 10220
          </p>
        </div>
      </div>
      <div class="flex justify-center secondary-bg main-color text-[12px] py-2">
        <strong>&copy; {{ new Date().getFullYear() }} Javas Wireless Indonesia. All Rights Reserved.</strong>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';

async function getProfile() {
  // Placeholder for fetching profile logic
}

const token = localStorage.getItem('accessToken');
if (!token) {
  // redirect to login
}

onMounted(() => {
  getProfile();
});
</script>

<style scoped>
/* .bg-sunlife {
  background-color: rgba(0, 0, 0, 0.87);
} */
</style>
