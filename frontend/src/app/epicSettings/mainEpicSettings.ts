import { combineEpics, type Epic } from "redux-observable";
import type { RootAction, RootStateRedusers } from "../reducers";
import { postsAddLikeEpic, updatePostEpic, removePostEpic, addNewCommentUnderPost,
    removeCommentUnderPost, removeLikeEpic, createNewPostEpic } from "./epics/PostEpics";
import { addnewCommentEpic, removeCommentByIdEpic, removeCommentManyEpic, updateCommentEpic } from "./epics/CommentEpic";


export type EpicRoot = Epic<RootAction, RootAction, RootStateRedusers>

export const rootEpic: EpicRoot = combineEpics(
    removeCommentByIdEpic,
    removeCommentManyEpic,
    addnewCommentEpic,
    postsAddLikeEpic,
    updatePostEpic,
    removePostEpic,
    addNewCommentUnderPost,
    removeCommentUnderPost,
    removeLikeEpic,
    createNewPostEpic,
    updateCommentEpic
)