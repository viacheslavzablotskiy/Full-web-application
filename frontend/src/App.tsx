import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate, replace } from 'react-router-dom'
import Navbar from './features/headersOfSite/Navbar'
import LoginPage from './features/auth/LoginPage'
import SignUpPage from './features/auth/SignUpPage'
import PostList from './features/posts/PostList'
import { useLazyGetAllpostsQuery } from './features/posts/PostEndpoints'
import { useGetAllUsersQuery } from './app/apiSlice'
import React, {useEffect } from 'react'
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

export const ProtectedRoute =  ({children} : {children: React.ReactNode}) => {
  const currentAuthUser = useAppSelector(state => state.auth.id)
    if (currentAuthUser) {
      children
    } else {
      return <Navigate to='/' replace></Navigate>
    }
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
  
  return <Router>
    <div className='myApp'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Navigate to={'auth/login'} replace/>}></Route>
        <Route path='/auth/login' element={<LoginPage/>}></Route>
        <Route path='/auth/signup' element={<SignUpPage/>}></Route>
        <Route path='/posts' element={<PostList/>}></Route>
        <Route path='/createPost' element={<AddNewPostAction/>}></Route>
        <Route path= '/editPost/:postId' element = {<UpdatePostPage/>}></Route>
        <Route path='/singePost/:postId' element = {<SinglePost/>}></Route>
        <Route path='/createComment/:postId' element={<AddNewComment/>}></Route>
        <Route path='/updateComment/:commentId' element={<UpdateComment/>}></Route>
        {/* <Route path='/*' element = {
          <ProtectedRoute>
            <Routes>
              <Route path='/log' element = {}></Route>
            </Routes>
          </ProtectedRoute>
        }></Route> */}
      </Routes>
    </div>

  </Router>
}

export default App
