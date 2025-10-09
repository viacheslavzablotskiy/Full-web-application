import {useAppDispatch, useAppSelector } from "../../app/hooks"
import {extraAddLikePost, extraRemoveLikePost, postsSelector, type Post } from "./PostSlice"
import { Link } from "react-router-dom"
import { getAllUserSelector} from "../users/UserSlice"

const PostList = () => {
    const allPosts = useAppSelector(state => postsSelector.selectAll(state))

    console.log(allPosts);
    

    const listOfPosts = allPosts.map(post => (
            <PostEntity key={post.id} post={post}/>
    ))

    return <section className="allPosts">
        {listOfPosts}
    </section>

}


export const PostEntity = ({post}: {post: Post}) => {
        const getUserById = useAppSelector(state => getAllUserSelector.selectById(state, post.userId))
        const getCurrentUserAuth = useAppSelector(state => state.auth.id)
        const dispatch = useAppDispatch()

        const handleButtonLike = () => {
            if (post.isLiked) {
                dispatch(extraRemoveLikePost({
                    postId: post.id,
                    userId: getCurrentUserAuth!
                }))
            } else {
                dispatch(extraAddLikePost({
                    postId: post.id,
                    userId: getCurrentUserAuth!
                }))
            }
        }

        return <article className="PostEntity">
            <Link to={`/singePost/${post.id}`}>{post.title}</Link>
            <img src={`http://localhost:3000/${post.image}`} alt="There is no anwy image" />
            <p>Make by <span>{getUserById.login}</span></p>
            <div className="Desciption">
                <p>
                    {post.description}
                </p>
            </div>
            <div className="LinkComments">
                <Link to={`/singePost/${post.id}`}>Comments</Link>
                <p>{post.commentsCount}</p>
            </div>
            <button onClick={handleButtonLike}>❤️</button>{''}<p>{post.likeCount}</p>
        </article>
}


export default PostList