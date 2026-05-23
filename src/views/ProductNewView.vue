<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { api } from "../api/client";

const router = useRouter();
const submitting = ref(false);
const error = ref(null);

const form = ref({
  name: "",
  price: "",
  description: "",
  tag1: "",
  tag2: "",
  tag3: "",
});

async function onSubmit() {
  submitting.value = true;
  error.value = null;
  try {
    await api.createProduct({
      name: form.value.name,
      price: form.value.price,
      description: form.value.description,
      tags: [form.value.tag1, form.value.tag2, form.value.tag3],
    });
    router.push("/products");
  } catch (e) {
    error.value = e.message;
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <main>
    <p><RouterLink to="/products">← Catalog</RouterLink></p>
    <h1 class="page-title">Add product</h1>
    <p class="lead">
      Staff form: name, price, description, and catalog tags.
    </p>

    <form class="form" @submit.prevent="onSubmit">
      <label for="name">Name</label>
      <input id="name" v-model="form.name" type="text" required autocomplete="off" />

      <label for="price">Price (USD)</label>
      <input
        id="price"
        v-model="form.price"
        type="number"
        min="0"
        step="0.01"
        required
      />

      <label for="description">Description</label>
      <textarea id="description" v-model="form.description" required />

      <label for="tag-a">Tag 1</label>
      <input id="tag-a" v-model="form.tag1" type="text" autocomplete="off" />

      <label for="tag-b">Tag 2</label>
      <input id="tag-b" v-model="form.tag2" type="text" autocomplete="off" />

      <label for="tag-c">Tag 3</label>
      <input id="tag-c" v-model="form.tag3" type="text" autocomplete="off" />

      <p v-if="error" class="error">{{ error }}</p>

      <button class="btn btn-primary" type="submit" :disabled="submitting">
        {{ submitting ? "Saving…" : "Save product" }}
      </button>
    </form>
  </main>
</template>
