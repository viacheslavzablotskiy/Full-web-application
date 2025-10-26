import type React from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { extraUpdatePost, postsSelector } from "./PostSlice"
import { useNavigate, useParams } from "react-router-dom"
import { useGetUrlImageMutation } from "./PostEndpoints"



export interface UpdatePostFieds extends HTMLFormControlsCollection {
    title: HTMLInputElement,
    image: HTMLInputElement,
    description: HTMLInputElement
}

export interface UpdatePostForm extends HTMLFormElement {
    readonly elements: UpdatePostFieds
}


const UpdatePostPage = () => {
    const dispatch = useAppDispatch()
    const {postId} = useParams() 
    const navigate = useNavigate()
    const [uplaodImage] = useGetUrlImageMutation()
    const currrentPost = useAppSelector(state => postsSelector.selectById(state, Number(postId)))

    const handleSubmit = async (e: React.FormEvent<UpdatePostForm>) => {
        e.preventDefault()

        const {elements} = e.currentTarget

        const title = elements.title.value
        const description = elements.description.value
        const image = elements.image.files?.[0]

        try {
            let currentImage = currrentPost.image

            if (image) {
                const response = await uplaodImage(image).unwrap()
                currentImage = response.path
            }

            dispatch(extraUpdatePost({
            id: Number(postId),
            title: title,
            image: currentImage,
            description: description
        }))

            navigate('/posts')

        } catch (error) {
            console.log(error);
            
        }
    }


    return <section className="UpdatePostForm">
        <form onSubmit={handleSubmit} className="FormPost">
            <div>
                <label htmlFor="title">Title</label><input type="text" id="title" name="title" defaultValue={currrentPost ? currrentPost.title : ''} required/>
                </div>
            <div>
                {currrentPost && (
                    <div className="UpdateImagePage">
                        <img src={`http://localhost:3000/${currrentPost.image}`} alt="just image" />
                        <span>Select new photo or reamin current</span>
                    </div>
                )}
                <label htmlFor="image">Image</label><input type="file" id="image" name="image" />
            </div>
            <div>
                <label htmlFor="description">Description</label><textarea id="description" name="description" defaultValue={currrentPost ? currrentPost.description : 'l'} required />
            </div>
            <button className="buttonForPostForm">Edit</button>
        </form>
    </section>
}

export default UpdatePostPage