import React from 'react'
import Paragraph from 'antd/es/typography/Paragraph'
import { Col, Row } from 'antd'






const Footer = () => {
    const year=new Date().getFullYear()
    return (
        <footer className='bg-primary m-0 '>
            <div className="container">
                <Row>
                    <Col span={24}>
                        <Paragraph className='text-center text-white py-2'>&copy; {year} All rights are reserved.</Paragraph>
                    </Col>
                </Row>
            </div>
        </footer>
    )
}

export default Footer