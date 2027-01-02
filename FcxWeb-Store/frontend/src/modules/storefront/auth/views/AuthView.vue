<template>
  <RegisterView v-if="isRegister" />
  <LoginView v-else />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import LoginView from './LoginView.vue'
import RegisterView from './RegisterView.vue'

const route = useRoute()
const isRegister = computed(() => String(route.params.mode || 'login') === 'register')
</script>
