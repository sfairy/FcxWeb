<template>
  <ProtocolNodeIdPage class="view-bacnet-nodeid" :config="config" />
</template>

<script setup lang="ts">
import ProtocolNodeIdPage from "@/components/protocol/ProtocolNodeIdPage.vue";
import { bacnetNodeIdConfig as config } from "@/features/protocol/configs/bacnet";

defineOptions({ name: "BACnetModelNodeID" });
</script>
<style src="@/styles/views/protocol/BacnetNodeid.css"></style>
