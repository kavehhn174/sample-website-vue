<script setup>
import { onMounted, ref } from "vue";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard.vue";

const items = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const data = await api.listProducts();
    items.value = data.items;
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <main>
    <div class="toolbar">
      <h1 class="page-title">Catalog</h1>
      <RouterLink class="btn btn-primary" to="/products/new">Add product</RouterLink>
    </div>

    <p v-if="loading">Loading catalog…</p>
    <p v-else-if="error" class="error">{{ error }}</p>

    <div v-else class="grid">
      <ProductCard
        v-for="p in items"
        :key="p.id"
        :product="p"
        link-label="Details"
      />
    </div>
  </main>
</template>
