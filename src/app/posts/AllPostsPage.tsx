import {FC} from "react";
import {PostsPlaceholderType} from "@/types/placeholderPost";
import Link from "next/link";
type Post = {
    item: PostsPlaceholderType;
}
export const AllPostsPage:FC<Post> = ({item}:Post) => {
    return (
        <Link href={'/posts/'+(item.id).toString()}>
            <p>{item.title}</p>
            <p>post id {item.id}</p>
            <p>user id {item.userId}</p>
            <p>description: {item.body}</p>
            <br></br>
        </Link>
    )
}
