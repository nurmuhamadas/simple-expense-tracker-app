export type SuccessResponse<T> = {
  success: true;
  data: T;
  message?: string;
};

export type ErrorResponse = {
  success: false;
  message: string;
};

export type Response<T> = SuccessResponse<T> | ErrorResponse;

export type ServiceResponse<T> = Promise<T>;
