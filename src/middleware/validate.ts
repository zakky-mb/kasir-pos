import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { sendResponse } from '../utils/responseHelper';

export const validate = (schema: z.ZodObject<any, any>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        sendResponse(res, 400, false, 'Validation failed', null, error.issues);
      } else {
        next(error);
      }
    }
  };
};

export const validateRequest = validate;
