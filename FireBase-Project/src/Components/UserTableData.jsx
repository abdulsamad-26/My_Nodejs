import React, { useState, useEffect } from 'react'
import { ref, onValue } from "firebase/database"
import { database } from "../Config/firebase"
import styles from "./UserTableData.module.css"
import { ImBin2 } from "react-icons/im";

const UserTableData = () => {

    const [users, setUsers] = useState([]);
    const [loader, setLoader] = useState(true);

    useEffect(() => {
        const userRef = ref(database, "users");

        const unsubscribe = onValue(userRef, (snapshot) => {
            const data = snapshot.val();

            if (data) {
                const usersArray = Object.entries(data).map(([id, user]) => ({
                    id,
                    ...user,
                }));

                setUsers(usersArray);
            } else {
                setUsers([]);
            }


            setLoader(false);
        });



    }, []);


    const handleDelete = (id) => {
        users.splice(id, 1);
        setUsers([...users]);
    }

    return (
        <div className={styles.container}>

            {loader ? (
                <div className={styles.loader}></div>
            ) : (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>NAME</th>
                            <th>EMAIL</th>
                            <th>PASSWORD</th>
                            <th>AGE</th>
                            <th>GENDER</th>
                            <th>ID</th>
                            <th>DELETE</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((item,idx) => (
                            <tr>
                                <td>{item.username}</td>
                                <td>{item.phone}</td>
                                <td>{item.password}</td>
                                <td>{item.age}</td>
                                <td>{item.gender}</td>
                                <td>{item.id}</td>
                                <td className='styles.ogg'>{<ImBin2 onClick={() => handleDelete(idx)} />}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

        </div>
    )
}

export default UserTableData