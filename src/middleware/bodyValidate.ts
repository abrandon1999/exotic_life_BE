import { type Request, type Response, type NextFunction } from "express";
import { ZodType } from "zod";

function bodyValidate<T>(schema: ZodType<T>) {
  return (req: Request<any, any, T>, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      console.log("bodyValidation error", 400); //TODO: handle logging
      return res.status(400).json({
        message: "Invalid Request",
        errors: result.error.flatten().fieldErrors,
      });
    }

    req.body = result.data;
    next();
  };
}
export default bodyValidate;
