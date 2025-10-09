import { useLogoutUserMutation } from "../../app/apiSlice";
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { LogOutUser } from "../auth/AuthSlice";
import { useNavigate} from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";


const Navbar = () => {
    const currentAuthUser = useAppSelector(state => state.auth.login)
    const [logoutUser] = useLogoutUserMutation()
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)

    const buttonHandler = async () => {
        dispatch(LogOutUser())
        try {
            await logoutUser().unwrap()
            navigate('/auth/login')
        } catch(err) {
            console.log(err);
        }
    }


    return (
        <nav className="mainNav">
            <div className={`navContainer${currentAuthUser ? 'Auth' : 'UnAuth'}`}>
                <h1>{currentAuthUser ? `Welcome, ${currentAuthUser}` : 'Welcome to my site'}</h1>

                {
                    currentAuthUser && (
                        <>
                        <button className={`burger ${menuOpen ? ('active') : ('')}`}
                        onClick={() => {
                            setMenuOpen(!menuOpen)}}>☰</button>
                        { menuOpen && <div className={`navMenu ${menuOpen ? ('open') : ('')}`}>
                            <button onClick={buttonHandler}>Logout</button>
                            <Link to={'/profile'}>Profile</Link>
                            <Link to={'/settings'}>Settings</Link>
                            <Link to={'/createPost'}>New Post</Link>
                        </div>
                        }   
                        </>
                    )
                }
            </div>
        </nav>
    )
}


export default Navbar