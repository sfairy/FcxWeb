<template>
  <ProtocolNodeIdPage class="view-opcua-nodeid" :config="config" />
</template>

<script setup lang="ts">
import ProtocolNodeIdPage from "@/components/protocol/ProtocolNodeIdPage.vue";
import { opcuaNodeIdConfig as config } from "@/features/protocol/configs/opcua";

defineOptions({ name: "OpcuaModelNodeID" });
</script>
<style src="@/styles/views/protocol/OpcuaNodeid.css"></style>
