import { createRouter, createWebHistory } from "vue-router";
import About from "../pages/AboutPage.vue";

import Main from "../pages/MainPage.vue";

const routes = [
  
  { path: "/about", name: "About", component: About },
  { path: "/", name: "Main", component: Main },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
