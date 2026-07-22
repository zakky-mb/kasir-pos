import { Request, Response } from 'express';

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  success: boolean,
  message: string,
  data: T | null = null,
  errors: any[] = []
) => {
  res.status(statusCode).json({
    success,
    message,
    data,
    errors,
  });
};
