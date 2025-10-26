import { ofType, type Epic } from "redux-observable";
import type { RootAction, RootStateRedusers } from "../../reducers";
import {addLike, extraAddLikePost, extraCreateNewPost, extraRemoveLikePost, extraRemovePost, extraUpdatePost, postNewAdd, removeComment, removeLike, removePost, updatePost } from "../../../features/posts/PostSlice";
import { fromEvent, ignoreElements, map, merge, tap} from "rxjs";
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
                return addLike({...post, authUserId: currentAuthId})}),
            ) 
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
                return removeLike({...post, authUserId: currentAuthId})}),
        ))


export const addNewCommentUnderPost: epicType = (action$) => 
    merge(action$.pipe(
        ofType(extraAddNewCommetnsPost.type),
        tap((action) => socket.emit('removeCommentUnderPost', action.payload)),
        ignoreElements()
    ),

    fromEvent(socket, 'removeCommentUnderPost').pipe(
        map((post) => addComment(post)),
    ))



export const removeCommentUnderPost: epicType = (action$) => 
    merge(action$.pipe(
        ofType(extraRemoveCommentPost.type),
        tap((action) => socket.emit('removeCommentUnderPost', action.payload)),
        ignoreElements()
    ),

    fromEvent(socket, 'removeCommentUnderPost').pipe(
        map((post) => removeComment(post)),
    ))


export const createNewPostEpic: epicType = (action$) => 
    merge(action$.pipe(
        ofType(extraCreateNewPost.type),
        tap((action) => console.log(action.payload)),
        tap((action) => socket.emit('createNewPost', action.payload)),
        ignoreElements()
    ),

    fromEvent(socket, 'createNewPost').pipe(
        tap((post) =>  console.log(post)),
        map((post) => postNewAdd(post)),
    ))


export const removePostEpic: epicType = (action$) => 
    merge(action$.pipe(
        ofType(extraRemovePost.type),
        tap((action) => socket.emit('removePost', action.payload)),
        ignoreElements()
    ),

    fromEvent(socket, 'removePost').pipe(
        tap((post) => console.log(post)),
        map((post) => removePost(post)),
    ))


export const updatePostEpic: epicType = (action$) => 
    merge(action$.pipe(
        ofType(extraUpdatePost.type),
        tap((action) => socket.emit('updatePost', action.payload)),
        ignoreElements()
    ),

    fromEvent(socket, 'updatePost').pipe(
        map((post) => updatePost(post)),
    ))

