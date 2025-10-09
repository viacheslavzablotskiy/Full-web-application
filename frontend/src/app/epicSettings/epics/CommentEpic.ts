import { ofType, type Epic} from "redux-observable";
import type { RootAction, RootStateRedusers } from "../../reducers";
import { addNewComment, extraCreateNewComment, extraRemoveCommentsMany, extraRemoveCommetnById, extraUpdateComment, removeCommentsAfDethPost, removeCommentsById, updateComment } from "../../../features/comments/CommentSlice";
import { fromEvent, ignoreElements, map, merge, mergeMap, tap } from "rxjs";
import { socket } from "../socketConnection";
import { addComment, removeComment } from "../../../features/posts/PostSlice";


export type epicType = Epic<RootAction, RootAction, RootStateRedusers> 

export const addnewCommentEpic: epicType = (action$) => {
    const outcoming$ = action$.pipe(
        ofType(extraCreateNewComment.type),
        tap(() => console.log('i am here')),
        tap((action) => socket.emit('addNewComment', action.payload)),
        ignoreElements()
    )

    const incoming$ = fromEvent(socket, 'addNewComment').pipe(
        mergeMap((comment) => [
            addComment(comment),
            addNewComment(comment)
        ])
        // map((comment) => {
        //     addComment(comment)
        //     return addNewComment(comment)
        // }
        // )
    )

    return merge(outcoming$, incoming$)
}


export const updateCommentEpic: epicType = (action$) => {
    const outcoming$ = action$.pipe(
        ofType(extraUpdateComment.type),
        tap((action) => socket.emit('updateComment', action.payload)),
        ignoreElements()
    )

    const incoming$ = fromEvent(socket, 'updateComment').pipe(
        map((comment) => updateComment(comment))
    )

    return merge(outcoming$, incoming$)
}

export const removeCommentByIdEpic: epicType = (action$) => {
    const outcoming$ =  action$.pipe(
        ofType(extraRemoveCommetnById.type),
        tap(action => socket.emit('removeByIdComment', action.payload)),
        ignoreElements()
    )

    const incoming$ = fromEvent(socket, 'removeByIdComment').pipe(
        mergeMap((comment) => [
            removeCommentsById(comment),
            removeComment(comment)
        ])
    )

    return merge(outcoming$, incoming$)
} 


export const removeCommentManyEpic: epicType = (action$) => {
    const outcoming$ = action$.pipe(
        ofType(extraRemoveCommentsMany.type),
        tap((action) => socket.emit('removeCommentMany', action.payload)),
        ignoreElements()
    )

    const incoming$ = fromEvent(socket, 'removeCommentMany').pipe(
        map((comment) => removeCommentsAfDethPost(comment))
    )


    return merge(outcoming$, incoming$)
}