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
  {
    path: "/add_unit",
    alias: "/add_unit",
    name: "add_unit",
    component: () => import("./components/Unit/UnitCreate")
  },

{
  path:"/add_tenat",
  alias:"/add_tenant",
  name:"add_tenant",
  component:()=>import("./components/tenant/TenantCreate")
},
{
  path: "/tenantli",
  alias:"/tenantli",
  name:"tenantli",
  component:() =>import("./components/tenant/TenantList") 
},

  {
    path:"/edit_unit/:id",
    name:"edit_unit",
    component: () => import("./components/Unit/UnitEdit")
  },
  {
    path:"/edit_tenant/:id",
    name:"edit_tenant",
    component: () => import("./components/tenant/TenantEdit")
  },
  // Rent routes
  {
    path: "/rents",
    name: "rent_list",
    component: () => import("./components/rent/RentList")
  },
  {
    path: "/rents/create",
    name: "rent_create",
    component: () => import("./components/rent/RentCreate")
  },
  {
    path: "/rents/edit/:id",
    name: "rent_edit",
    component: () => import("./components/rent/RentEdit")
  }
  ,
  {
    path: "/rents/print/:id",
    name: "rent_print",
    component: () => import("./components/rent/RentSlip")
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

