import React, { useState } from 'react'
import styles from "./Signup.module.css";
import { push, ref } from "firebase/database";
import { database } from "../Config/firebase"

function Signup() {

    const [formData, setformData] = useState({
        username: "",
        email: "",
        password: "",
        age: "",
        tel: "",
        gender: "",
    });



    const handleInput = (e) => {
        setformData({
            ...formData,
            [e.target.name]: e.target.value
        })
    };

    const handleForm = async (e) => {
        e.preventDefault()

        try {
            console.log(formData)
            await push(ref(database, "users"), formData)

            alert("Sign Is Done");

            setformData({
                username: "",
                email: "",
                password: "",
                age: "",
                tel: "",
                gender: "",
            })
        } catch (error) {

            console.error("the error is", error)
        }
    }




    return (
        <div className={styles.container}>
            <form onSubmit={handleForm} className={styles.form}>
                <h1 className={styles.h1}>SignUp</h1>
                <input className={styles.input} type="text" placeholder='User Name' value={formData.username} name='username' required onChange={handleInput} />
                <input className={styles.input} type="email" placeholder='Email' value={formData.email} name='email' required onChange={handleInput} />
                <input className={styles.input} type="password" name="password" id="" value={formData.password} placeholder='Password' onChange={handleInput} />
                <input className={styles.input} type="Age" placeholder='Age' name='age' value={formData.age} required onChange={handleInput} />
                <input className={styles.input} type="tel" placeholder='Phone' name='tel' value={formData.tel} required onChange={handleInput} />
                <select onChange={handleInput} name="gender" value={formData.gender} className={styles.input}>
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
                <button className={styles.btn}>Submit</button>
            </form>
        </div>
    )
}

export default Signup