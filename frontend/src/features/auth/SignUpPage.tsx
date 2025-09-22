import { useNavigate } from "react-router-dom";
import { useCreateUserMutation } from "../../app/apiSlice"
import type React from "react";



interface AddNewUserFields extends HTMLFormControlsCollection {
    login: HTMLInputElement,
    email: HTMLInputElement,
    password: HTMLInputElement,
}



interface AddNewUser extends HTMLFormElement {
    readonly elements: AddNewUserFields
}



const SignUpPage = () =>  {
    const [createUser] = useCreateUserMutation();
    const navigate = useNavigate()


    const handleSubmit =  async (e: React.FormEvent<AddNewUser>) => {
        e.preventDefault()


        const {elements} = e.currentTarget;

        const login = elements.login.value;
        const email = elements.email.value;
        const password = elements.password.value;

        console.log({login, email, password});
        

        try {
            const result = await createUser({login: login, email: email, password: password}).unwrap()
            console.log(result);
            navigate('/auth/login')
        } catch(err) {
            console.log(err);
        }
    }

    const handleBackSignIn = () => {
        navigate('/auth/login')
    }


    return <section className="any-form">
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="login">Login</label>
                <input id="login" type="text" name='login' required/>
            </div>
            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" type="text" name='email' required/>
            </div>
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input id="password" type="text" name='password' required/>
            </div>
            <div className="form-action">
                <button type="submit" className="btn-primary">Sign Up</button>
                <button type="button" className="btn-secondary" onClick={handleBackSignIn}>Back</button>
            </div>
        </form>
    </section>
}


export default SignUpPage