<template>
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform translate-y-2 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform translate-y-2 opacity-0"
    >
      <div
        v-if="show"
        class="fixed bottom-4 left-1/2 transform -translate-x-1/2 px-2 py-2 rounded-lg shadow-lg z-50 flex justify-center items-center min-w-fit"
        :class="typeClasses"
      >
        <p class="text-sm text-center">
          <font-awesome-icon :icon="typeIcon" class="mr-2" />
          {{ message }}
        </p>
      </div>
    </Transition>
</template>
  
<script setup>
  import { ref, watch, computed } from 'vue'
  
  const props = defineProps({
    show: {
      type: Boolean,
      default: false
    },
    message: {
      type: String,
      default: ''
    },
    type: {
      type: String,
      default: 'info',
      validator: (value) => ['info', 'success', 'error'].includes(value)
    },
    duration: {
      type: Number,
      default: 2000
    }
  })
  
  const emit = defineEmits(['update:show'])
  
  const typeClasses = computed(() => ({
    'info': 'bg-gray-500 text-white',
    'success': 'main-bg text-white',
    'error': 'bg-red-500 text-white'
  }[props.type]))
  
  const typeIcon = computed(() => ({
    'info': ['fas', 'circle-info'],
    'success': ['fas', 'circle-check'],
    'error': ['fas', 'circle-xmark']
  }[props.type]))
  
  watch(() => props.show, (newValue) => {
    if (newValue) {
      setTimeout(() => {
        emit('update:show', false)
      }, props.duration)
    }
  })
</script>