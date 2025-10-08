import React from 'react';
import '../styles/Registerstyles.css';
import { Form, Input, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { showLoading, hideLoading } from "../redux/features/alertSlice"

const Register = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  // form handler arrow funtion definition
  // gets values entered by the user in the forms and then we'll handle these in the database
  const onfinishHandler = async (values) => {
    try {
      dispatch(showLoading())
      // now we are sending a network request using axios
      const res = await axios.post('/api/v1/user/register', values)
      dispatch(hideLoading())
      if (res.data.success) {
        message.success('Registered successfully')
        navigate('/login')
      }
      else {
        message.error(res.data.message)
      }
    }
    catch (error) {
      dispatch(hideLoading())
      console.log(error)
      message.error('Something went wrong')
    }
  };

  return (

    <>
      <div className='body'>
        <div className='center'>
          <Form onFinish={onfinishHandler}>
            <h3>Register Form</h3>
            <Form.Item label="Name" name="name" className='text-feild'>

              <Input type='text' required />
            </Form.Item>
            <Form.Item label="Email" name="email" className='text-feild'>

              <Input type='email' required />
            </Form.Item>
            <Form.Item label="Password" name="password" className='text-feild'>

              <Input type='password' required />
            </Form.Item>
            <Link to="/login" className='m-2'>Already user? Login here</Link>
            <button className='btn-primary' type="submit">Register</button>
          </Form>
        </div>
      </div>
    </>


  );
};

export default Register;