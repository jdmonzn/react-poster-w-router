import { Link } from 'react-router-dom';
import classes from './Post.module.css';

function Post({ author, body, id }: { author: string, body: string, id: string }) {
    return (
        <li className={classes.post}>
            <Link to={`/${id}`}>
                <p className={classes.author}>{author}</p>
                <p className={classes.text}>{body}</p>
            </Link>
        </li>
    )
}

export default Post;