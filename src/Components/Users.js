import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Users = () => {
const [Users, SetUsers] = useState([])
useEffect(() => {
axios.get(`https://jsonplaceholder.typicode.com/users`)
.then((res) => {
    
    SetUsers(res.data)

})
.catch((err) => {
    console.log(err)
})
})
return (
    <div className=' container p-5'>
        <h2>users : {Users.length}</h2>
        <table className='table table-bordered'>
            <thead>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Company</th>
            </thead>
            <tbody>
                {
                    Users.map((user,index) => {
                        return (
                        <tr>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>{user.address.city}</td>
                            <td>{user.company.name}</td>
                        </tr>
                    )
                    })
                }
            </tbody>
        </table>
    </div>
)

}
export default Users