import { createMemoryHistory, createRouter } from "vue-router";
const routes = [
  // {
  //   path: "/user",
  //   component: UserLayout,
  //   redirect: "/user/login",
  //   hidden: true,
  //   children: [
  //     {
  //       path: "login",
  //       name: "login",
  //       component: () =>
  //         import(/* webpackChunkName: "user" */ "@/views/user/Login"),
  //     },
  //     {
  //       path: "register",
  //       name: "register",
  //       component: () =>
  //         import(/* webpackChunkName: "user" */ "@/views/user/Register"),
  //     },
  //   ],
  // },
  // {
  //   path: "/dashboard",
  //   component: TabLayout,
  //   redirect: "/dashboard/analysis",
  //   children: [
  //     {
  //       path: "analysis",
  //       name: "analysis",
  //       meta: { title: "首页" },
  //       component: () =>
  //         import(
  //           /* webpackChunkName: "dashboard" */ "@/views/dashboard/Analysis"
  //         ),
  //     },
  //   ],
  // },
  // {
  //   path: "/404",
  //   component: () =>
  //     import(/* webpackChunkName: "fail" */ "@/views/exception/404"),
  // },
];

const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

export default router;
