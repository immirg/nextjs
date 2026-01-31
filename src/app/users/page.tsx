import {USERS_URL} from "@/app/urls/urls";
import {PlaceholderUserType} from "@/types/placeholderUser";
import {AllUsersPage} from "@/app/users/AllUsersPage";

const UsersPage = async () => {
    const response = await fetch(USERS_URL);
    const users = await response.json();
    return (
        <>
            {
                users.map((user: PlaceholderUserType) => (<AllUsersPage key={user.id} item={user}/>))
            }
        </>
    )
}
export default UsersPage;
