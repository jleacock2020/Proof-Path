import { Router, type IRouter } from "express";
import healthRouter from "./health";
import organizationsRouter from "./organizations";
import recipientsRouter from "./recipients";
import credentialsRouter from "./credentials";
import verificationsRouter from "./verifications";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(organizationsRouter);
router.use(recipientsRouter);
router.use(credentialsRouter);
router.use(verificationsRouter);
router.use(dashboardRouter);

export default router;
