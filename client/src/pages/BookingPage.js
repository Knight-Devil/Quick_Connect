import React, { useState, useEffect } from 'react'
import Layout from './../components/Layout'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { DatePicker, message, TimePicker } from 'antd'
import moment from 'moment'
import { useDispatch, useSelector } from 'react-redux'
import { hideLoading, showLoading } from '../redux/features/alertSlice'


const BookingPage = () => {
    const { user } = useSelector(state => state.user)
    const params = useParams()
    const [doctors, setdoctors] = useState([])
    const [date, setDate] = useState()
    const [time, setTime] = useState()
    const [isAvailable, setIsAvailable] = useState()
    const dispatch = useDispatch()
    // login user data
    const getUserData = async () => {
        try {

            const res = await axios.post('/api/v1/doctor/getDoctorDetails', {
                doctorId: params.doctorId
            }, {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token")
                }
            })

            if (res.data.success) {
                setdoctors(res.data.data)
            }

        } catch (error) {
            console.log(error)
        }
    }

    // =================booking function================
    const handleBooking = async () => {
        try {

            dispatch(showLoading())
            const res = await axios.post('/api/v1/user/book-appointment', {
                doctorId: params.doctorId,
                userId: user._id,
                doctorInfo: doctors,
                userInfo: user,
                date: date,
                time: time
            },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                })
            dispatch(hideLoading())
            if (res.data.success) {
                message.success(res.data.message)
            }

        } catch (error) {
            dispatch(hideLoading())
            console.log(error)
        }
    }
    // =================booking function================


    //=============booking availability function==========
    const handleAvailability = async () => {
        try {
            dispatch(showLoading())
            const res = await axios.post('/api/v1/user/booking-availability',
                {
                    doctorId: params.doctorId,
                    date,
                    time
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                })
            dispatch(hideLoading())
            if (res.data.success) {
                setIsAvailable(true)
                message.success(res.data.message)

            } else {

                message.error(res.data.message)
            }

        } catch (error) {
            dispatch(hideLoading())
            console.log(error)
        }
    }

    //=============booking availability function==========

    useEffect(() => {
        getUserData()
        //eslint-disable-next-line
    }, [])


    return (
        <Layout>
            <h2 className='text-center text-light'>Booking page</h2>
            <hr></hr>
            <div className='container p-2 ml-3'>
                {doctors && (
                    <div>
                        <h4 className='text-light'>Dr. {doctors.firstName} {doctors.lastName}</h4>
                        <h4 className='text-light'>Fees : {doctors.fees}</h4>
                        {/*<h4 className='text-light'>Clinic timings : {doctors.timings[0]} - {doctors.timings[1]}</h4>*/}
                        <div className='d-flex flex-column w-50'>
                            <DatePicker className='m-2' format="DD-MM-YYYY" onChange={(value) => {
                                setDate(moment(value).format("DD-MM-YYYY"))
                            }} />
                            <TimePicker className='m-2' format="HH:mm" onChange={(value) =>
                                setTime(moment(value).format("HH:mm"))
                            } />
                            <button className='btn btn-primary m-2' onClick={handleAvailability}>Check availability</button>

                            <button className='btn btn-primary m-2' onClick={handleBooking}>Book Now</button>

                        </div>
                    </div>
                )}
            </div>
        </Layout>
    )
}

export default BookingPage