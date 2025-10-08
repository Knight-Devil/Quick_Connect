import React from 'react'
import Layout from '../components/Layout'
import { message, Tabs } from 'antd'
import { useSelector, useDispatch } from 'react-redux'
import { hideLoading, showLoading } from '../redux/features/alertSlice'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const Notification = () => {
    const { user } = useSelector(state => state.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleMarkAllRead = async () => {

        try {
            dispatch(showLoading())
            const res = await axios.post('/api/v1/user/get-all-notification', { userId: user._id }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            dispatch(hideLoading())
            if (res.data.success) {
                message.success(res.data.message)
            }
            else {
                message.error(res.data.message)
            }


        } catch (error) {
            dispatch(hideLoading())
            console.log(error)
            message.error("Something went wrong")
        }
    }

    // delete all read notifications...
    const handleDeleteAllRead = async () => {
        try {
            dispatch(showLoading())
            const res = await axios.post('/api/v1/user/delete-all-notification', { userId: user._id }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            dispatch(hideLoading())
            if (res.data.success) {
                message.success(res.data.message)
            }
            else {
                message.error(res.data.message)
            }


        } catch (error) {
            dispatch(hideLoading())
            console.log(error)
            message.error("Something went wrong")
        }
    }
    return (
        <Layout>
            <h4 className=' p-3 text-center text-light'>Notification Page</h4>
            <Tabs>
                <Tabs.TabPane tab="unRead" key={0}>
                    <div className='d-flex justify-content-end text-light' style={{ cursor: "pointer" }}>
                        <h5 className='p-2' onClick={handleMarkAllRead}>Mark all as read</h5>
                    </div>
                    {
                        user?.notification.map(notificationMsg => (
                            <div className='card' onClick={navigate(notificationMsg.onClickPath)} style={{ cursor: "pointer" }}>
                                <div className='card-text'>
                                    {notificationMsg.message}
                                </div>
                            </div>
                        ))
                    }
                </Tabs.TabPane>

                <Tabs.TabPane tab="Read" key={1}>
                    <div className='d-flex justify-content-end text-light' style={{ cursor: "pointer" }}>
                        <h5 className='p-2' onClick={handleDeleteAllRead}>Delete all</h5>
                    </div>
                    {
                        user?.seenNotification.map(notificationMsg => (
                            <div className='card' onClick={navigate(notificationMsg.onClickPath)} style={{ cursor: "pointer" }}>
                                <div className='card-text'>
                                    {notificationMsg.message}
                                </div>
                            </div>
                        ))
                    }
                </Tabs.TabPane>
            </Tabs>
        </Layout>
    )
}

export default Notification