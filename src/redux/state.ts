import { AuthState } from "./auth/types";
import { RoleState } from "./role/types";
import { ListUserState } from "./user/types";
import { AddUserState } from "./addUser/types";
import { EditUserState } from "./editUser/types";
import { DeleteUserState } from "./deleteUser/types";
export default interface StoreState {
    Auth: AuthState;
    Role: RoleState;
    User : ListUserState;
    AddUser : AddUserState;
    EditUser : EditUserState;
    DeleteUser: DeleteUserState;
}