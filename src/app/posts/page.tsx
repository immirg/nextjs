import {POSTS_URL} from "@/app/urls/urls";
import {AllPostsPage} from "@/app/posts/AllPostsPage";
import {PostsPlaceholderType} from "@/types/placeholderPost";

const PostsPage = async () => {
    const response = await fetch(POSTS_URL);
    const posts: PostsPlaceholderType[] = await response.json();
    return (
        <>
            {
                posts.map((post) => (<AllPostsPage key={post.id} item={post}/>))
            }
        </>
    )
}
export default PostsPage;
