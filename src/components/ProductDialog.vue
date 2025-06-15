<template>
    <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
    >
        <div class="
            bg-white rounded-2xl border border-gray-300
            pb-4 font-poppins
            lg:w-1/2 md:w-3/4 w-[90%]
        ">
            <div class="flex flex-col items-center justify-center">
                <img
                    :src="product.image || defaultImage"
                    class="
                        rounded-t-2xl 
                        object-cover w-full 
                        lg:h-80 md:h-64
                    "
                    alt="Travel eSIM"
                />
                <span class="absolute top-2 right-2 main-bg text-white text-xs px-3 py-1 rounded-full cursor-pointer" @click="closeDialog">
                    <font-awesome-icon :icon="['fas', 'close']" />
                    Close
                </span>
            </div>
            <div class="flex justify-between px-5 pt-1">
                <div class="mt-3 font-semibold sm:text-[12px] leading-tight">
                    {{ product.name }}
                </div>
                <div class="flex items-center text-xs text-gray-500 mt-3">
                    <span class="text-yellow-400 mr-1"> 
                        <font-awesome-icon :icon="['fas', 'star']" />
                        {{ product.rating }}
                    </span>
                    <span>| {{ product.booked }} Booked</span>
                </div>
            </div>
            <div class="flex px-5">
                <div class="main-color mt-3 font-bold sm:text-[14px] leading-tight">
                    {{ formattedPrice }} <span class="font-normal">/ Day</span>
                </div>
            </div>
            <div class="flex items-center mt-1 px-5 pb-5">
                <span class="bg-red-100 text-red-500 text-xs px-2 py-0.5 rounded mr-2">
                    {{ product.discount }}%
                </span>
                <span class="line-through text-gray-400 text-xs">
                    {{ formattedPriceDiscount }}
                </span>
            </div>
            <div class="
                w-full p-4
                flex justify-center items-end
            ">
                <button 
                    class="
                        main-bg text-white font-medium rounded-md px-8 py-3 focus:outline-none 
                        mx-5 w-full max-w-md
                    "
                    @click="addPackage"
                >
                    Add Package
                </button>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
    import type { Product } from '../model/Product'
    import { computed } from 'vue'
    import defaultImage from '@/assets/product-default.webp'

    const props = defineProps<{ product: Product }>()
    // const emit = defineEmits(['click'])
    const emit = defineEmits(['close', 'addPackage'])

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

    const closeDialog = () => {
        emit('close')
    }
    const addPackage = () => {
        emit('addPackage')
    }
</script>