import { Outlet } from 'react-router-dom'

import '../App.css'
import PostList from '../components/PostList.tsx'

function Posts() {
  return (
    <>
      <main>
        <Outlet />
        <PostList />
      </main>
    </>
  )
}


export default Posts;

export async function loader() {
  try {
     const response = await fetch('http://localhost:8080/posts');
    if (!response.ok) {
      throw new Error('Failed to fetch posts.');
    }
    const data = await response.json();
    return data.posts;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
