import React, { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { extraChangePhone, extraUpdateSomeData, getAllUserSelector, type EditUser, type User } from "./UserSlice"
import  EditIcon  from "@mui/icons-material/EditOutlined"
import {useForm, FormProvider, useFormContext, type Field, useWatch} from 'react-hook-form'
import { useRef } from "react"
import { useGetProfileImageMutation } from "./UserEndpoints"

export type MainCont = Omit<EditUser, 'id'>
export type LeftDownCon = Required<Pick<User, 'hobby' | 'about'>> & {age: string}

export type MainContent = Required<Omit<EditUser, 'image' | 'id'> & {image: string | File}>

export type MainConServer = Omit<EditUser, 'id'>

export type MainMainContent = Record<'image' | 'login' | 'email', unknown> 

export type LeftDownCont = Pick<User, 'hobby' | 'about' | 'age'>


export const MainProfilePage = () => {

    console.log('hello');
    
    return <>
    <MainContainer/>
    <LeftUpContainer/>
    <LeftDonwContainer/>
    </>
}

/// useWatch rerender every time we change. Only for dinamic fields, for example, unique login or email, for statci value or value that dont
/// sycnc with some value this useles

/// the same and formState, because he work with all form if we work with this tool this means all fields that use it change the same way

/// you can see the difference between mainContainer and LeftDownContainer i use in main because login and email should unique


        // const defaultData = methods.formState.defaultValues as MainContent
        // const data: Partial<MainContent> = {};

        // (Object.keys(currentData) as (keyof MainContent)[]).forEach((key) => {
        // const value = currentData[key];
        // if (value !== defaultData[key]) {
        //     if (key === 'email' || key === 'login') {
        //         data[key] = value as string
        //     } else {
        //         data[key] = value as string | File
        //     }
        // }
        // });


//         const temp: Record<keyof MainContent, unknown> = {};

// (Object.keys(currentData) as (keyof MainContent)[]).forEach((key) => {
//   if (currentData[key] !== defaultData[key]) {
//     temp[key] = currentData[key];
//   }
// });

// const data = temp as Partial<MainContent>;


export const  MainContainer = () => {
    const currentAuth = useAppSelector(state => state.auth.id)
    const currentAuthUser = useAppSelector(state => getAllUserSelector.selectById(state, currentAuth!))
    const dispatch = useAppDispatch()
    const [loadImage] = useGetProfileImageMutation()


    const methods = useForm<MainContent>({
        defaultValues: {
            image: currentAuthUser?.image || '',
            login: currentAuthUser?.login || '',
            email: currentAuthUser?.email || ''
        }
    })

    useEffect(() => {
        if (currentAuthUser) {
            methods.reset({
                login: currentAuthUser?.login,
                email: currentAuthUser?.email,
                image: currentAuthUser?.image
        })
        }
    }, [currentAuthUser?.login, currentAuthUser?.image, currentAuthUser?.email])

    const handleSubmit = async (currentData: MainContent) => {

        const defaultData = methods.formState.defaultValues as MainContent

        const data = {} as Partial<MainContent>

        (Object.keys(currentData) as (keyof MainContent)[]).forEach((key) => {
            const value = currentData[key]
            if (value !== defaultData[key]) {
                if (key === 'email' || key === 'login') {
                    data[key] = value as string
                } else if (key === 'image') {
                    data[key] = value as string | File
                }
            }
        })
        
        const dataServer: Partial<MainConServer> = {}

        if (typeof data.login === 'string') {
            dataServer.login = data.login
        }
        if (typeof data.email === 'string') {
            dataServer.email = data.email
        }

        if (data.image && data.image instanceof File) {
            try {
                const response = await loadImage(data.image).unwrap()
                dataServer.image = response.path
            } catch (error) {
                console.log(error);
                return;
            }
        }

        if (Object.keys(data).length > 0) {
            console.log('hello');
            
            dispatch(extraUpdateSomeData({userId: currentAuthUser.id, data: dataServer}))
        }
    }

    
    return <FormProvider {...methods}>
            <form className="MainFormPage" onSubmit={methods.handleSubmit(handleSubmit)}>
                <MainImageField/>
                <MainEmailOrLoginField label="login"/>
                <MainEmailOrLoginField label='email'/>
            </form>
        </FormProvider>
}

///second image jsut change for change image, grey user logo

// export const  MainContainer = () => {
//     const currentAuth = useAppSelector(state => state.auth.id)
    
//     const currentAuthUser = useAppSelector(state => getAllUserSelector.selectById(state, currentAuth!))
    
//     const dispatch = useAppDispatch()
//     const [loadImage] = useGetProfileImageMutation()
//     // const [file, setFile] = useState<File | null>(null)


//     const methods = useForm<MainCont>({
//         defaultValues: {
//             image: currentAuthUser?.image || '',
//             login: currentAuthUser?.login || '',
//             email: currentAuthUser?.email || ''
//         }
//     })

//     useEffect(() => {
//         if (currentAuthUser) {
//             methods.reset({
//                 login: currentAuthUser?.login,
//                 email: currentAuthUser?.email,
//                 image: currentAuthUser?.image,
//         })
//         }
//     }, [currentAuthUser?.login, currentAuthUser?.image, currentAuthUser?.email])

//     const defaultValue = methods.formState.defaultValues as MainContent

//     const handleSubmit = async (currentData: MainContent) => {

//         const defaultData = methods.formState.defaultValues as MainContent
//         const data: Partial<MainContent> = {};

//         (Object.keys(currentData) as (keyof MainContent)[]).forEach((key) => {
//         const value = currentData[key];
//         if (value !== defaultData[key]) {
//             if (key === 'email' || key === 'login') {
//                 data[key] = value as string
//             } else {
//                 data[key] = value as string | File
//             }
//         }
//         });


//         const defaultData = methods.formState.defaultValues as MainCont
        


//         const data = Object.keys(currentData).reduce((acc, key) => {
//             if (currentData[key as keyof MainCont] !== defaultData[key as keyof MainCont]) {
//                 acc[key as keyof MainCont] = currentData[key as keyof MainCont]
//             }
//             return acc
//         }, {} as MainCont)
 
//         if (data.image) {
//             try {
//                 const response = await loadImage(data.image as File).unwrap()
//                 data.image = response.path
//             } catch (error) {
//                 console.log(error);
//             }
//         }

//         if (Object.keys(data).length > 0) {
//             console.log('hello');

//             dispatch(extraUpdateSomeData({userId: currentAuthUser.id, data: {...data, image: data.image as string}}))
//         }
//     }

    
//     return <FormProvider {...methods}>
//             <form className="MainFormPage" onSubmit={methods.handleSubmit(handleSubmit)}>
//                 <MainImageField/>
//                 <MainEmailOrLoginField label="login"/>
//                 <MainEmailOrLoginField label='email'/>
//             </form>
//         </FormProvider>
// }

export const MainImageField = () => {
    const currentAuth = useAppSelector(state => state.auth.id)
    const currentAuthUser = useAppSelector(state => getAllUserSelector.selectById(state, currentAuth!))
    const [currentPreview, setCurrentPreview] = useState<string | null>()
    const {setValue, formState} = useFormContext()
    

    useEffect(() => {
        if (formState.isSubmitSuccessful) {
            setCurrentPreview(null)
        }
    }, [formState])

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setValue('image', e.target.files[0])
        }

        const readFile = new FileReader()
        readFile.onload = (ev) => setCurrentPreview(ev.target?.result as string)
        readFile.readAsDataURL(e.target.files![0])

        // or use setcurrentPreview(URL.createObjectURL(e.target.files![0])); via blob, the same but you can send to server and eork normally lieke with base64
    }

    const handleReturnToInitialImage = () => {
        setCurrentPreview(null)
    }

    let formContent: React.ReactNode = (
        <div className="main-image-container">
            <div className="image-conatainer">
                <div className="ProfileImage">
                    <label htmlFor="imageLabel">
                    <img src={currentPreview || `http://localhost:3000${currentAuthUser?.image}`} alt="profile image"/>
                    </label>
                    <input type='file' id="imageLabel" accept="image/*" onChange={handleChange} hidden  style={{display: 'none'}}/>
                </div>
                <div className="buttonsEdition">
                    {currentPreview && (
                    <>
                    <div className="primary-btn">
                        <button type="submit" className="changeImageButton">Save</button>
                    </div>
                    <div className="secondary-btn">
                        <button type="button" className="returnInImage" onClick={handleReturnToInitialImage}>Back</button>
                    </div>
                    </>
            )}
                </div>
            </div>
            <div className="name-user">
                <p>{currentAuthUser?.login}</p>
            </div>
        </div>
    )

    return <>
        {formContent}
    </>
}

// export const MainImageField: React.FC<MainPropsInput> = ({setFile}) => {
//     const currentAuth = useAppSelector(state => state.auth.id)
//     const currentAuthUser = useAppSelector(state => getAllUserSelector.selectById(state, currentAuth!))
//     const [currentPreview, setCurrentPreview] = useState<string | null>()

//     console.log(currentAuthUser?.image);
    

//     const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
//         if (e.target.files && e.target.files[0]) {
//             setFile(e.target.files[0])
//         }

//         const readFile = new FileReader()
//         readFile.onload = (ev) => setCurrentPreview(ev.target?.result as string)
//         readFile.readAsDataURL(e.target.files![0])

//         // or use setcurrentPreview(URL.createObjectURL(e.target.files![0])); via blob, the same but you can send to server and eork normally lieke with base64
//     }

//     const handleReturnToInitialImage = () => {
//         setCurrentPreview(null)
//     }

//     let formContent: React.ReactNode = (
//         <div className="main-image-container">
//             <div className="image-conatainer">
//                 <div className="ProfileImage">
//                     <label htmlFor="imageLabel">
//                     <img src={currentPreview || `http://localhost:3000${currentAuthUser?.image}`} alt="profile image"/>
//                     </label>
//                     <input type='file' id="imageLabel" accept="image/*" onChange={handleChange} hidden  style={{display: 'none'}}/>
//                 </div>
//                 <div className="buttonsEdition">
//                     {currentPreview && (
//                     <>
//                     <div className="primary-btn">
//                         <button type="submit" className="changeImageButton">Save</button>
//                     </div>
//                     <div className="secondary-btn">
//                         <button type="button" className="returnInImage" onClick={handleReturnToInitialImage}>Back</button>
//                     </div>
//                     </>
//             )}
//                 </div>
//             </div>
//             <div className="name-user">
//                 <p>{currentAuthUser?.login}</p>
//             </div>
//         </div>
//     )

//     return <>
//         {formContent}
//     </>
// }

export interface EmailOrLogin {
    label: string,
} 

export const MainEmailOrLoginField: React.FC<EmailOrLogin> = ({label}) => {
    const [edit, setEdit] = useState(false)
    const {register, formState} = useFormContext()

    const defValue = useWatch({name: label})

    useEffect(() => {
        if (formState.isSubmitSuccessful) {
            setEdit(false )
        }
    }, [formState.isSubmitSuccessful])  

    const formContent: React.ReactNode = (
        <div className="flex-main-container">
            <div className="main-left">
                <label htmlFor={label}>{label[0].toUpperCase() + label.slice(1)}:</label>
                {edit ? (<input  id={label} {...register(label)}/>)
                : (<span>{defValue}</span>)}
            </div>
            <div className="main-right">
                {edit && <button type = 'submit' className="dataChangeButton">Edit</button>}
                <EditIcon className="MainDataIncon" onClick = {() => {setEdit(!edit)}}/>
            </div>
        </div>
    )
    return <>  
    {formContent}
    </>
}

export const LeftUpContainer = () => {
    const currentAuth = useAppSelector(state => state.auth.id)
    const currentAuthUser = useAppSelector(state => getAllUserSelector.selectById(state, currentAuth!))
    const dispatch = useAppDispatch()
    const currentPhone = useRef<HTMLInputElement>(null)
    const [edit, setEdit] = useState(false)

    const handleButton = () => {
        if (!currentPhone.current) return 
        const value = currentPhone.current.value;
        console.log(value);
        

        if (currentAuthUser.phone === value) {
            setEdit(!edit)
        } else {
            dispatch(extraChangePhone({id: currentAuthUser.id, phone: value}))
            setEdit(!edit)
        }
    }


    let FieldContent: React.ReactNode = (
        <div className="flex-phone-container">
            <div className="left">
            <label htmlFor="phone">Phone:</label>
            {edit ? (<input ref={currentPhone} type="text" id="phone" name="phone" defaultValue={(currentAuthUser.phone ? currentAuthUser.phone : '')}/>)
            : (<span>{currentAuthUser?.phone ? currentAuthUser.phone : 'Write your phone there'}</span>)}
            </div>
            <div className="right">
                {edit && <button className="buttonPhoneChange" onClick={handleButton}>Edit</button>}
                <EditIcon className="PhoneEditIcon" onClick = {() => {setEdit(!edit)}}/>
            </div>
        </div>
    )
    return <div className="PhoneForm">
                {FieldContent}
    </div>
}

export const LeftDonwContainer = () => {
    const currentAuth = useAppSelector(state => state.auth.id)
    const dispatch = useAppDispatch()
    const currentAuthUser = useAppSelector(state => getAllUserSelector.selectById(state, currentAuth!))

    const methods = useForm<LeftDownCont>({
        defaultValues: {
            hobby: currentAuthUser?.hobby!,
            about: currentAuthUser?.about!,
            age: currentAuthUser?.age!
        }
    })    

    useEffect(() => {
        methods.reset({
            about: currentAuthUser?.about,
            age: currentAuthUser?.age,
            hobby: currentAuthUser?.hobby
        })
    }, [currentAuthUser?.about, currentAuthUser?.age, currentAuthUser?.hobby]) 

    const handleSubmitForm = (currentData: LeftDownCont) => {

        console.log(currentData);
        

        const defaultData = methods.formState.defaultValues as LeftDownCont

        const data = {} as Partial<LeftDownCont>
        
        (Object.keys(currentData) as (keyof LeftDownCont)[]).forEach((key) => {
            const value = currentData[key]
            if (value !== defaultData[key]) {
                if (key === 'hobby' || key === 'about') {
                    data[key] = value as string
                } else if (key === 'age'){
                    data[key] = value as number
                }
            }
        })
        
        if (Object.keys(data).length > 0) {
            dispatch(extraUpdateSomeData({userId: currentAuthUser.id, data: data}))
        }
    }

    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(handleSubmitForm)} className="PersonalDataForm">
            <FormLeftAgeInput label={'age'} value={currentAuthUser?.age ? currentAuthUser?.age : 0}/>
            <FormLeftDownInput label = {'about'} value={currentAuthUser?.about ? currentAuthUser?.about : ''}/>
            <FormLeftDownInput label = {'hobby'} value={currentAuthUser?.hobby ? currentAuthUser?.hobby : ''}/>
        </form>
    </FormProvider>
}

export interface PropsInput {
    label: string
    value: string
}

export const FormLeftDownInput: React.FC<PropsInput> = ({label, value}) => {
    const [edit, setEdit] = useState(false)
    const {register, formState} = useFormContext()
    console.log('rerender');


    useEffect(() => {
        if (formState.isSubmitSuccessful) {
            setEdit(false)
        }
    }, [formState.isSubmitSuccessful])

    const formContent: React.ReactNode = (
        <div className="flex-data-container">
            <div className="left">
                <label htmlFor={label}>{label[0].toUpperCase() + label.slice(1)}:</label>
                {edit ? (<input id={label} {...register(label, {required: false})}/>)
                : (<span>{value}</span>)}
            </div>
            <div className="right">
                {edit && <button type="submit" className="dataChangeButton">Edit</button>}
                <EditIcon className="DataIcon" onClick = {() => {setEdit(!edit)}}/>
            </div>
        </div>
    )

    return <>
        {formContent}
    </>
}

interface PropsAge {
    label: string,
    value: number
}

export const FormLeftAgeInput: React.FC<PropsAge> = ({label, value}) => {
    const [edit, setEdit] = useState(false)
    const {register, formState} = useFormContext()

    useEffect(() => {
        if (formState.isSubmitSuccessful) {
            setEdit(false)
        }
    }, [formState.isSubmitSuccessful])

    const formContent: React.ReactNode = (
        <div className="flex-data-container age">
            <div className="left">
                <label htmlFor={label}>{label[0].toUpperCase() + label.slice(1)}:</label>
                {edit ? (<input type="number" id={label} {...register(label, {min: 19, max: 99, required: false})}/>)
                : (<span>{value}</span>)}
            </div>
            <div className="right">
                {edit && <button type="submit" className="dataChangeButton">Edit</button>}
                <EditIcon className="DataIcon" onClick = {() => {setEdit(!edit)}}/>
            </div>
        </div>
    )


    return <>  
    {formContent}
    </>
}


export default MainProfilePage