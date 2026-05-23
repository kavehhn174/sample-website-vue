<script setup>
import { assetUrl } from "../api/client";

defineProps({
  product: { type: Object, required: true },
  linkLabel: { type: String, default: "View" },
});
</script>

<template>
  <article class="card">
    <img
      :src="assetUrl(product.imageUrl)"
      alt=""
      width="800"
      height="600"
      loading="lazy"
    />
    <div class="card-body">
      <h2>{{ product.name }}</h2>
      <div class="price">${{ product.price }}</div>
      <p>{{ product.description }}</p>
    </div>
    <div class="card-footer">
      <RouterLink class="btn btn-primary" :to="`/products/${product.id}`">
        {{ linkLabel }}
      </RouterLink>
    </div>
  </article>
</template>
