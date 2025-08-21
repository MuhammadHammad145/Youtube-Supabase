import React, { useState } from 'react';
import { Col, Form, Input, Row, Button, message } from 'antd';
import Title from 'antd/es/typography/Title';
import { supabase } from '../../config/supabase';
import { useNavigate } from 'react-router-dom';



const initialState = { firstname: "", lastname: "", email: "", password: "", confirmPassword: "" }


const Register = () => {


    const navigate = useNavigate()



    const [state, setState] = useState(initialState)

    const [isProcessing, setIsProcessing] = useState(false)

    const handleChange = e => setState(s => ({ ...s, [e.target.name]: e.target.value }))

    const handleSubmit = async () => {
        setIsProcessing(true)
        const { firstname, lastname, email, password, confirmPassword } = state
        if (confirmPassword !== password) { return message.error("Your password is doesnt match") }
        const formData = { firstname, lastname, email, password, postURL: "" }
        let { data, error } = await supabase.auth.signUp({
            email,
            password
        })
        if (error) {
            window.toastify("Something went wrong well user registeration", "error")
            setIsProcessing(false)
        } else {
            window.toastify("User register successfully", "success")
        }
        const user = data?.user || data?.session?.user
        if (user) {
            createDataBase(formData, user)
        }
        navigate("/auth/login")


    }
    const createDataBase = async(formData, user) => {
        const { id } = user
        const userData = { ...formData, id }
        const { data, error } = await supabase
            .from('users')
            .insert([userData])
        if(error){
            window.toastify("Something went wrong well adding the user data","error")
            setIsProcessing(false)
        }else{
            window.toastify("User data adding successfully","success")
        }
        setIsProcessing(false)
    }




    return (
        <main className="auth p-3 p-md-4 p-lg-5">
            <div className="card p-3 p-md-4 p-lg-5">
                <Title level={3}>Register</Title>
                <Form layout='vertical'>
                    <Row gutter={16}>
                        <Col xs={24} lg={12}>
                            <Form.Item label="First Name" required>
                                <Input type='text' size='large' placeholder='Enter your First Name' name='firstname' onChange={handleChange} />
                            </Form.Item>
                        </Col>
                        <Col xs={24} lg={12}>
                            <Form.Item label="Last Name">
                                <Input type='text' name='lastname' size='large' placeholder='Enter your Last Name' onChange={handleChange} />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item label="Email" required>
                                <Input type='email' name='email' size='large' placeholder='Enter your Email' onChange={handleChange} />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item label="Password" required>
                                <Input.Password name='password' size='large' placeholder='Enter your Password' onChange={handleChange} />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item label="Confirm Password" required>
                                <Input.Password name='confirmPassword' size='large' placeholder='Enter your Confirm Password' onChange={handleChange} />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Button type='primary' htmlType='submit' size='large' block loading={isProcessing} onClick={handleSubmit}>Register</Button>
                        </Col>


                    </Row>
                </Form>
            </div>
        </main>

    )
}

export default Register