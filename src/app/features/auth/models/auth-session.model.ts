import { User } from "./user.model";

export interface AuthSession {
  token: string;
  user: User;
}
