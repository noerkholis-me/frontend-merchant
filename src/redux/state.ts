import { AuthState } from "./auth/types";
import { RoleState } from "./role/types";
import { ListUserState } from "./user/types";
import { FeatureState } from "./feature/types";
export default interface StoreState {
    Auth: AuthState;
    Role: RoleState;
    User: ListUserState;
    Feature: FeatureState;
}