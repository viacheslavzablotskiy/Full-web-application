import { ofType, type Epic,} from "redux-observable"
import type { RootAction, RootStateRedusers } from "../../reducers"
import { changePhone, extraChangePhone, extraEditProfile, extraUpdateSomeData, updateCurrentUser, updateSomeFieldsOrData } from "../../../features/users/UserSlice"
import { fromEvent, ignoreElements, tap, map, merge } from "rxjs"
import { socket } from "../socketConnection"

export type epicType = Epic<RootAction, RootAction, RootStateRedusers>

export const EditProfileEpic: epicType = (action$) => {
    const incoming$ = action$.pipe(
        ofType(extraEditProfile.type),
        tap(() => console.log('we are there')),
        tap((action) => socket.emit('editProfile', action.payload)),
        ignoreElements()
    )

    const outcoming$ = fromEvent(socket, 'editProfile').pipe(
        map(editUser => updateCurrentUser(editUser))
    )

    return merge(incoming$, outcoming$)
}


export const ChangePhoneEpic: epicType = (action$) => {
    const outcoming$ = action$.pipe(
        ofType(extraChangePhone.type),
        tap((action) => console.log(action)),
        tap((action) => socket.emit('changePhone', action.payload)),
        ignoreElements()
    )

    const incoming$ = fromEvent(socket, 'changePhone').pipe(
        tap((response) => console.log(response)),
        map((response) => changePhone(response))
    )

    return merge(outcoming$, incoming$)
}

export const UpdateOneFieldsOrMany: epicType = (aciton$) => {
    const outcoming$ = aciton$.pipe(
        ofType(extraUpdateSomeData.type),
        tap((action) => console.log(action)),
        tap((action) => socket.emit('changeSomeDataUser', action.payload)),
        ignoreElements()
    )

    const incoming$ = fromEvent(socket, 'changeSomeDataUser').pipe(
        tap((response) => console.log(response)),
        map((reponse) => updateSomeFieldsOrData(reponse))
    )

    return merge(outcoming$, incoming$)
}