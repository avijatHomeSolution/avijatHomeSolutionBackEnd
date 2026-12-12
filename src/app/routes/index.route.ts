import { Router } from "express";
import { AuthRoutes } from "../modules/auth/auth.route";
import { AdminRoutes } from "../modules/admin/admin.route";

export const router = Router();

const modulesRoute = [
  { path: "/auth", route: AuthRoutes },
  { path: "/admin", route: AdminRoutes },
];

modulesRoute.forEach((route) => {
  router.use(route.path, route.route);
});
