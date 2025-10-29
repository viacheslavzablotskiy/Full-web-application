import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useMatch } from 'react-router-dom'
import { SideBar } from './features/headersOfSite/Navbar'
import LoginPage from './features/auth/LoginPage'
import SignUpPage from './features/auth/SignUpPage'
import PostList from './features/posts/PostList'
import { useLazyGetAllpostsQuery } from './features/posts/PostEndpoints'
import { useGetAllUsersQuery } from './app/apiSlice'
import React, {useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from './app/hooks'
import { clearPosts, postsSelector, setAllPost } from './features/posts/PostSlice'
import { setAllUsers } from './features/users/UserSlice'
import { useLazyGetAllCommentsQuery } from './features/comments/CommetnsEndpoints'
import { clearComments, setAllComments } from './features/comments/CommentSlice'
import AddNewPostAction from './features/posts/createNewPost'
import UpdatePostPage from './features/posts/updatePostPage'
import SinglePost from './features/posts/SinglePost'
import AddNewComment from './features/comments/AddNewComment'
import UpdateComment from './features/comments/UpdateComments'
import { getAllCommentsSelector } from './features/comments/CommentSlice'
import MainProfilePage from './features/users/MainProfilePage'
import AppearenceProfilePage from './features/users/ProfilePageUser'
import SettingsPage from './features/settings/SettingsPage'

export const ProtectedRoute =  ({children} : {children: React.ReactNode}) => {
  const currentAuthUser = useAppSelector(state => state.auth.id)
    if (currentAuthUser) {
      children
    } else {
      return <Navigate to='/' replace></Navigate>
    }
  }



export const LayoutFunction = ({children} : {children: React.ReactNode}) => {
  const currentAuthUser = useAppSelector(state => state.auth.id)
  const [collapse, setCollapse] =  useState(true);
  const location = useLocation()

  const listOfPaths: Record<string, string> = {
    '/auth/login': 'layout-guest',
    '/auth/signup': 'layout-register',
    '/posts': 'layout-posts',
    '/myProfile': 'layout-profile',
    '/settings' : 'layout-settings',
    '/createPost' : 'layout-create-post'
  }


  const isSinglePost = useMatch('/singePost/:postId')
  const isSingleProfile = useMatch('/profile/:profileId')

  let layoutClassName = listOfPaths[location.pathname]

  if (isSinglePost) {
    layoutClassName = 'layout-single-post'
  }

  if (isSingleProfile) {
    layoutClassName = 'layout-single-profile'
  }
  
  console.log(layoutClassName);
  
  return  (
    <div className={layoutClassName} style={{'--sidebar-width': collapse ? '200px' : '300px'} as React.CSSProperties}>
      {currentAuthUser && (layoutClassName !== 'layout-guest' && layoutClassName !== 'layout-register') &&
        <SideBar collapsed={collapse} setCollapsed = {setCollapse}/>
      }
      <div className='MainContent'>{children}</div>
    </div>
  )
}

function App() {
  const dispatch = useAppDispatch()
  const currentAuthUser = useAppSelector(state => state.auth.id)
  const [triggerPost] = useLazyGetAllpostsQuery()
  const {data: users, isSuccess: usersLoaded} = useGetAllUsersQuery()
  const [triggerComment] = useLazyGetAllCommentsQuery()

  const postsStore = useAppSelector(state => postsSelector.selectAll(state))
  const commentsStore = useAppSelector(state => getAllCommentsSelector.selectAll(state));

  useEffect(() => {
      if (currentAuthUser && postsStore.length === 0) {
        
        triggerPost().unwrap().then((posts) => dispatch(setAllPost(posts))).catch((err) => {
          console.error('failed load posts', err)
        })
      } else if (!currentAuthUser && postsStore.length !== 0) {
        dispatch(clearPosts())
      }
  }, [triggerPost, currentAuthUser, dispatch])

  useEffect(() => {
      if (users && usersLoaded) {
        console.log('hello');
        
        dispatch(setAllUsers(users))
      }
  }, [users, usersLoaded, dispatch])

  useEffect(() => {
    if (currentAuthUser && commentsStore?.length === 0) {
      triggerComment().unwrap().then((comment) => dispatch(setAllComments(comment))).catch((err) => {
        console.error('failed load comments', err)})
    } else if (!currentAuthUser && commentsStore.length !== 0) {
      dispatch(clearComments())
    }
  }, [triggerComment, currentAuthUser, dispatch])
  
  return (
    <LayoutFunction>
          <Routes>
            <Route path='/' element={<Navigate to={'auth/login'} replace/>}></Route>
            <Route path='/auth/login' element={<LoginPage/>}></Route>
            <Route path='/auth/signup' element={<SignUpPage/>}></Route>
            <Route path='/posts' element={<PostList/>}></Route>
            <Route path='/createPost' element={<AddNewPostAction/>}></Route>
            <Route path= '/editPost/:postId' element = {<UpdatePostPage/>}></Route>
            <Route path='/singePost/:postId' element = {<SinglePost/>}></Route>
            <Route path='/profile/:profileId' element = {<AppearenceProfilePage/>}></Route>
            <Route path='/createComment/:postId' element={<AddNewComment/>}></Route>
            <Route path='/updateComment/:commentId' element={<UpdateComment/>}></Route>
            <Route path='/settings' element={<SettingsPage/>}></Route>
            <Route path='/myProfile' element={<MainProfilePage/>}></Route>
          </Routes>
    </LayoutFunction>
  )
}

export default App
