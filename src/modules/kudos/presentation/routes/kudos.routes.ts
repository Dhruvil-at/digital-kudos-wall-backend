import { Router, Request, Response } from "express";
import { CreateKudosUseCase } from "../../application/use-cases/create-kudos/create-kudos.use-case";
import { KudosController } from "../controllers/kudos.controller";

interface KudosRoutesDependencies {
  createKudosUseCase: CreateKudosUseCase;
}

const setupKudosRoutes = (dependencies: KudosRoutesDependencies): Router => {
  const router = Router();
  const kudosController = new KudosController(dependencies.createKudosUseCase);

  router.post("/", async (req: Request, res: Response) => {
    const result = await kudosController.handle(req);
    res.status(result.statusCode).json(result.body);
  });

  return router;
};

export default setupKudosRoutes;
