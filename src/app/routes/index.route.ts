import { Router } from "express";
import { AuthRoutes } from "../modules/auth/auth.route";
import { AdminRoutes } from "../modules/admin/admin.route";
import { NewsletterRoutes } from "../modules/newsletter/newsletter.route";
import { ContactRoutes } from "../modules/contact/contact.route";

export const router = Router();

const modulesRoute = [
  { path: "/auth", route: AuthRoutes },
  { path: "/admin", route: AdminRoutes },
  { path: "/newsletter", route: NewsletterRoutes },
  { path: "/contact", route: ContactRoutes },
];

modulesRoute.forEach((route) => {
  router.use(route.path, route.route);
});
