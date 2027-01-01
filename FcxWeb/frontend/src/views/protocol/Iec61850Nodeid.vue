<template>
  <ProtocolNodeIdPage class="view-iec61850-nodeid" :config="config" />
</template>

<script setup lang="ts">
import ProtocolNodeIdPage from "@/components/protocol/ProtocolNodeIdPage.vue";
import { iec61850NodeIdConfig as config } from "@/features/protocol/configs/iec61850";

defineOptions({ name: "IEC61850ModelNodeID" });
</script>
<style src="@/styles/views/protocol/Iec61850Nodeid.css"></style>
