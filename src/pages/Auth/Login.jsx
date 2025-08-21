import React, { useState } from 'react';
import { Col, Form, Input, Row, Button, message } from 'antd';
import Title from 'antd/es/typography/Title';
import { useAuthContext } from '../../context/Auth';
import { supabase } from '../../config/supabase';





const initialState = { email: "", password: "" }


const Login = () => {


    const { fetchData } = useAuthContext()



    const [state, setState] = useState(initialState)

    const [isProcessing, setIsProcessing] = useState(false)

    const handleChange = e => setState(s => ({ ...s, [e.target.name]: e.target.value }))

    const handleSubmit = async () => {
        const { email, password } = state

        setIsProcessing(true)
        let { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        })

        if(error){
            window.toastify("Please enter valid data","error")
            console.error('error', error)
            setIsProcessing(false)
        }else{

            const user=data?.user || data?.session?.user
            window.toastify("User login successfull","success")
            fetchData(user)
        }





    }





    return (
        <main className="auth p-3 p-md-4 p-lg-5">
            <div className="card p-3 p-md-4 p-lg-5">
                <Title level={3}>Register</Title>
                <Form layout='vertical'>
                    <Row gutter={16}>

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
                            <Button type='primary' htmlType='submit' size='large' block loading={isProcessing} onClick={handleSubmit}>Register</Button>
                        </Col>


                    </Row>
                </Form>
            </div>
        </main>

    )
}

export default Login