import { useParams } from "react-router-dom"
import { useAppSelector } from "../../app/hooks"
import { getAllUserSelector } from "./UserSlice"
import type React from "react"
import MailOutlineIcon from '@mui/icons-material/MailOutline';


// export interface User {
//     id: number,
//     login: string,
//     email: string,
//     password: string,
//     image: string,
//     phone?: string,
//     age?: number,
//     hobby?: string,
//     about?: string
// }



const AppearenceProfilePage = () => {
    const {profileId} = useParams()
    const currentProfileUser = useAppSelector(state => getAllUserSelector.selectById(state, Number(profileId)))

    
    return  <div className="mainPageProfile">
        <div className="previewSpace" style={{
            '--imagePhoto': `url(http://localhost:3000${currentProfileUser.image})`
        } as React.CSSProperties}>
            <img src={`http://localhost:3000${currentProfileUser.image}`} alt='Profile image' width={'100px'} height={'100px'}/>
        </div>
        <div className="otherInforamtion">
            <div className="MainInformation">
                <div className="nameProfile">
                    <h3>{currentProfileUser.login}</h3>
                </div>
                <div className="upC">
                    <MailOutlineIcon/>
                    <p>{currentProfileUser.email}</p>
                </div>
            </div>
            <div className="optionalInformation">
                <div className="phoneItem">
                    <p>Phone: {currentProfileUser.phone}</p>
                </div>
                <div className="ageItem">
                    <p>Age: {currentProfileUser.age}</p>
                </div>
                <div className="hobbyItem">
                    <p>Hobby: {currentProfileUser.hobby}</p>
                </div>
                <div className="aboutItem">
                    <p>About: {currentProfileUser.about}</p>
                </div>
            </div>
        </div>
    </div>
}


export default AppearenceProfilePage