import { ofType, type Epic } from "redux-observable";
import type { RootAction, RootStateRedusers } from "../../reducers";
import {addLike, extraAddLikePost, extraCreateNewPost, extraRemoveLikePost, extraRemovePost, extraUpdatePost, postNewAdd, removeComment, removeLike, updatePost } from "../../../features/posts/PostSlice";
import { fromEvent, ignoreElements, map, merge, tap } from "rxjs";
import { socket } from "../socketConnection";
import { addComment } from "../../../features/posts/PostSlice";
import { extraAddNewCommetnsPost, extraRemoveCommentPost } from "../../../features/posts/PostSlice";

export type epicType = Epic<RootAction, RootAction, RootStateRedusers>

export const postsAddLikeEpic: epicType = (action$, state$) => 
    merge(action$.pipe(
            ofType(extraAddLikePost.type),
            tap((action) => socket.emit('addLikePost', action.payload)),
            ignoreElements()
                    ),

        fromEvent(socket, 'addLikePost').pipe(
            map((post) => {
                const currentAuthId = state$.value.auth.id
                return addLike({...post, authUserId: currentAuthId})
            }
                 ))
         )


export const removeLikeEpic: epicType = (action$, state$) => 
        merge(action$.pipe(
            ofType(extraRemoveLikePost.type),
            tap((action) => console.log(action.payload)),
            tap((action) => socket.emit('removeLike', action.payload)),
            ignoreElements()
        ),

        fromEvent(socket, 'removeLike').pipe(
            map((post) => {
                const currentAuthId = state$.value.auth.id
                return removeLike({...post, authUserId: currentAuthId})})
        ))


export const addNewCommentUnderPost: epicType = (aciotn$) => 
    merge(aciotn$.pipe(
        ofType(extraAddNewCommetnsPost.type),
        tap((action) => socket.emit('removeCommentUnderPost', action.payload)),
        ignoreElements()
    ),

    fromEvent(socket, 'removeCommentUnderPost').pipe(
        map((post) => addComment(post))
    ))



export const removeCommentUnderPost: epicType = (action$) => 
    merge(action$.pipe(
        ofType(extraRemoveCommentPost.type),
        tap((action) => socket.emit('removeCommentUnderPost', action.payload)),
        ignoreElements()
    ),

    fromEvent(socket, 'removeCommentUnderPost').pipe(
        map((post) => removeComment(post))
    ))


export const createNewPostEpic: epicType = (action$) => 
    merge(action$.pipe(
        ofType(extraCreateNewPost.type),
        tap((action) => socket.emit('createNewPost', action.payload)),
        ignoreElements()
    ),

    fromEvent(socket, 'createNewPost').pipe(
        map((post) => postNewAdd(post)),
        tap(() =>  console.log(socket.listeners('createNewPost').length))
    ))


export const removePostEpic: epicType = (action$) => 
    merge(action$.pipe(
        ofType(extraRemovePost.type),
        tap((action) => socket.emit('removePost', action.payload)),
        ignoreElements()
    ),

    fromEvent(socket, 'removePost').pipe(
        map((post) => removeComment(post))
    ))


export const updatePostEpic: epicType = (action$) => 
    merge(action$.pipe(
        ofType(extraUpdatePost.type),
        tap((action) => socket.emit('updatePost', action.payload)),
        ignoreElements()
    ),

    fromEvent(socket, 'updatePost').pipe(
        map((post) => updatePost(post))
    ))


// export const up: epicType = (action$) => {
//     const outcoming$ = action$.pipe(
//         ofType(updatePost.type),
//         tap((action) => socket.emit('updatePost', action.payload)),
//         ignoreElements()
//     )

//     const incoming$ = fromEvent(socket, 'updatePost').pipe(
//         map((post) => updatePost(post))
//     )

//     return merge(outcoming$, incoming$)
// }

// export const up: epicType = (aciton$) => {
//     return aciton$.pipe(
//         ofType(extraUpdatePost.type),
//         tap(action => socket.emit('updatePost', action.payload)),
//         switchMap(() => {
//             return fromEvent(socket, 'updatePost').pipe(
//                 map((post) => updatePost(post))
//             )
//         })
//     )
// }