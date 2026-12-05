import { Router } from "express";


export const router = Router();

const modulesRoute = [
 { path: "", route: router}
];

modulesRoute.forEach((route) => {
  router.use(route.path, route.route);
});
