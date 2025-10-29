import {useAppDispatch, useAppSelector } from "../../app/hooks"
import {extraAddLikePost, extraRemoveLikePost, postsSelector, type Post } from "./PostSlice"
import { Link } from "react-router-dom"
import { getAllUserSelector} from "../users/UserSlice"
import { NavbarofThePost, ProfileSvg } from "../headersOfSite/Navbar"
import { useState } from "react"

const PostList = () => {
    const allPosts = useAppSelector(state => postsSelector.selectAll(state))

    console.log(allPosts);
    

    const listOfPosts = allPosts.map(post => (
            <PostEntity key={post.id} post={post}/>
    ))

    return <section className="MainPagePosts">
        {listOfPosts}
    </section>

}


export const PostEntity = ({post}: {post: Post}) => {
        const creatorOfPost = useAppSelector(state => getAllUserSelector.selectById(state, post.userId)) 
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
            <div className="navbarOfPost">
                <ProfileSvg name={creatorOfPost?.login} image={creatorOfPost?.image} userId={creatorOfPost?.id}/>
                <NavbarofThePost post = {post} currentUserAuth = {getCurrentUserAuth!}/>
            </div>
            <img src={`http://localhost:3000/${post.image}`} alt="There is no anwy image" className="imageOfthePost"/>
            <div className="LinkComments">
                <div className="actionUderPost">
                <button onClick={handleButtonLike}>
                {post.isLiked ? <img src="https://www.svgrepo.com/show/184841/heart-like.svg" alt="post is liked" className="isLikedPost"/>
                 : <img src="https://www.svgrepo.com/show/412419/like.svg" alt="post is not liked" className="isNotLikedPost"/>}
                </button>
                <p>{post.likeCount}</p>
                </div>
                <div className="actionUderPost">
                    <Link to={`/singePost/${post.id}`}>
                        <img src="https://www.svgrepo.com/show/522067/comment-1.svg" alt="just icont for comment" width={'20px'} height={'20px'}/>
                    </Link>
                    <p className="numberComment">{post.commentsCount}</p>
                </div>
                <BookMark/>
                <div className="actionUderPost">
                    <button className="buttonRepost">
                        <img src="https://www.svgrepo.com/show/348786/repost.svg" alt="repost of this post" className="ReportButon"/>
                    </button>
                </div>
            </div>
            <div className="Desciption">
                <p>
                    {post.description}
                </p>
            </div>
        </article>
}

export const BookMark = () => {
    const [save, setSave] = useState(false)
    return (
        <div className="actionUderPost">
            <button onClick={() => setSave(!save)}>
                {!save ? <img src="https://www.svgrepo.com/show/521521/bookmark.svg" alt="bookmark"/> : <img src="https://www.svgrepo.com/show/522003/bookmark.svg" alt="bookmark "/>}
            </button>
        </div>
    ) 
}


export default PostList