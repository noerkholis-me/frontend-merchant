import { ReduxStatus } from "../types";

export interface EditUserState {
  status: ReduxStatus;
  error: any;
  data: editUserResponseProps;
}

export interface editUserResponseProps {
  meta: metaUserProps;
  data: any;
  message: string;
}
export interface metaUserProps{
  offset: number;
  limit: number;
  total: number;
}
export interface editUserProps {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role_id: any;
  access_token: string;
}
