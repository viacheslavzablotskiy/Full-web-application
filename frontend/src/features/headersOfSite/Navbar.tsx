import { useLogoutUserMutation } from "../../app/apiSlice";
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { LogOutUser } from "../auth/AuthSlice";
import { useNavigate} from "react-router-dom";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import type { Post } from "../posts/PostSlice";
import EditIcon from '@mui/icons-material/EditOutlined';
import DeleteIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { extraRemoveCommetnById, getAllCommentsSelector, type Comment } from "../comments/CommentSlice";
import { extraRemoveCommentsMany } from "../comments/CommentSlice";
import { extraRemovePost } from "../posts/PostSlice";
import MoreVertTwoToneIcon from '@mui/icons-material/MoreVertTwoTone';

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


export interface SideBardPropse {
    collapsed: boolean,
    setCollapsed: React.Dispatch<React.SetStateAction<boolean>>
}


export const SideBar: React.FC<SideBardPropse> = ({collapsed, setCollapsed}) => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate()
    const [logoutUser] = useLogoutUserMutation()
    const [menuAcitve, setMenuAActive] = useState(false)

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
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${menuAcitve ? 'menuActive' : ''}`}
        >
        <header className="sidebar-header">
            <button className="toggler sidebar-toggler" onClick={() => setCollapsed(!collapsed)}>
                <span className="material-symbols-rounded">{collapsed ? <img src="https://www.svgrepo.com/show/532203/menu-alt-1.svg" alt="just_menu" width={'23px'} height={'23px'}></img>  : '<'}</span>
            </button>
        </header>
        <nav className="sidebar-nav">
        <ul style={{listStyleType: "none"}} className="nav-list primary-nav">
            <li className="nav-item">
                <Link to={'/posts'} className="LinksTheNavigation">
                <img src="https://www.svgrepo.com/show/512347/home-1391.svg" alt="User icon" width={'20px'} height={'20px'}/>
                <span className="nav-label">Home</span>
                </Link>
                <span className="nav-tools">Home</span>
            </li>
            <li className="nav-item">
                <Link to={'/createPost'} className="LinksTheNavigation">
                <img src="https://www.svgrepo.com/show/532810/folder.svg" alt="folder icon"  width={'20px'} height={'20px'}/>
                <span className="nav-label">New Post</span>
                </Link>
                <span className="nav-tools">New Post</span>
            </li>
            <li className="nav-item">
                <Link to={'/settings'} className="LinksTheNavigation">
                <img src="https://www.svgrepo.com/show/487772/settings.svg" alt="settings icon" width={'20px'} height={'20px'}/>
                <span className="nav-label">Settings</span>
                </Link>
                <span className="nav-tools">Settings</span>
            </li>
        </ul>
        <ul className="nav-list secondary-nav">
            <li className="nav-item">
                <Link to={'myProfile'} className='LinksTheNavigation'>
                <img src="https://www.svgrepo.com/show/512729/profile-round-1342.svg" alt="profileSvg" width={'20px'} height={'20px'}/>
                <span className="nav-label">Profile</span>
                </Link>
                <span className="nav-tools">Profile</span>
            </li>
            <li className="nav-item">
                <button onClick={buttonHandler} className="LinksTheNavigation">
                    <img src="https://www.svgrepo.com/show/347125/logout-box.svg" alt="Logout icon" width={'20px'} height={'20px'}/>
                    <span className="nav-label">Logout</span>
                </button>
                <span className="nav-tools">Logout</span>
            </li>
        </ul>
        </nav>
        </aside>
  );
}

interface SettingsPost  {
    post: Post
    currentUserAuth?: number
}

export const SettingsOfPost: React.FC<SettingsPost> = ({post}) => {
    const allComments = useAppSelector(state => getAllCommentsSelector.selectAll(state))
    const dispatch = useAppDispatch()

    const handleDeletePost = async () => {
            const allCommentsRelatedPost = allComments.filter(comments => comments.postId === post.id)
            
            const arrayWithIds = allCommentsRelatedPost.map(comment => comment.id)
    
            try {
                dispatch(extraRemoveCommentsMany({commentsIds: arrayWithIds}))
                dispatch(extraRemovePost({postId: post.id}))
            } catch (error) {
                console.log(error);
                
            }
        }


    let navContent: React.ReactNode = (
            <ul className="menuSettings">
            <li> <Link to={`editPost/${post?.id}`}>
            <EditIcon/>
            <p>Edit</p>
            </Link>
                </li>
            <li>
                <button className="DeleteButton" onClick={handleDeletePost}>
                <DeleteIcon/>
                <p>Delete</p>
                </button>
            </li>
            </ul>)

    return <>
    {navContent}
    </>
}


export const NavbarofThePost: React.FC<SettingsPost> = ({post, currentUserAuth}) => {
    const [openMenu, setOpenMenu] = useState(false)
    // const EditSvg: React.ReactNode = <img src="https://www.svgrepo.com/show/505697/menu-vertical.svg" alt="edit" className="IconEditPost" onClick={() => setOpenMenu(!openMenu)}/>

    const EditSvg: React.ReactNode = <MoreVertTwoToneIcon onClick = {() => setOpenMenu(!openMenu)} className="IconEditPost"/>

    return <div className='navbarAction settings-singlepost'>
        {post?.userId === currentUserAuth && EditSvg}
        <section className={`settings-post ${!openMenu ? 'hidden' : 'open'}`}>
                <SettingsOfPost post={post}/>
        </section>
    </div>
}

interface ProfileSvgIntr {
    name: string,
    image: string,
    userId: number
}

export const ProfileSvg: React.FC<ProfileSvgIntr> = ({name, image, userId}) => {
    const currentAuthUser = useAppSelector(state => state.auth.id)

    let linkToProfile: string = currentAuthUser === userId ? '/myProfile' : `/profile/${userId}`

    return <div className="navbarAction profilevg">
        <img src={`http://localhost:3000${image}`} alt="profile svg" className="ProfileImage"/>
        <Link to={linkToProfile}>{name}</Link>
    </div>
}

export interface SettingsCommentProcces {
    comment: Comment,
    setEdit: React.Dispatch<React.SetStateAction<boolean>>
}


export const SettingComment: React.FC<SettingsCommentProcces> = ({comment, setEdit}) => {
    const dispatch = useAppDispatch()


    const handleDeleteComment = () => {
        dispatch(extraRemoveCommetnById({commentId: comment.id}))
    }

    let navContent: React.ReactNode = (
            <ul className="menuSettings">
            <li> 
                <button className="EditingButton" onClick={() => setEdit(true)}>
                    <EditIcon/>
                    <p>Edit</p>
                </button>
            </li>
            <li>
                <button className="DeleteButton" onClick={handleDeleteComment}>
                <DeleteIcon/>
                <p>Delete</p>
                </button>
            </li>
            </ul>)

    return <>
    {navContent}
    </>
}


export interface SettingsComment {
    comment: Comment
    setEdit: React.Dispatch<React.SetStateAction<boolean>>
}

export const NavbarOftheComment: React.FC<SettingsComment> = ({comment, setEdit}) => {
    const currentAuthUser = useAppSelector(state => state.auth.id)
    const [openMenu, setOpenMenu] = useState(false);

    const EditSvg: React.ReactNode = <MoreVertTwoToneIcon onClick = {() => setOpenMenu(!openMenu)} className="IconEditPost"/>

    return <div className="settings-comment">
        {comment?.userId === currentAuthUser && EditSvg}
        <section className={`setComment ${!openMenu ? 'hidden': 'open'}`}>
            <SettingComment comment={comment} setEdit={setEdit}/>
        </section>
          </div>
}
export default Navbar

