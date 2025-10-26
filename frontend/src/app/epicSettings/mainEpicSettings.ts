import { combineEpics, type Epic } from "redux-observable";
import type { RootAction, RootStateRedusers } from "../reducers";
import { postsAddLikeEpic, updatePostEpic, removePostEpic, addNewCommentUnderPost,
    removeCommentUnderPost, removeLikeEpic, createNewPostEpic } from "./epics/PostEpics";
import { addnewCommentEpic, removeCommentByIdEpic, removeCommentManyEpic, updateCommentEpic } from "./epics/CommentEpic";
import { ChangePhoneEpic, EditProfileEpic, UpdateOneFieldsOrMany } from "./epics/UserEpic";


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
    updateCommentEpic,
    EditProfileEpic,
    ChangePhoneEpic,
    UpdateOneFieldsOrMany,
)