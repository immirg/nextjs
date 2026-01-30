import {FC} from "react";
import {UserCommentsType} from "@/types/placeholderComment";
import Link from "next/link";

type Posts = {
    item: UserCommentsType;
}

export const AllCommentsPage:FC<Posts> = ({item}:Posts) => {
    return (
        <Link href={'/comments/'+(item.id).toString()}>
            <div>
                <p>title: {item.postId}</p>
                <p>id: {item.id}</p>
                <p>name: {item.name}</p>
                <p>email: {item.email}</p>
                <p>description: {item.body}</p>
                <br></br>
            </div>
        </Link>
    )
}
