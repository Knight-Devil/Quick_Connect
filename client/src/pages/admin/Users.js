import React, { useState, useEffect } from 'react'
import Layout from './../../components/Layout'
import axios from 'axios'
import { Table } from 'antd'
const Users = () => {

    const [users, setuser] = useState([])

    // get user funtion and then call it in the getuser function...
    const getUsers = async () => {
        try {
            const res = await axios.get('/api/v1/admin/getAllUsers', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })

            if (res.data.success) {
                // data is the object we created in adminCtrl which we passed if success:true... 
                setuser(res.data.data)
            }
            else {

            }

        } catch (error) {
            console.log(error)

        }
    }

    useEffect(() => {
        getUsers()
    }, [])

    // displaying users using antd tables..
    const columns = [
        {
            title: "Name",
            dataIndex: "name"
        },
        {
            title: "Email",
            dataIndex: "email"
        },
        {
            title: "Doctor",
            dataIndex: "isDoctor",
            render: (text, record) => (
                <span>{record.isDoctor ? 'Yes' : 'No'}</span>
            )
        },
        {
            title: "Actions",
            dataIndex: "actions",
            render: (text, record) => (
                <div className='d-flex'>
                    <button className='btn btn-danger'>Block</button>
                </div>
            )
        },
    ]
    // columns variable that we created above is being returned via the Table imported from antd...

    return (
        <Layout>
            <h4 className='text-center text-light'>All Users</h4>

            <Table columns={columns} dataSource={users} />
        </Layout>
    )
}

export default Users