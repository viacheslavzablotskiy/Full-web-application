import { useAppDispatch } from "../../app/hooks"
import {useLoginUserMutation } from "../../app/apiSlice"
import { useNavigate } from "react-router-dom";
import type React from "react";
import { LogInUser } from "./AuthSlice";


interface LoginPageFields extends HTMLFormControlsCollection {
    login: HTMLInputElement,
    email: HTMLInputElement,
    password: HTMLInputElement,
}


interface AddNewForm extends HTMLFormElement {
    readonly elements: LoginPageFields
}




const LoginPage = () => {
    const dispatch = useAppDispatch();
    const [loginUser] = useLoginUserMutation();
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent<AddNewForm>) => {
        e.preventDefault()


        const { elements } = e.currentTarget;

        const login = elements.login.value;
        const email = elements.email.value;
        const password = elements.password.value;

        try {
            const result = await loginUser({login: login, email: email, password: password}).unwrap()
            console.log(result);
            
            if (result) {
                dispatch(LogInUser({login: result.login, id: result.id}))
                navigate('/posts')
            }
        } catch(err) {
            console.log(err);
            
        }
    }

    const handleSignUp = () => {
        navigate('/auth/signup')
    }


    return <section className="any-form">
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="login">Login</label>
                <input id="login" type="text" name='login' required/>
            </div>
            <div  className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" type="text" name='email' required/>
            </div>
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input id="password" type="text" name='password' required/>
            </div>   
            <div className="form-action">
                <button type="submit" className="btn-primary">Sign In</button>
                <button type="button" className="btn-primary" onClick={handleSignUp}>Sign Up</button>
            </div>
        </form>
    </section>
}



export default LoginPage