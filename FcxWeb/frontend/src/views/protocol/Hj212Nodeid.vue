<template>
  <ProtocolNodeIdPage class="view-hj212-nodeid" :config="config" />
</template>

<script setup lang="ts">
import ProtocolNodeIdPage from "@/components/protocol/ProtocolNodeIdPage.vue";
import { hj212NodeIdConfig as config } from "@/features/protocol/configs/hj212";

defineOptions({ name: "HJ212ModelNodeID" });
</script>
<style src="@/styles/views/protocol/Hj212Nodeid.css"></style>
