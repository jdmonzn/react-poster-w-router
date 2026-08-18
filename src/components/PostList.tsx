
import Post from './Post.tsx'
import {useLoaderData} from 'react-router-dom'

import classes from './PostList.module.css'

type EntryPost = {
    body: string;
    author: string;
    id: string;
}

function PostList() {
    const posts = useLoaderData() as EntryPost[];
    return (    
        <>
            {
                posts.length === 0 ? (
                    <p className={classes.noPosts}>No posts yet.</p>
                ) : (
                    <ul className={classes.posts}>
                        {posts.map((post: EntryPost) => (
                            <Post key={post.id} author={post.author} body={post.body} id={post.id} />
                        ))}
                    </ul>
                )
            }
        </>
    )
}

export default PostList