<script setup>
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { api, assetUrl } from "../api/client";

const route = useRoute();
const product = ref(null);
const notFound = ref(false);
const loading = ref(true);

async function loadProduct(id) {
  loading.value = true;
  notFound.value = false;
  product.value = null;
  try {
    const data = await api.getProduct(id);
    product.value = data.product;
  } catch (e) {
    if (e.status === 404) notFound.value = true;
    else throw e;
  } finally {
    loading.value = false;
  }
}

onMounted(() => loadProduct(route.params.id));
watch(() => route.params.id, (id) => loadProduct(id));
</script>

<template>
  <main>
    <p><RouterLink to="/products">← Catalog</RouterLink></p>

    <p v-if="loading">Loading…</p>

    <div v-else-if="notFound" class="error-page">
      <h1>404</h1>
      <p>That product is not in the catalog.</p>
      <p><RouterLink to="/products">Back to catalog</RouterLink></p>
    </div>

    <article v-else-if="product" class="detail">
      <img
        :src="assetUrl(product.imageUrl)"
        alt=""
        width="800"
        height="600"
      />
      <div>
        <h1 class="page-title">{{ product.name }}</h1>
        <div class="price price-lg">${{ product.price }}</div>
        <p class="muted">{{ product.description }}</p>
        <ul
          v-if="product.tags?.length"
          class="tag-list"
          aria-label="Tags"
        >
          <li v-for="t in product.tags" :key="t" class="tag">{{ t }}</li>
        </ul>
      </div>
    </article>
  </main>
</template>
