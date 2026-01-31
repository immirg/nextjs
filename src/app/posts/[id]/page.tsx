import {FC} from "react";
import {PostsPlaceholderType} from "@/types/placeholderPost";
import {getPost} from "@/app/api/api";
type Props = {
    params: Promise<{ id: string }>;
}

const PostPageContent:FC<Props> = async ({params}:Props) => {
    const {id} = await params;
    const post:PostsPlaceholderType = await getPost(id);
    return (
        <>
            <p>{post.title}</p>
            <p>post id {post.id}</p>
            <p>user id {post.userId}</p>
            <p>description: {post.body}</p>
        </>
    )
}
export default PostPageContent;
