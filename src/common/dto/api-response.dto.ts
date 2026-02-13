export class ApiResponse<T> {
  constructor(
    public success: boolean,
    public message: string,
    public data?: T,
  ) {}

  static success<T>(data: T, message = 'Success'): ApiResponse<T> {
    return new ApiResponse(true, message, data);
  }

  static error(message = 'Error', data: any = null): ApiResponse<any> {
    return new ApiResponse(false, message, data);
  }
}