---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "Blog posts"
---

<script setup lang="ts">
import { ref } from 'vue'
import ItemsList from "/Components/ItemsList.vue"

import type { BlogPostObj} from "/Components/ItemsList.vue"

const blogPosts = ref<BlogPostObj[]>([
  {
    title: "Earthrise",
    description: "Celebrating Earth Day's 50th Anniversary",
    date: "2020-04-22",
    link: "/blog-posts/earthrise",
    tags: ["monologue", "space"],
  },
  {
    title: "2020 Annual Net Worth Review",
    description: "First Job Out of College!",
    date: "2020-12-28",
    link: "/blog-posts/2020-networth",
    tags: ["finance"],
  },
  {
    title: "2021 Annual Net Worth Review",
    description: "Bought New Car with DOGECOIN!",
    date: "2021-12-28",
    link: "/blog-posts/2021-networth",
    tags: ["finance"],
  },
  {
    title: "2022 Annual Net Worth Review",
    description: "Moved to Las Vegas!",
    date: "2022-12-28",
    link: "/blog-posts/2022-networth",
    tags: ["finance"],
  },
  {
    title: "I bought my favorite watch!",
    description: "The Over-Engineering of the Grand Seiko Spring Drive",
    date: "2023-04-24",
    link: "/blog-posts/spring-drive",
    tags: ["horology", "monologue"],
  },
  {
    title: "Having an emergency fund saved me",
    description: "Car trouble? Barely an inconvenience!",
    date: "2023-06-23",
    link: "/blog-posts/emergency-reserve",
    tags: ["monologue", "finance"],
  },
  {
    title: "2023 Annual Net Worth Review",
    description: "Slow & Steady",
    date: "2023-12-28",
    link: "/blog-posts/2023-networth",
    tags: ["finance"],
  },
  {
    title: "2024 Annual Net Worth Review",
    description: "$100k net worth! 800 credit score!",
    date: "2024-12-28",
    link: "/blog-posts/2024-networth",
    tags: ["finance"],
  },
  {
    title: "2025 Annual Net Worth Review",
    description: "I bought a house at 26 years old!",
    date: "2025-12-28",
    link: "/blog-posts/2025-networth",
    tags: ["finance"],
  },
  {
    title: "2026 Annual Net Worth Review",
    description: "I'm losing money!",
    date: "2026-12-28",
    link: "/blog-posts/2026-networth",
    tags: ["finance"],
  },
])
</script>

<ItemsList :blog-posts="blogPosts" />
