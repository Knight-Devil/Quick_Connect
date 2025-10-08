import React, { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import axios from 'axios'
import moment from 'moment'
import { Table, message } from 'antd'




const Appointments = () => {

    const [appointments, setAppointments] = useState([])



    const getAppointments = async () => {
        try {
            const res = await axios.get('/api/v1/user/user-appointments', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })


            if (res.data.success) {
                setAppointments(Array.isArray(res.data.data) ? res.data.data : []);

            }

        } catch (error) {

            console.log(error)
            message.error('Failed to load appointments');
            setAppointments([]);
        }
    }

    useEffect(() => {
        getAppointments()
        //eslint-disable-next-line
    }, [])

    const columns = [
        {
            title: 'ID',
            dataIndex: '_id'
        },

        {
            title: 'Date',
            dataIndex: 'date',
            render: (text, record) => (
                <span>
                    {moment(record.date).format('DD-MM-YYYY')}
                </span>
            )
        },
        {
            title: 'Time',
            dataIndex: 'date',
            render: (text, record) => (
                <span>
                    {moment(record.time).format('HH:mm')}
                </span>
            )
        },
        {
            title: 'Status',
            dataIndex: 'status',
        },
    ]



    return (
        <Layout>
            <h3 className='text-center text-light'>Appointment list</h3>
            <hr></hr>
            <Table columns={columns} dataSource={appointments} />



        </Layout>
    )
}

export default Appointments