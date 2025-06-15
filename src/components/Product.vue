<template>
    <div class="bg-white rounded-2xl border border-gray-300 pb-4 w-full font-poppins">
        <div class="relative">
            <img
                :src="product.image || defaultImage"
                class="rounded-t-2xl lg:h-48 h-32 object-fill w-full"
                alt="Travel eSIM"
            />
            <span class="absolute top-2 left-2 bg-sky-400 text-white text-xs px-3 py-1 rounded-full">
                {{ product.category }}
            </span>
        </div>
        <div class="mt-3 px-2 font-semibold sm:text-[12px] leading-tight">
            {{ product.name }}
        </div>
        <div class="main-color mt-3 px-2 font-bold sm:text-[14px] leading-tight">
            {{ formattedPrice }} <span class="font-normal">/ Day</span>
        </div>
        <div class="flex items-center mt-3 px-2">
            <span class="bg-red-100 text-red-500 text-xs px-2 py-0.5 rounded mr-2">
                {{ product.discount }}%
            </span>
            <span class="line-through text-gray-400 text-xs">
                {{ formattedPriceDiscount }}
            </span>
        </div>
        <div class="flex items-center text-xs text-gray-500 mt-3 px-2">
            <span class="text-yellow-400 mr-1">
                <font-awesome-icon :icon="['fas', 'star']" />
                {{ product.rating }}
            </span>
            <span>| {{ product.booked }} Booked</span>
        </div>
    </div>
</template>
<script setup lang="ts">
    import type { Product } from '../model/Product'
    import { computed } from 'vue'
    import defaultImage from '@/assets/product-default.webp'

    const props = defineProps<{ product: Product }>()

    const formattedPrice = computed(() => {
        return props.product.price.toLocaleString('id-ID', {
            style: 'currency',
            currency: 'IDR'
        })
    })

    const formattedPriceDiscount = computed(() => {
        return (props.product.price * (1 - (props.product.discount ?? 0) / 100)).toLocaleString('id-ID', {
            style: 'currency',
            currency: 'IDR'
        })
    })
</script>