import type React from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import {postsSelector } from "../posts/PostSlice"
import { extraCreateNewComment } from "./CommentSlice"
import { useParams } from "react-router-dom"



export interface AddNewCommentsFields extends HTMLFormControlsCollection {
    message: HTMLInputElement,
}

export interface AddNewPostForm extends HTMLFormElement {
    readonly elements: AddNewCommentsFields
}


const AddNewComment = () => {
    const dispatch = useAppDispatch()
    const {postId} = useParams()
    const currentPostSelector = useAppSelector(state => postsSelector.selectById(state, Number(postId)))
    const currentAuthUser = useAppSelector(state => state.auth.id)
    

    const handleSbmit = (e: React.FormEvent<AddNewPostForm>) => {
        e.preventDefault()

        const { elements } = e.currentTarget
        const message = elements.message.value

        dispatch(extraCreateNewComment({
            message: message,
            userId: currentAuthUser!,
            postId: currentPostSelector.id
        }))
    }

    return <section className="commetnSection">
        <form onSubmit={handleSbmit}>
            <div>
                <label htmlFor="message">Message:</label><input type="text" id="message" name="message" required/>
            </div>
            <div>
                <button type="submit">Create Comment</button>
            </div>
        </form>
    </section>
    
}

export default AddNewComment