import {COMMENTS_URL} from "@/app/urls/urls";
import {AllCommentsPage} from "@/app/comments/AllCommentsPage";
import {UserCommentsType} from "@/types/placeholderComment";

const CommentsPage = async () => {
    const response = await fetch(COMMENTS_URL);
    const comments: UserCommentsType[] = await response.json();
    return (
        <>
            {
                comments.map((item) => (<AllCommentsPage key={item.id} item={item}/>))
            }
        </>
    );
}
export default CommentsPage;
