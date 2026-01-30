'use client'
import {useEffect, useState} from "react";
import {PostsPlaceholderType} from "@/types/placeholderPost";
import {POSTS_URL} from "@/app/urls/urls";
import {AllPostsPage} from "@/app/posts/AllPostsPage";

const PostsPage = () => {
    const [posts, setPosts] = useState<PostsPlaceholderType[]>([]);
    useEffect(() => {
        fetch(POSTS_URL)
            .then(res => res.json())
            .then(posts => setPosts(posts))
    },[])
    if (!posts) {
        return <div>Loading...</div>;
    }
    if (posts) {
        return (
            <>
                {
                    posts.map((post: PostsPlaceholderType) => (<AllPostsPage key={post.id} item={post}/>))
                }
            </>
        )
    }
}
export default PostsPage;
