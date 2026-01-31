import {FC} from "react";
import {PlaceholderUserType} from "@/types/placeholderUser";
import {getUser} from "@/app/api/api";
type Props = {
    params: Promise<{ id: string }>;
}

const UserPageContent:FC<Props> = async ({params}:Props) => {
    const {id} = await params;
    const user:PlaceholderUserType = await getUser(id);
    return (
        <>
            <p>id {user.id}</p>
            <p>name {user.name}</p>
            <p>username {user.username}</p>
            <p>phone {user.phone}</p>
            <p>company {user.company.name}</p>
            <p>email {user.email}</p>
        </>
    )
}
export default UserPageContent;
