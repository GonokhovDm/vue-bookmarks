import type { Category } from "@/interfaces/categories.interface";
import { defineStore } from "pinia";
import { ref } from "vue";
import { API_ROUTES } from "@/api";
import axios from "axios";

export const useCategoriesStiore = defineStore('categories', () => {
  const categories = ref<Category[]>([]);

  async function fetchCategories() {
    const { data } = await axios.get<Category[]>(API_ROUTES.categories);
    categories.value = data;
  }

  return { categories, fetchCategories };
})