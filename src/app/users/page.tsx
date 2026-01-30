'use client';
import {USERS_URL} from "@/app/urls/urls";
import {PlaceholderUserType} from "@/types/placeholderUser";
import {AllUsersPage} from "@/app/users/AllUsersPage";

import {useEffect, useState} from "react";

const UsersPage = () => {
    const [users, setUsers] = useState<PlaceholderUserType[]>([]);
    useEffect(() => {
        fetch(USERS_URL)
            .then(res => res.json())
            .then(data => setUsers(data))
    },[])
    if (!users) {
        return <div>Loading...</div>;
    }
    if (users) {
        return (
            <>
                {
                    users.map((user: PlaceholderUserType) => (<AllUsersPage key={user.id} item={user} />))
                }
            </>

        )
    }
}
export default UsersPage;

