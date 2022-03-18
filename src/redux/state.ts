import { AuthState } from "./auth/types";
import { RoleState } from "./role/types";

export default interface StoreState {
    Auth: AuthState;
    Role: RoleState;
}