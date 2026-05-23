<script setup>
import { onMounted, ref } from "vue";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard.vue";

const featured = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const data = await api.getFeatured();
    featured.value = data.featured;
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <main>
    <section class="hero">
      <h1>Quiet gear for everyday routes</h1>
      <p class="lead">
        A small curated shelf of things we like — details, materials, and form.
        Browse the catalog; there is no cart.
      </p>
    </section>

    <p v-if="loading">Loading featured products…</p>
    <p v-else-if="error" class="error">{{ error }}</p>

    <template v-else>
      <h2 class="page-title">Featured</h2>
      <div class="grid">
        <ProductCard
          v-for="p in featured"
          :key="p.id"
          :product="p"
        />
      </div>
      <p class="see-more">
        <RouterLink to="/products">See full catalog →</RouterLink>
      </p>
    </template>
  </main>
</template>
