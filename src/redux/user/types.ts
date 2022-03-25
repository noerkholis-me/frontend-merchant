import { ReduxStatus } from "../types";

export interface ListUserState {
  status: ReduxStatus;
  error: any;
  data: UserResponseProps;
}

export interface UserResponseProps {
  meta: UserListProps;
  data: ListUserData[];
  message: string;
}

export interface UserListProps {
  offset: number;
  limit: number;
  filter: string;
  total?: number;
  access_token: string;
}

export interface ListUserData {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  role_id: any;
  is_active: boolean;
  merchant_id: any;
  gender: string;
}
