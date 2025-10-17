import { ErrorResponse, SuccessResponse } from "@/types/common";

export const getSuccessResponse = <T>(
  data: T,
  message?: string
): SuccessResponse<T> => ({ success: true, data, message });

export const getErrorResponse = (message: string): ErrorResponse => ({
  success: false,
  message,
});

export const SERVER_ERROR_RESPONSE = getErrorResponse("Something went wrong");
