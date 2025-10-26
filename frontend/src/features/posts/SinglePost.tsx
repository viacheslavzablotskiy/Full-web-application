import type React from "react"
import { useNavigate, useParams } from "react-router-dom"
import {useAppDispatch, useAppSelector } from "../../app/hooks"
import {getAllCommentsSelector, extraRemoveCommetnById} from "../comments/CommentSlice"
import {postsSelector, extraRemoveLikePost, extraAddLikePost } from "./PostSlice"
import { getAllUserSelector} from "../users/UserSlice"
import { Link } from "react-router-dom"
import CommentItem from "../comments/SingleComment"
import { ProfileSvg } from "../headersOfSite/Navbar"
import { NavbarofThePost } from "../headersOfSite/Navbar"
import { BookMark } from "./PostList"
import { useRef } from "react"
import { extraCreateNewComment } from "../comments/CommentSlice"


const SinglePost = () => {
    const dispatch = useAppDispatch()
    const allComments = useAppSelector(state => getAllCommentsSelector.selectAll(state))
    const currentAuthUser = useAppSelector(state => state.auth.id)
    const {postId} = useParams()
    const currentPost = useAppSelector(state => postsSelector.selectById(state, Number(postId)))
    const currentUser = useAppSelector(state => currentPost ? getAllUserSelector.selectById(state, currentPost.userId) : undefined)
    const allUsers = useAppSelector(state => getAllUserSelector.selectAll(state))
    const navigate = useNavigate()
    const containComment = useRef<HTMLInputElement>(null)
    
    const allCommentsUnderPost = allComments.filter(comment => comment.postId === Number(postId))

    let singlePostInfo: React.ReactNode = null;
    let allCommentsInfo: React.ReactNode = null;

    const handleButtonLike = () => {
                if (currentPost.isLiked) {
                    console.log('gg');
                    
                    dispatch(extraRemoveLikePost({
                        postId: currentPost.id,
                        userId: currentAuthUser!,
                    }))
                } else {
                    console.log('ll');
                    
                    dispatch(extraAddLikePost({
                        postId: currentPost.id,
                        userId: currentAuthUser!
                    }))
                }
    }

    const handleCreateComment = () => {
        if (!containComment.current?.value) return

        dispatch(extraCreateNewComment({
                    message: containComment.current.value,
                    userId: currentAuthUser!,
                    postId: currentPost.id
                }))

    }

    if (currentPost) {
        singlePostInfo = (
            <>
                <img src={`http://localhost:3000/${currentPost.image}`} alt={currentPost.title} className="imageOfSinglePost"/>
                <div className="LinkComments">
                                <div className="actionUderPost">
                                <button onClick={handleButtonLike}>
                                {currentPost.isLiked ? <img src="https://www.svgrepo.com/show/184841/heart-like.svg" alt="post is liked" className="isLikedPost"/>
                                 : <img src="https://www.svgrepo.com/show/412419/like.svg" alt="post is not liked" className="isNotLikedPost"/>}
                                </button>
                                <p>{currentPost.likeCount}</p>
                                </div>
                                <div className="actionUderPost">
                                    <Link to={`/singePost/${currentPost.id}`}>
                                        <img src="https://www.svgrepo.com/show/522067/comment-1.svg" alt="just icont for comment" width={'20px'} height={'20px'}/>
                                    </Link>
                                    <p className="numberComment">{currentPost.commentsCount}</p>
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
                                    {currentPost.description}
                                </p>
                    </div>
            </>
        )
    } else {
        singlePostInfo = (
            <p>This post does not exists</p>
        )
    }

    allCommentsInfo = allCommentsUnderPost.length > 0 ? 
        allCommentsUnderPost.map(comment => (
            <CommentItem 
            key={comment.id}
            comment={comment}
            currentAuthUser={currentAuthUser}
            userLogin={allUsers.find(user => user.id === comment.userId)}/>
        )) : <div className="commentEnd">
            <p> There are not any Comments yet </p>
            </div>

    return <section className="onPagePost">
        <div className="navbarOfPost">
                        <ProfileSvg name={currentUser ? currentUser.login : ''} image={currentUser ? currentUser.image : ''}
                         userId={currentUser ? currentUser.id : 0}/>
                        <NavbarofThePost post = {currentPost} currentUserAuth = {currentAuthUser!}/>
        </div>
        <div className="mainInfo">
            {singlePostInfo}
        </div>
        <div className="comments">
        <div className="creationNewComment">
            <div className="first-line">
            <img src={`http://localhost:3000${currentUser?.image}`} alt="image of current auth user" width={'20px'} height={'20px'}/>
            <input ref={containComment} type="text" placeholder="Write some comment" required/>
            </div>
            <button onClick={handleCreateComment} className="buttonCreateComment">Create Comment</button>
        </div>
        <p className="headerComments">Comments:</p>
        {currentPost && (<div className="navComments">
        {allCommentsInfo}
        </div>)}
        </div>
    </section>
}

export default SinglePost


///<Link to={`createComment/${currentPost}`}></Link>