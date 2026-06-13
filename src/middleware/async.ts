import express, { type Request, type Response } from "express";

function asyncMiddleware(handler: any) {
  return async (req: Request, res: Response) => {
    try {
      await handler(req, res);
    } catch (error) {
      const errorMessage = "something went wrong on our end....";
      console.log(errorMessage);
      res.status(500).send(errorMessage);
    }
  };
}

export default asyncMiddleware;
