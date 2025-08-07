import { response, Router } from "express";

const nameRouter = Router();


nameRouter.get("/name", (resquest, response) => {
    return response.status(200).send("Andrei Lucas")
});

export { nameRouter };