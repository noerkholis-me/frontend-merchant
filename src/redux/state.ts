import { AuthState } from "./auth/types";
import { ListUserState } from "./user/types";

export default interface StoreState {
    Auth: AuthState;
    User : ListUserState;
}