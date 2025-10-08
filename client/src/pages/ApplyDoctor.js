import React from 'react'
import Layout from '../components/Layout'
import { Col, Form, Input, Row, TimePicker, message } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { hideLoading, showLoading } from '../redux/features/alertSlice'
import axios from 'axios'
import moment from 'moment'
// antd supports max 24 columns in the grid format and bootstrap supports 12 columns...
const ApplyDoctor = () => {

    const { user } = useSelector(state => state.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const handleFinish = async (values) => {
        try {
            dispatch(showLoading())
            const res = await axios.post("/api/v1/user/apply-doctor", {
                ...values, userId: user._id, timings: [
                    moment(values.timings[0]).format('HH:mm'),
                    moment(values.timings[1]).format('HH:mm')
                ]
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            dispatch(hideLoading())

            if (res.data.success) {
                message.success(res.data.message)
                navigate('/')

            }
            else {
                message.error(res.data.message)
            }

        } catch (error) {
            dispatch(hideLoading())
            console.log(error)
            message.error('Something went wrong')
        }
    }

    return (
        <Layout>

            <h4 className='text-center text-light'>Doctor Application</h4>
            <hr></hr>
            <br></br>
            <Form layout='vertical' onFinish={handleFinish} className='m-3'>
                <h4 className='text-light'>Personal Details</h4>
                <hr></hr>
                <Row gutter={20}>

                    <Col xs={24} md={24} lg={8}>
                        <Form.Item label='First Name' name="firstName" required rules={[{ required: true }]}>
                            <Input type='text' placeholder='Name' />
                        </Form.Item>

                        <Form.Item label='Last Name' name="lastName" required rules={[{ required: true }]}>
                            <Input type='text' placeholder='Sirname' />
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={24} lg={8}>
                        <Form.Item label='Mobile no' name="phone" required rules={[{ required: true }]}>
                            <Input type='text' placeholder='Contact No.' />
                        </Form.Item>

                        <Form.Item label='Email' name="email" required rules={[{ required: true }]}>
                            <Input type='email' placeholder='Email Id' />
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={24} lg={8}>
                        <Form.Item label='Website' name="website">
                            <Input type='text' placeholder='Website' />
                        </Form.Item>

                        <Form.Item label='Address' name="Address" required rules={[{ required: true }]} >
                            <Input type='text' placeholder='Address of Clinic' />
                        </Form.Item>
                    </Col>
                </Row>

                <br></br>

                <h4 className='text-light'>Professional Details</h4>
                <hr></hr>
                <Row gutter={20}>
                    <Col xs={24} md={24} lg={12}>
                        <Form.Item label='Specialization' name="specialization" required rules={[{ required: true }]}>
                            <Input type='text' />
                        </Form.Item>

                        <Form.Item label='Experience' name="experience" required rules={[{ required: true }]}>
                            <Input type='text' />
                        </Form.Item>
                    </Col>

                    <Col xs={24} md={24} lg={12}>
                        <Form.Item label='Fees' name="fees" required rules={[{ required: true }]}>
                            <Input type='number' />
                        </Form.Item>

                        <Form.Item label='Timings' name="timings" required rules={[{ required: true }]}>
                            <TimePicker.RangePicker format="HH:mm" />
                        </Form.Item>
                    </Col>
                </Row>

                <div className='d-flex justify-content-center'>
                    <button className='btn-primary' type="submit">Submit</button>
                </div>

            </Form>

        </Layout >
    )
}

export default ApplyDoctor