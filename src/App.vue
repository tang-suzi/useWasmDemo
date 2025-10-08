<template>
  <div>
    <div>Result: {{ result }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { loadWasm } from "./utils/wasmLoader";

const result = ref(0);

onMounted(async () => {
  const wasm = await loadWasm();
  console.log(wasm); // 应该可以看到 add 和 multiply

  const sum = wasm.add(3, 4);
  const product = wasm.multiply(3, 4);

  console.log("sum:", sum, "product:", product);
  result.value = `sum: ${sum}, product: ${product}`;
});
</script>
