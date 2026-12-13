import React, { useState } from 'react'
import styles from "./Login.module.css"
import { Link } from 'react-router-dom'
import { auth } from "../../../configuration/firebase";
import { signInWithEmailAndPassword } from 'firebase/auth';

const INITIAL_FORM_STATE = {
    userName: '',
    password: "",
    checkbox: ''
};

function Login() {

    const [formData, setFormData] = useState(INITIAL_FORM_STATE);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value
        }))
    }


    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            await signInWithEmailAndPassword(auth, formData.userName, formData.password);
            toast.success('Form Submitted Successfully!', {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                // transition: Bounce,1
            });

            console.log("Form has been submit", formData);

            setFormData(INITIAL_FORM_STATE);

        } catch (error) {
            console.error("Error occured!", error.message);
            alert("Error occured!", error.message);
        }


    }

    return (
        <div className={`${styles.mainLogin} bg-[url(/assets/sunset-mountains.jpg)] bg-cover bg-center bg-no-repeat`}>
            <form onSubmit={handleSubmit}>
                <div>
                    <h1 className={styles.heading}>Login</h1>
                    <p className={styles.para1}>Welcome back please login to your account</p>
                </div>
                <div className={styles.inp}>
                    <input className={styles.inpStyle} type="text" onChange={handleChange} value={formData.userName} name="userName" id="" placeholder='User Name' />
                    <input className={styles.inpStyle} type="password" onChange={handleChange} value={formData.password} name="password" id="" placeholder='Password' />
                </div>
                <div className={styles.check}>
                    <label htmlFor="checkbox"><input className={styles.checkboxx} onChange={handleChange} value={formData.checkbox} id="checkbox" type="checkbox" name="checkbox" />
                        Remember me</label>
                </div>
                <div>
                    <button className={styles.btn}>Login</button>
                </div>
                <div className={styles.info}>
                    <p>Don't have an account? <b><Link to='/signup'>Sign up</Link></b></p>
                </div>

            </form>
        </div>
    )
}

export default Login