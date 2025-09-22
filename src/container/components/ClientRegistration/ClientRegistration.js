import React, { useEffect } from 'react'
import { Button, Col, Container, Dropdown, Form, Row, Stack } from 'react-bootstrap'
import './ClientRegistration.scss';
import { useFormik } from 'formik';
import * as Yup from 'yup'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

export default function ClientRegistration(){
    const clientRegSlice = useSelector((state)=> state.clientRegSlice)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const formik = useFormik({
        initialValues: {
            clientName: "",
            dob: "",
            gender: "",
            phone: null,
            email: "",
            address: ""
        },
        validationSchema: Yup.object().shape({
            clientName: Yup.string().min(3).required("Client Name Required"),
            dob:  Yup.string().min(3).required("Date of Birth Required"),
            gender:  Yup.string().min(3).required("Gender Required"),
            phone:  Yup.number().integer("invalid mobile number").required("Phone Number Required"),
            email:  Yup.string().email("Invalid Email").required("Email Required"),
            address: Yup.string().min(5).required("Address Required")
        }),
        onSubmit: (values)=>{
            console.log("values submitted",values)
            dispatch({type:"FETCH_CLIENT_INFO_INITIAL_DATA_LOAD", payload: values})
        }
    })
    console.log(formik.errors)

    useEffect(()=>{
        if(clientRegSlice?.clientRegistrationSuccess){
            console.log("navigating")
            navigate('/clientInfo')
        }
    },[clientRegSlice])
    return(
        <Stack className='clientRegMain'>
            <Stack className='clientRegContainer'>
                <Container className='clientRegHeader'>
                    <Row>   
                        <Stack className='headerDiv'>
                            <h1 className="headerText">Client Registration Form</h1>
                        </Stack>
                    </Row>
                </Container>
                <Container className='clientRegFormContainer'>
                    <Form className='clientRegForm'>
                        <Form.Group as={Row}  className="m-3">
                            <Form.Label column sm={6} className='clientRegFormLabel'>Client Name</Form.Label>
                            <Col sm={6}>
                                <Form.Control sm={6} type="text" name='clientName' className='clientRegInput' onChange={formik.handleChange} isInvalid={formik.touched.clientName ? formik.errors.clientName : false}/>
                                <Form.Control.Feedback type='invalid'>{formik.errors.clientName}</Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row}  className="m-3">
                            <Form.Label column sm={6} className='clientRegFormLabel'>Date of Birth</Form.Label>
                            <Col sm={6}>
                                <Form.Control sm={6} type="date" name='dob' className='clientRegInput' onChange={formik.handleChange} isInvalid={formik.touched.dob ? formik.errors.dob : false}/>
                                <Form.Control.Feedback type='invalid'>{formik.errors.dob}</Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row}  className="m-3">
                            <Form.Label column sm={6} className='clientRegFormLabel'>Gender</Form.Label>
                            <Col sm={6}>
                                <Form.Group>
                                    <Form.Select sm={6} name="gender" className='clientRegInput' value={formik.values.gender}  onChange={formik.handleChange} isInvalid={formik.touched.gender ? formik.errors.gender : false}>
                                        <option value="">Please Select a value</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </Form.Select>
                                    <Form.Control.Feedback>{formik.errors.gender}</Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row}  className="m-3">
                            <Form.Label column sm={6} className='clientRegFormLabel'>Phone Number</Form.Label>
                            <Col sm={6}>
                                <Form.Control type="text" name='phone' className='clientRegInput' onChange={formik.handleChange} isInvalid={formik.touched.phone ? formik.errors.phone : false}/>
                                <Form.Control.Feedback type='invalid'>{formik.errors.phone}</Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row}  className="m-3">
                            <Form.Label column sm={6} className='clientRegFormLabel'>Email </Form.Label>
                            <Col sm={6}>
                                <Form.Control type="email" name='email' className='clientRegInput' onChange={formik.handleChange} isInvalid={formik.touched.email ? formik.errors.email : false}/>
                                <Form.Control.Feedback type='invalid'>{formik.errors.email}</Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row}  className="m-3">
                            <Form.Label column sm={6} className='clientRegFormLabel'>Address </Form.Label>
                            <Col sm={6}>
                            <Form.Control type="textarea" name='address' className='clientRegInput' onChange={formik.handleChange} isInvalid={formik.touched.address ? formik.errors.address : false}/>
                                <Form.Control.Feedback type='invalid'>{formik.errors.address}</Form.Control.Feedback>
                            </Col>
                        </Form.Group>
                        <Form.Group>
                            <Stack direction='horizontal' gap={3} className='buttonPanel'>
                                <Button onClick={formik.handleSubmit} type="submit">Submit</Button>
                                <Button onClick={formik.handleReset}>Reset</Button>
                            </Stack>
                        </Form.Group>
                    </Form>
                </Container>
            </Stack>
        </Stack>
    )
}


