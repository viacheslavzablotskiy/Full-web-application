import type React from "react"
import { useNavigate, useParams } from "react-router-dom"
import {useAppDispatch, useAppSelector } from "../../app/hooks"
import { extraRemoveCommentsMany, getAllCommentsSelector, removeCommentsById, extraRemoveCommetnById} from "../comments/CommentSlice"
import {extraRemovePost, postsSelector, extraRemoveLikePost, extraAddLikePost } from "./PostSlice"
import { getAllUserSelector} from "../users/UserSlice"
import { useState } from "react"
import { Link } from "react-router-dom"
import CommentItem from "../comments/SingleComment"
import { useDeleteAllLikesUnderPostMutation } from "./PostEndpoints"



const SinglePost = () => {
    const dispatch = useAppDispatch()
    const allComments = useAppSelector(state => getAllCommentsSelector.selectAll(state))
    const currentAuthUser = useAppSelector(state => state.auth.id)
    const {postId} = useParams()
    const currentPost = useAppSelector(state => postsSelector.selectById(state, Number(postId)))
    const currentUser = useAppSelector(state => currentPost ? getAllUserSelector.selectById(state, currentPost.userId) : undefined)
    const allUsers = useAppSelector(state => getAllUserSelector.selectAll(state))
    const [menuOpen, setMenuOpen] = useState(false)
    const [deleteLike] = useDeleteAllLikesUnderPostMutation()
    const navigate = useNavigate()
    console.log(postId);
    
    console.log(allComments);
    
    const allCommentsUnderPost = allComments.filter(comment => comment.postId === Number(postId))

    console.log(postId);
    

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

    if (currentPost) {
        singlePostInfo = (
            <div className="locateSinglePost">
                <article className="OnePost">
                <h1 className="titleSinglePost">{currentPost.title}</h1>
                <p>make by <span>{currentUser?.login ?? 'unknown user'}</span></p>
                <img src={`http://localhost:3000/${currentPost.image}`} alt={currentPost.title}/>
                <p className="descriptionSinglePost">{currentPost.description}</p>
                <button onClick={handleButtonLike}>❤️</button>{''}<p>{currentPost.likeCount}</p>
                <Link to={`createComment/${currentPost}`}></Link>
            </article>
            </div>
        )
    } else {
        singlePostInfo = (
            <p>This post does not exists</p>
        )
    }

    const handleDeletePost = async () => {
        const allCommentsRelatedPost = allComments.filter(comments => comments.postId === currentPost.id)
        const arrayWithIds = allCommentsRelatedPost.map(comment => comment.id)

        try {
            const response = await deleteLike(currentPost.id).unwrap()
            console.log(response);
            
            dispatch(extraRemoveCommentsMany({commentsIds: arrayWithIds}))
            dispatch(extraRemovePost({id: currentPost.id}))
        } catch (error) {
            console.log(error);
            
        }
    }

    const handleDeleteComment = (id: number) => {
        dispatch(extraRemoveCommetnById({
            commentId: id,
            postId: currentPost.id
        }))
    }

    const handleCreateNewComment = () => {
        navigate(`/createComment/${currentPost.id}`)
    }

    console.log(allCommentsUnderPost);
    

    allCommentsInfo = allCommentsUnderPost.length > 0 ? 
        allCommentsUnderPost.map(comment => (
            <CommentItem 
            key={comment.id}
            comment={comment}
            currentAuthUser={currentAuthUser}
            userLogin={allUsers.find(user => user.id === comment.userId)?.login}
            onDelete={(id) => handleDeleteComment(id)}/>
        )) : <p> There are not any Comments yet </p>


    return <section className="onPagePost">
        {singlePostInfo}
        {currentPost && currentPost.userId === currentAuthUser &&
        <>
        <button className={`SettingPost-${menuOpen ? ('active') : ('')}`} 
        onClick={() => setMenuOpen(!menuOpen)}
        >☰</button>
        {menuOpen && (
            <div className={`MenuPost${menuOpen ? ('open') : ('')}`}>
                {currentPost && <Link to={`/editPost/${currentPost.id}`}>Edit</Link>}
                <button onClick={handleDeletePost}>Delete</button>
            </div>
        )}
        </>
        }
        <div className="navComments">
        {allCommentsInfo} {''} <button onClick={handleCreateNewComment}>Create Comment</button>
        </div>
    </section>
}

export default SinglePost