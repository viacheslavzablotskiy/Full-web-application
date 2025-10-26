import type React from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { extraEditProfile, getAllUserSelector } from "./UserSlice"
import { useGetProfileImageMutation } from "./UserEndpoints"

export interface AddNewFieldsProfile extends HTMLFormControlsCollection {
    login: HTMLInputElement,
    email: HTMLInputElement,
    image: HTMLInputElement,
}


export interface EditUserForm extends HTMLFormElement {
    readonly elements: AddNewFieldsProfile
}


const ProfilePage = () => {
    const currentAuthUser = useAppSelector(state => state.auth.id)
    const currentUser = useAppSelector(state => getAllUserSelector.selectById(state, currentAuthUser!))
    const [loadPofileImage] = useGetProfileImageMutation()
    const dispatch = useAppDispatch()
    console.log(currentUser);

    const handleSubmut = async (e: React.FormEvent<EditUserForm>) => {
        e.preventDefault()


        const {elements} = e.currentTarget

        const login = elements.login.value

        const email = elements.email.value

        const image = elements.image.files?.[0]

        try {
            let currentImage = currentUser.image

            if (image) {
                const response = await loadPofileImage(image).unwrap()
                console.log(response);
                
                currentImage = response.path
            }
            dispatch(extraEditProfile(
                {id: currentAuthUser!, login: login, email: email, image: currentImage}
            ))
        } catch (error) {
            console.log(error);
        }
    }
 
    return <section className="UserProfileForm" style={{margin: '0 400px'}}>
        <form onSubmit={handleSubmut} className="ProfileForm">
            <div>
                <label htmlFor="login">Login</label><input type="text" id="login" name="login" defaultValue={currentUser ? currentUser.login : ''} required/>
            </div>
            <div>
                <label htmlFor="email">Email</label><textarea id="email" name="email" defaultValue={currentUser ? currentUser.email : ''} required />
            </div>
            <div>
                {currentUser && (
                    <div className="UpdateImagePage">
                        <img src={`http://localhost:3000/${currentUser.image}`} alt="just image" />
                        <span>Select new photo or reamin current</span>
                    </div>
                )}
                <label htmlFor="image">Image</label><input type="file" id="image" name="image" />
            </div>
            <button className="buttonForPostForm">Edit</button>
        </form>
    </section>

    

}

export default ProfilePage