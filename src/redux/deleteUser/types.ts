import { ReduxStatus } from "../types";

export interface DeleteUserState {
  status: ReduxStatus;
  error: any;
  data: deleteUserResponseProps;
}

export interface deleteUserResponseProps {
  meta: metaUserProps;
  data: any;
  message: string;
}
export interface metaUserProps{
  offset: number;
  limit: number;
  total: number;
}

export interface deleteUserProps {
  id: any;
  access_token: string;
}
