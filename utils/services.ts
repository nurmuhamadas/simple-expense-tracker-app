import { ErrorResponse, SuccessResponse } from "@/types/common";
import { ZodError } from "zod";
import { ClientError } from "./error";

export const getSuccessResponse = <T>(
  data: T,
  message?: string
): SuccessResponse<T> => ({ success: true, data, message });

export const getErrorResponse = (
  logTitle: string,
  error: Error
): ErrorResponse => {
  if (error instanceof ClientError) {
    return {
      success: false,
      message: error.message,
    };
  }
  if (error instanceof ZodError) {
    return {
      success: false,
      message: error.issues[0].message,
    };
  }

  console.log(logTitle, error);
  return {
    success: false,
    message: "Something went wrong",
  };
};
