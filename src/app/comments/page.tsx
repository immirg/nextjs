'use client'
import {COMMENTS_URL} from "@/app/urls/urls";
import {useEffect, useState} from "react";
import {AllCommentsPage} from "@/app/comments/AllCommentsPage";
import {UserCommentsType} from "@/types/placeholderComment";


const CommentsPage = () => {
    const [posts, setPosts] = useState<UserCommentsType[]>([]);
    useEffect(() => {
        fetch(COMMENTS_URL)
            .then(res => res.json())
            .then(data => setPosts(data));
    },[])
    if (!posts) {
        return <div>Loading...</div>;
    }
    if (posts) {
        return (
            <>
                {
                    posts.map((post:UserCommentsType) => (<AllCommentsPage key={post.id} item={post} />))
                }
            </>
        )
    }
}
export default CommentsPage;
