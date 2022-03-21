import { AuthState } from "./auth/types";
import { RoleState } from "./role/types";
import { ListUserState } from "./user/types";
export default interface StoreState {
    Auth: AuthState;
    Role: RoleState;
    User : ListUserState;
}