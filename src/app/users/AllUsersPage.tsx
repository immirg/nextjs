import {PlaceholderUserType} from "@/types/placeholderUser";
import {FC} from "react";
import Link from "next/link";

type User = {
    item: PlaceholderUserType;
}
export const AllUsersPage:FC<User> = ({item}: User) => {
    return (
        <Link href={'/users/'+(item.id).toString()}>
            <p>id {item.id}</p>
            <p>name {item.name}</p>
            <p>username {item.username}</p>
            <p>phone {item.phone}</p>
            <p>company {item.company.name}</p>
            <p>email {item.email}</p>
            <br></br>
        </Link>
    )
}
