import { useState } from "react"
import type { Comment } from "./CommentSlice"
import { Link } from "react-router-dom"

interface CommentItemProps {
  comment: Comment
  currentAuthUser: number | null
  userLogin?: string
  onDelete: (id: number) => void
}

const CommentItem = (props: CommentItemProps) => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="singleCommentUnderPost">
      <p>make by <span>{props.userLogin ?? "unknown user"}</span></p>
      <p className="message">{props.comment.message}</p>
      {props.comment.userId === props.currentAuthUser && (
        <>
          <button
            className={`SettingsComment-${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
          {menuOpen && (
            <div className="MenuComment open">
              <Link to={`/updateComment/${props.comment.id}`}>Edit</Link>
              <button onClick={() => props.onDelete(props.comment.id)}>Delete</button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
export default CommentItem