import type React from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { extraCreateNewPost } from "./PostSlice"
import { useNavigate } from "react-router-dom"
import { useGetUrlImageMutation } from "./PostEndpoints"
import { useState, type ChangeEvent } from "react"
import PhotoSizeSelectActualIcon from '@mui/icons-material/PhotoSizeSelectActual';


export interface AddNewPostFields extends HTMLFormControlsCollection {
    title: HTMLInputElement,
    image: HTMLInputElement,
    description: HTMLTextAreaElement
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

            if (!currentAuthUser) return

            dispatch(extraCreateNewPost({
            title: title,
            description: description,
            image: response.path,
            userId: currentAuthUser 
            }))
            navigate('/posts')
        } catch(err) {
            console.log(err);
            
        }
    }


    return <section className="FormCreatePost">
        <form onSubmit={handleSubmit} className="FormPost">
            <div className="TitleSpace">
                <label htmlFor="title">Title</label><input type="text" id="title" name="title" required/>
            </div>
            <ImageInput/>
            <div className="descriptionSpace">
                <label htmlFor="description">Description</label><textarea id="description" name="description" required />
            </div>
            <div className="buttonPostContainer">
                <button className="buttonForPostForm">Create new Post</button>
            </div>
        </form>
    </section>
}


const ImageInput = () => {
    const [preview, setPreview] = useState<string | null>(null)


    const handleChangePreview = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return 
        const readerImage = new FileReader()
        readerImage.onload = (ev) => setPreview(ev.target?.result as string)
        readerImage.readAsDataURL(file) 
    }

    return <div className="imageSpace">
        <div className="ImageContainer">
        <label htmlFor="image">
            {preview ? <img src={preview} alt="select new image"/> : 
            <div className="initialStateImage">
                <PhotoSizeSelectActualIcon sx={{color: 'black'}} fontSize="large"/>
                <p>Select your picture</p>
            </div>}
        </label>
        <input type="file" id='image' name = 'image' hidden onChange={handleChangePreview}/>
        </div>
    </div>
}



export default AddNewPostAction