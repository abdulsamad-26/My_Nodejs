import React, { useState } from 'react'
import styles from "./SignUp.module.css"
import { auth } from "../../../configuration/firebase";
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { toast, ToastContainer } from "react-toastify";
import { Link } from 'react-router-dom';


const INITIAL_FORM_STATE = {
    userName: '',
    password: "",
    checkbox: ""
};
function SignUp() {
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
            await createUserWithEmailAndPassword(auth, formData.userName, formData.password);
            toast.success('Form Submitted Successfully!', {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                // transition: Bounce,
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
                    <h1 className={styles.heading}>SignUp</h1>
                    <p className={styles.para1}>Please create your account</p>
                </div>
                <div className={styles.inp}>
                    <input className={styles.inpStyle} onChange={handleChange} value={formData.userName} type="text" name="userName" id="" placeholder='User Name' />
                    <input className={styles.inpStyle} onChange={handleChange} value={formData.password} type="password" name="password" id="" placeholder='Password' />
                </div>
                <div className={styles.check}>
                    <label htmlFor="checkbox"><input className={styles.checkbox} onChange={handleChange} id="checkbox" type="checkbox" name="checkbox" />
                        Remember me</label>
                </div>
                <div>
                    <button onClick={handleChange} className={styles.btn}>SignUp</button>
                </div>
                <div className={styles.info}>
                    <p>If you don't know? <Link to='/'><b>Login</b> {' or '}</Link> <a href="https://support.google.com/assistant/answer/7564257?hl=en&co=GENIE.Platform%3DAndroid"><b>Help</b></a></p>
                </div> 

            </form>

            <div>
                <ToastContainer></ToastContainer>
            </div>
        </div>
    )
}

export default SignUp