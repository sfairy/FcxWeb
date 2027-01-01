<template>
  <ProtocolNodeIdPage class="view-dlt645-model-data" :config="config" />
</template>

<script setup lang="ts">
import ProtocolNodeIdPage from "@/components/protocol/ProtocolNodeIdPage.vue";
import { dlt645ModelDataConfig as config } from "@/features/protocol/configs/dlt645";

defineOptions({ name: "DLT645ModelNodeID" });
</script>
<style src="@/styles/views/protocol/Dlt645ModelData.css"></style>
