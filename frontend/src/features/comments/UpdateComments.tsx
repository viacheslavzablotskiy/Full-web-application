import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { extraUpdateComment, getAllCommentsSelector } from "./CommentSlice";


export interface AddNewCommentsFields extends HTMLFormControlsCollection {
    message: HTMLInputElement,
}

export interface AddNewPostForm extends HTMLFormElement {
    readonly elements: AddNewCommentsFields
}


const UpdateComment = () => {
    const dispatch = useAppDispatch();
    const {commentId} = useParams()
    const currentComment = useAppSelector(state => getAllCommentsSelector.selectById(state, Number(commentId)))
    

    const handleSbmit = (e: React.FormEvent<AddNewPostForm>) => {
        e.preventDefault()

        const { elements } = e.currentTarget
        const message = elements.message.value

        dispatch(extraUpdateComment({
            id: currentComment.id,
            message: message,
        }))
    }

    return <section className="commetnSection">
        <form onSubmit={handleSbmit}>
            <div>
                <label htmlFor="message">Message:</label><input type="text" id="message" name="message" defaultValue={currentComment ? currentComment.message : ''} required/>
            </div>
            <div>
                <button type="submit">Edit</button>
            </div>
        </form>
    </section>
    
}

export default UpdateComment