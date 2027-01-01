<template>
  <login-page />
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import LoginPage from "@/components/common/LoginPage.vue";
export default defineLooseComponent({
  name: "AuthPageView",
  components: {
    LoginPage
  }
});
</script>

<style src="@/styles/views/auth/AuthPage.css"></style>
