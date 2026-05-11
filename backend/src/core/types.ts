export type Request = {
  user: string;
  authenticated: boolean;
  role: "ADMIN" | "USER";
  requestCount: number;
  payload: any;
};