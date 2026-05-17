import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.routes";

const appRouter = Router();

const moduleRoutes = [{ path: "/auth", route: authRoutes }];

moduleRoutes.forEach((route) => appRouter.use(route.path, route.route));

export default appRouter;
