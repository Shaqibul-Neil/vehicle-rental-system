import { success } from "zod";
import type { TResponse } from "../types/express.types";

type TSendResponse<T> = {
  res: TResponse;
  status: number;
  success: boolean;
  message: string;
  data?: T;
};

export const sendResponse = <T>({
  res,
  status,
  message,
  data,
}: TSendResponse<T>) => {
  res.status(status).json({
    success,
    message,
    data,
  });
};
