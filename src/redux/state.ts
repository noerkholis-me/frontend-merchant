import { AuthState } from "./auth/types";
import { RoleState } from "./role/types";
import { ListUserState } from "./user/types";
import { FeatureState } from "./feature/types";
import { AddUserState } from "./addUser/types";
import { EditUserState } from "./editUser/types";
import { DeleteUserState } from "./deleteUser/types";
import { CustomizeProps } from "./customize/customize.reducer";
import { StoreListState } from "./storelist";
import { BrandState } from "./brands/types";
import { CategoryState } from "./category/types"
import { SubCategoryState } from "./subCategory/types"
import { SequenceState } from "./sequence/types"
import { BannerState } from "./banner/types"
import { SubSubCategoryState } from "./subCategoryLevel3/types"
import { AppSettingState } from "./appsetting/types"
import { PuplistState } from "./puplist/types"
import { PuplistSetupState } from "./puplistsetup/types"
export default interface StoreState {
    Auth: AuthState;
    Role: RoleState;
    User: ListUserState;
    AddUser: AddUserState;
    Feature: FeatureState;
    EditUser: EditUserState;
    DeleteUser: DeleteUserState;
    Customize: CustomizeProps;
    StoreList: StoreListState;
    Brand : BrandState;
    Category: CategoryState;
    SubCategory: SubCategoryState;
    Sequence:SequenceState;
    Banner: BannerState;
    SubSubCategory: SubSubCategoryState;
    AppSetting: AppSettingState;
    Puplist : PuplistState;
    PuplistsSetup: PuplistSetupState;
}