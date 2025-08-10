<template>
    <div class="flex flex-col items-center justify-center h-screen">
        <font-awesome-icon icon="fa-solid fa-search" class="text-6xl pb-4" />
        <p class="text-2xl pb-4 pt-10 flex items-center">
            404 - Page Not Found
        </p>
        <button class="main-bg text-white px-10 py-2 rounded-full font-medium" @click="router.push('/')">
            <font-awesome-icon icon="fa-solid fa-arrow-left" class="pr-2" />
            Back to Home
        </button>
    </div>
</template>
<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>