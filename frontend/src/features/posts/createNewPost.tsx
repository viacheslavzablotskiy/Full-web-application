import type React from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { extraCreateNewPost } from "./PostSlice"
import { useNavigate } from "react-router-dom"
import { useGetUrlImageMutation } from "./PostEndpoints"


export interface AddNewPostFields extends HTMLFormControlsCollection {
    title: HTMLInputElement,
    image: HTMLInputElement,
    description: HTMLInputElement
}

export interface AddNewPostForm extends HTMLFormElement {
    readonly elements: AddNewPostFields
}


const AddNewPostAction =  () => {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const [loadImage] = useGetUrlImageMutation()
    const currentAuthUser = useAppSelector(state => state.auth.id)

    const handleSubmit = async (e: React.FormEvent<AddNewPostForm>) => {
        e.preventDefault()

        const { elements } = e.currentTarget
        const title = elements.title.value
        const description = elements.description.value
        const image = elements.image.files?.[0]
        if (!image) return
        
        
        try {
            const response = await loadImage(image).unwrap()
            console.log(response.path);
            
            
            dispatch(extraCreateNewPost({
            title: title,
            description: description,
            image: response.path,
            userId: currentAuthUser! 
            }))
            navigate('/posts')
        } catch(err) {
            console.log(err);
            
        }
    }


    return <section className="FormCreatePost">
        <form onSubmit={handleSubmit} className="FormPost">
            <div>
                <label htmlFor="title">Title</label><input type="text" id="title" name="title" required/>
                </div>
            <div>
                <label htmlFor="image">Image</label><input type="file" id="image" name="image"/>
            </div>
            <div>
                <label htmlFor="description">Description</label><textarea id="description" name="description" required />
            </div>
            <button className="buttonForPostForm">Create new Post</button>
        </form>
    </section>
}

export default AddNewPostAction