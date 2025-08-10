<template>
  <div class="flex flex-col">
    <Banner />
    <div class="
      hidden md:flex
      mx-10 my-5 py-5
      border border-gray-200 shadow-md bg-white rounded-md
    ">
      <Skeleton v-if="isLoading" class="w-full" />
      <div v-else class="grid grid-cols-12 gap-5 w-full items-start">
        <div class="col-span-6 px-7">
          <h1 class="lg:text-[34px] text-[24px] font-semibold">Package Information</h1>
          <div class="grid grid-cols-12 gap-5 mt-5">
            <div class="col-span-6">
              <label class="lg:text-[16px] text-[14px]">Imei Number</label><br>
              <span class="lg:text-[18px] text-[16px] font-semibold">{{ esimRedemption?.iccid }}</span>
              <button class="text-gray-500 text-sm ml-2" @click="copyToClipboard(esimRedemption?.iccid || '')">
                <font-awesome-icon :icon="['far', 'copy']" />
              </button>
            </div>
            <div class="col-span-6">
              <label class="lg:text-[16px] text-[14px]">Package Name</label><br>
              <span class="lg:text-[18px] text-[16px] font-semibold">{{ esimRedemption?.order_plan }}</span>
            </div>
            <div class="col-span-6">
              <label class="lg:text-[16px] text-[14px]">Validity Period</label><br>
              <span class="lg:text-[18px] text-[16px] font-semibold">
                {{ getValidityPeriod(esimRedemption?.expiry_date || moment().add(1, 'day').format('YYYY-MM-DD')) }} Days
              </span>
            </div>
            <div class="col-span-6">
              <label class="lg:text-[16px] text-[14px]">Network</label><br>
              <span class="lg:text-[18px] text-[16px] font-semibold">{{ esimRedemption?.network || "-" }}</span>
            </div>
          </div>
        </div>
        <div class="col-span-6 px-7">
          <h1 class="lg:text-[34px] text-[24px] font-semibold">Data Usage</h1>
          <div class="flex items-center text-sm mb-1 mt-5">
            <span>{{ esimRedemption?.remaining_mb || 0 }} Mb</span>
            <span class="mx-1">/</span>
            <span class="font-bold">{{ esimRedemption?.quota_mb || 0 }} Mb</span>
          </div>
          <!-- Progress Bar -->
          <div class="w-full h-4 bg-gray-200 rounded-full mb-2">
            <div class="h-4 bg-green-500 rounded-full" :style="{ width: `${esimRedemption?.remaining_mb ? esimRedemption?.remaining_mb / esimRedemption?.quota_mb * 100 : 0}%` }"></div>
          </div>
          <div class="text-sm mb-4">
            Valid Until <span class="font-bold">{{ moment(esimRedemption?.expiry_date || moment().add(1, 'day').format('YYYY-MM-DD')).format('DD MMM YYYY') }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="
      flex md:hidden
      mx-5 my-5
      border border-gray-200 shadow-md bg-white rounded-md
    ">
      <Skeleton v-if="isLoading" class="w-full" />
      <div v-else class="grid grid-cols-12 gap-5 w-full items-start">
        <div class="col-span-12 px-5 py-3">
          <h1 class="text-[24px] font-semibold">Data</h1>
          <div class="flex items-center text-sm mb-1 mt-5">
            <span>{{ esimRedemption?.remaining_mb || 0 }} Mb</span>
            <span class="mx-1">/</span>
            <span class="font-bold">{{ esimRedemption?.quota_mb || 0 }} Mb</span>
          </div>
          <!-- Progress Bar -->
          <div class="w-full h-4 bg-gray-200 rounded-full mb-2">
            <div class="h-4 bg-green-500 rounded-full" :style="{ width: `${esimRedemption?.remaining_mb ? esimRedemption?.remaining_mb / esimRedemption?.quota_mb * 100 : 0}%` }"></div>
          </div>
          <div class="text-sm mb-4">
            Valid Until <span class="font-bold">{{ moment(esimRedemption?.expiry_date || moment().add(1, 'day').format('YYYY-MM-DD')).format('DD MMM YYYY') }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="
      flex md:hidden
      mx-5 my-5
      border border-gray-200 shadow-md bg-white rounded-md
    ">
      <Skeleton v-if="isLoading" class="w-full" />
      <div v-else class="grid grid-cols-12 gap-5 px-5 py-5">
        <div class="col-span-12">
          <label class="text-[14px] text-[#6B85A5]">Imei Number</label><br>
          <span class="text-[16px] font-semibold">{{ esimRedemption?.iccid }}</span>
          <button class="text-gray-500 text-sm ml-2" @click="copyToClipboard(esimRedemption?.iccid || '')">
            <font-awesome-icon :icon="['far', 'copy']" />
          </button>
        </div>
        <div class="col-span-12">
          <label class="text-[14px] text-[#6B85A5]">Package Name</label><br>
          <span class="text-[16px] font-semibold">{{ esimRedemption?.order_plan }}</span>
        </div>
        <div class="col-span-12">
          <label class="text-[14px] text-[#6B85A5]">Validity Period</label><br>
          <span class="text-[16px] font-semibold">
            {{ getValidityPeriod(esimRedemption?.expiry_date || moment().add(1, 'day').format('YYYY-MM-DD')) }} Days
          </span>
        </div>
        <div class="col-span-12">
          <label class="text-[14px] text-[#6B85A5]">Network</label><br>
          <span class="text-[16px] font-semibold break-words">{{ esimRedemption?.network || "-" }}</span>
        </div>
      </div>
    </div>
    <div class="flex lg:justify-center lg:mx-10 lg:mt-5 mx-5 mt-3">
      <h1 class="lg:text-[40px] text-[18px] font-semibold">Top Up Packages</h1>
    </div>
    <div ref="sliderRef" class="keen-slider lg:mx-10 lg:mt-5 lg:mb-32 mx-5 mt-3 mb-32 w-full max-w-screen-xl overflow-x-hidden">
      <div class="keen-slider__slide" v-for="product in products" :key="product.id">
        <Product class="cursor-pointer" :product="product" @click="openProductDialog(product)"/>
      </div>
    </div>
    <ProductDialog v-if="isProductDialogOpen && selectedProduct" :product="selectedProduct" @close="closeProductDialog" @addPackage="addPackage" />
    <Snackbar
      :show="showSnackbar"
      :message="snackbarMessage"
      :type="snackbarType"
      @update:show="showSnackbar = $event"
    />
  </div>
</template>
<script setup lang="ts">
  import Banner from '../components/Banner.vue';
  import Product from '../components/Product.vue';
  import ProductDialog from '../components/ProductDialog.vue';
  import Snackbar from '../components/Snackbar.vue';
  import Skeleton from '../components/Skeleton.vue';
  import moment from 'moment';
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  import KeenSlider, { type KeenSliderInstance } from 'keen-slider'
  import 'keen-slider/keen-slider.min.css'
  import { checkQuota } from '../network/esim'
  import { useRoute, useRouter } from 'vue-router'
  import type { EsimRedemptionModel } from '../model/EsimRedemptionModel'
  import type { Product as ProductModel } from '../model/Product'
  const route = useRoute()
  const router = useRouter()

  //Snackbar
  let showSnackbar = ref(false)
  let snackbarMessage = ref('')
  let snackbarType = ref('info')
  const infoSnackbar = (message: string) => {
    showSnackbar.value = true
    snackbarMessage.value = message
    snackbarType.value = 'info'
  }
  const successSnackbar = (message: string) => {
    showSnackbar.value = true
    snackbarMessage.value = message
    snackbarType.value = 'success'
  }
  const errorSnackbar = (message: string) => {
    showSnackbar.value = true
    snackbarMessage.value = message
    snackbarType.value = 'error'
  }

  //Quota Detail
  let iccid = ref('')
  let isLoading = ref(true)
  let esimRedemption = ref<EsimRedemptionModel | null>(null)
  const getValidityPeriod = (validUntil: string) => {
    const validUntilDate = moment(validUntil);
    const currentDate = moment();
    const diffDays = Math.ceil(validUntilDate.diff(currentDate, 'hours') / 24);
    return diffDays;
  }
  const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text)
    .then(() => {
      infoSnackbar('Copied to clipboard!')
    })
    .catch(err => {
      errorSnackbar('Failed to copy text: ' + err)
    })
  }
  const getIccid = () => {
    iccid.value = route.params.iccid as string || route.query.iccid as string || route.path.split('/').pop() as string
    console.log("iccid", iccid.value)
    if(!iccid.value) {
      router.push('/not-found')
    }
  }
  const getQuota = async () => {
    const res = await checkQuota({
      iccid: iccid.value
    })
    esimRedemption.value = res.data.data
    console.log("esimRedemption", res.data.data)
    isLoading.value = false
  }

  //Product Slider
  const sliderRef = ref(null)
  let sliderInstance: KeenSliderInstance | null = null
  let products = [
    {
      id: 1,
      name: 'Travel eSIM 1',
      category: 'Travel eSIM',
      price: 30000,
      discount: 50,
      rating: 4.5,
      booked: 100,
    },
    {
      id: 2,
      name: 'Travel eSIM 2',
      category: 'Travel eSIM',
      price: 30000,
      discount: 50,
      rating: 4.5,
      booked: 100,
    },
    {
      id: 3,
      name: 'Travel eSIM 3',
      category: 'Travel eSIM',
      price: 30000,
      discount: 50,
      rating: 4.5,
      booked: 100,
    },
    {
      id: 4,
      name: 'Travel eSIM 4',
      category: 'Travel eSIM',
      price: 30000,
      discount: 50,
      rating: 4.5,
      booked: 100,
    },
    {
      id: 5,
      name: 'Travel eSIM 5',
      category: 'Travel eSIM',
      price: 30000,
      discount: 50,
      rating: 4.5,
      booked: 100,
    },
  ]

  //Product Dialog
  let isProductDialogOpen = ref(false)
  let selectedProduct = ref<ProductModel | undefined>(undefined)
  const openProductDialog = (product: ProductModel) => {
    selectedProduct.value = product
    isProductDialogOpen.value = true
  }
  const closeProductDialog = () => {
    isProductDialogOpen.value = false
    selectedProduct.value = undefined
  }
  const addPackage = () => {
    isProductDialogOpen.value = false
    selectedProduct.value = undefined
    successSnackbar('Package added successfully!')
  }

  onMounted(() => {
    getIccid()
    getQuota()
    if (sliderRef.value) {
      sliderInstance = new KeenSlider(sliderRef.value, {
        loop: true,
        slides: {
          perView: 2.3,
          spacing: 15,
        },
        breakpoints: {
          '(min-width: 640px)': {
            slides: { perView: 2.3, spacing: 15 },
          },
          '(min-width: 1024px)': {
            slides: { perView: 4, spacing: 30 },
          },
          '(min-width: 1280px)': {
            slides: { perView: 5, spacing: 35 },
          },
        },
      })
    }
  })
  onBeforeUnmount(() => {
    if (sliderInstance) {
      sliderInstance.destroy()
    }
  })

</script>