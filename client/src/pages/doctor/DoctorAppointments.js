import React, { useState, useEffect } from 'react';
import Layout from './../../components/Layout';
import { message, Table } from 'antd';
import axios from 'axios';
import moment from 'moment';

const DoctorAppointments = () => {

    const [appointments, setAppointments] = useState([])

    const getAppointments = async () => {
        try {
            const res = await axios.get('/api/v1/doctor/doctor-appointments', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })

            if (res.data.success) {
                setAppointments(res.data.data)
                setAppointments(Array.isArray(res.data.data) ? res.data.data : []);
            }

            console.log(res.data.data)


        } catch (error) {

            console.log(error)
            message.error('Failed to load appointments')
            setAppointments([]);
        }
    }

    useEffect(() => {
        getAppointments()

    }, [])

    const handleStatus = async (record, status) => {
        try {
            const res = await axios.post('/api/v1/doctor/update-appointment-status', { appointmentId: record._id, status }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            if (res.data.success) {
                message.success(res.data.message)
                getAppointments()
            }

        } catch (error) {
            console.log(error)
            message.error('Something went wrong')
        }
    }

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
            dataIndex: 'time',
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
        {
            title: 'Actions',
            dataIndex: 'actions',
            render: (text, record) => (
                <div className='d-flex'>
                    {record.status === "pending" && (
                        <div className='d-flex'>
                            <button className='btn btn-success' onClick={() => handleStatus(record, "approved")}>Approve</button>
                            <button className='btn btn-danger ms-2' onClick={() => handleStatus(record, "rejected")}>Reject</button>
                        </div>
                    )}
                </div>
            )
        }
    ]

    return (
        <Layout>
            <h4 className='text-center text-light'>
                Appointment list
            </h4>
            <hr></hr>
            <Table columns={columns} dataSource={appointments} />
        </Layout>
    )
}

export default DoctorAppointments



/*
const DoctorAppointments = () => {
    const [appointments, setAppointments] = useState([]);

    const getAppointments = async () => {
        try {
            const res = await axios.get('/api/v1/doctor/doctor-appointments', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            console.log(res.data);

            if (res.data.success) {
                setAppointments(Array.isArray(res.data.data) ? res.data.data : []);
            } else {
                message.error(res.data.message);
            }
        } catch (error) {
            console.log(error);
            message.error('Failed to load appointments');
            setAppointments([]);
        }
    };

    useEffect(() => {
        getAppointments()
        //eslint-disable-next-line
    }, []);

    const handleStatus = async (record, status) => {
        try {
            const res = await axios.post('/api/v1/doctor/update-appointment-status',
                { appointmentId: record._id, status },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );
            if (res.data.success) {
                message.success(res.data.message);
                getAppointments();
            } else {
                message.error(res.data.message);
            }
        } catch (error) {
            console.log(error);
            message.error('Something went wrong');
        }
    };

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
                    {moment(record.date, 'YYYY-MM-DD').format('DD-MM-YYYY')}
                </span>
            )
        },
        {
            title: 'Time',
            dataIndex: 'time',
            render: (text, record) => (
                <span>
                    {moment(record.time, 'HH:mm').format('HH:mm')}
                </span>
            )
        },
        {
            title: 'Status',
            dataIndex: 'status',
        },
        {
            title: 'Actions',
            dataIndex: 'actions',
            render: (text, record) => (
                <div className='d-flex'>
                    {record.status === "pending" && (
                        <div className='d-flex'>
                            <button className='btn btn-success' onClick={() => { handleStatus(record, 'approved') }}>Approve</button>&nbsp;
                            <button className='btn btn-danger ms-2' onClick={() => { handleStatus(record, 'rejected') }}>Reject</button>
                        </div>
                    )}
                </div>
            )
        }
    ];

    return (
        <Layout>
            <h4 className='text-center text-light'>
                Appointment list
            </h4>
            <hr />
            <Table columns={columns} dataSource={appointments} />
        </Layout>
    );
};

export default DoctorAppointments;*/


