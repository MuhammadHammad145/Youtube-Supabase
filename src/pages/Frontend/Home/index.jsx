import React, { useState } from 'react';
import { Button, Col, Row, Image } from 'antd';
import Title from 'antd/es/typography/Title';
import Footer from '../../../components/Footer';
import Navbar from '../../../components/Header';
import { supabase } from '../../../config/supabase';
import { useAuthContext } from '../../../context/Auth';

const Front = () => {
  const [file, setFile] = useState(null);
  const { user,dispatch} = useAuthContext();

  const handleAdded = async () => {
    if (!file) return;

    const filename = `${user.id}/images/${Date.now()}/avatars`

    const { data, error } = await supabase
      .storage
      .from('avatars1')
      .upload(filename, file);

    if (error) {
      console.error('Upload error:', error);
      window.toastify('Upload failed', 'error');
    } else {
      console.log('Upload success:', data);
      console.log('filename', filename)
      window.toastify('Image uploaded successfully', 'success');

    }

    
    const url=`https://kkkephbahqlnepoppofi.supabase.co/storage/v1/object/public/avatars1/${filename}`
   
    createUpdate(url)

  
  }

  const createUpdate=async(url)=>{
    if (!user?.id) {
      window.toastify("User not logged in or ID missing", "error");
      return;
    }
    const { error } = await supabase.from('users').update({ postURL:url }).eq('id', user.id)
    if(error){
      window.toastify("Something went wrong by update user","error")
      console.log('update user error', error)
    }else{
      dispatch({type:"SET_PROFILE",payload:{user:{...user,postURL:url}}})
      window.toastify("User update successfully","success")
    }

  }

  

  return (
    <>
    <main>
    <Navbar/>
    <Row>
      <Col span={24}>
        <Title level={2} className='fw-light py-3 text-center'>
          This is home page of my React app
        </Title>
        <Title level={2} className='fw-light py-2 text-center'>
          First name: {user?.firstname}
        </Title>
        <Title level={2} className='fw-light py-2 text-center'>
          Last Name: {user?.lastname}
        </Title>
        <Title level={2} className='fw-light py-2 text-center'>
          Email: {user?.email}
        </Title>
        <Title level={2} className='fw-light py-2 text-center'>
          UID: {user?.id}
        </Title>

        <input
          type='file'
          className='form-control my-3'
          onChange={(e)=>setFile(e.target.files[0])}
        />
        <Image src={user.postURL} style={{width:50,height:50,objectFit:"cover"}} className='rounded-circle'/>
       
       

        <Button type='primary' onClick={handleAdded}>
          Upload file in storage
        </Button>
      </Col>
    </Row>
    </main>
    <Footer/>
    </>
  );
};

export default Front