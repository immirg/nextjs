import {COMMENTS_URL, POSTS_URL, USERS_URL} from "@/app/urls/urls";

export const getPost = async (id: string|number) => {
    const response = await fetch(`${POSTS_URL}/${id}`);
    return response.json()
};

export const getUser = async (id: string|number) => {
    const response = await fetch(`${USERS_URL}/${id}`);
    return response.json()
};

export const getComment = async (id: string|number) => {
    const response = await fetch(`${COMMENTS_URL}/${id}`);
    return response.json()
};
