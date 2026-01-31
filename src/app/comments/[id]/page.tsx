import {FC} from "react";
import {getComment} from "@/app/api/api";
import {UserCommentsType} from "@/types/placeholderComment";
type Props = {
    params: Promise<{id: string}>;
}

const CommentPageContent:FC<Props> = async ({params}:Props) => {
    const {id} = await params;
    const comment:UserCommentsType = await getComment(id);
    return (
        <>
            <p>postId: {comment.postId}</p>
            <p>id: {comment.id}</p>
            <p>name: {comment.name}</p>
            <p>email: {comment.email}</p>
            <p>description: {comment.body}</p>
        </>
    )
}
export default CommentPageContent;
