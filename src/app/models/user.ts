export interface User {
  id?: number; // backend might auto-generate id
  name: string;
  email: string;
  password: string;
  phoneNumber: number;
}