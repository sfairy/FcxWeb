<template>
  <ProtocolNodeIdPage class="view-cjt188-model-data" :config="config" />
</template>

<script setup lang="ts">
import ProtocolNodeIdPage from "@/components/protocol/ProtocolNodeIdPage.vue";
import { cjt188ModelDataConfig as config } from "@/features/protocol/configs/cjt188";

defineOptions({ name: "CJT188ModelNodeID" });
</script>
<style src="@/styles/views/protocol/Cjt188ModelData.css"></style>
