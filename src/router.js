import { createWebHistory, createRouter } from "vue-router";

const routes =  [
  {
    path: "/",
    alias: "/login",
    name: "login",
    component: () => import("./components/LoginForm")
  },
  {
    path: "/dashboard",
    alias: "/dashboard",
    name: "dashboard",
    component: () => import("./components/Dashboard")
  },
  {
    path: "/unit_list",
    alias: "/unit_list",
    name: "unit_list",
    component: () => import("./components/Unit/UnitList")
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;