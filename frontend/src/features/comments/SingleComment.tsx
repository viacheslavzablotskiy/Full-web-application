import { extraUpdateComment, type Comment } from "./CommentSlice"
import { Link } from "react-router-dom"
import type { User } from "../users/UserSlice"
import { NavbarOftheComment } from "../headersOfSite/Navbar"
import { useRef, useState } from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"

interface CommentItemProps {
  comment: Comment
  currentAuthUser: number | null
  userLogin?: User
}

const CommentItem = (props: CommentItemProps) => {  
  const currentAuthuser = useAppSelector(state => state.auth.id)
  const dispatch = useAppDispatch()
  const containComment = useRef<HTMLInputElement>(null)
  const [edit, setEdit] = useState(false)

  const handleEditComment = () => {
    if (!containComment.current?.value) return
    dispatch(extraUpdateComment({id: props.comment.id, message: containComment.current?.value}))
    setEdit(false)
  }

  let linkToPorifle: string = currentAuthuser !== props.comment.userId ? `/profile/${props.comment.userId}` : '/myProfile'

  return (
    <div className="singleCommentUnderPost">
      <div className="first">
        <Link to={linkToPorifle}>
        <img src={`http://localhost:3000${props.userLogin?.image}`} alt={props.userLogin?.login} width={'20px'} height={'20px'}/>
      </Link>
      <p className="loginComment">{props.userLogin?.login}</p>
      </div>
      <div className={`comSelf ${edit ? 'edit' : ''}`}>
            {
            edit ? (<input ref={containComment} type="text" required defaultValue={props.comment.message} className="editInputComment" placeholder="write your new comment"/>) : (<p>{props.comment.message}</p>)
            }
        {props.comment.userId === currentAuthuser && (edit ? (<div className="editAction">
          <button onClick={handleEditComment}>Save</button>
          <button onClick={() => setEdit(false)}>Back</button>
        </div>) : (<NavbarOftheComment comment={props.comment} setEdit={setEdit}/>))}
      </div>
    </div>
  )
}
export default CommentItem