import { Col, FloatingLabel, Form, Row, Stack, Tab, Tabs, Toast } from "react-bootstrap"
import InputGroup from "react-bootstrap/InputGroup"
import "./RegisterForm.css"
import axiosInstance from "../../utils/apiService"

export default function RegisterForm(){
    const handleRequest = async() => {
        const dataRes = axiosInstance.get("/api/url")
    }
    handleRequest()
    return(
        <div>
            Register Form
            <InputGroup>
                <InputGroup.Text>Hi</InputGroup.Text>
                <Form.Control placeholder="name" id="name" />
            </InputGroup>
            <InputGroup>
                <InputGroup.Text>https://example.com/users/</InputGroup.Text>
                <Form.Control placeholder="" />
                <InputGroup.Text>0.01</InputGroup.Text>
            </InputGroup>
            <br/>
            <FloatingLabel label="Email">
                <Form.Control type="email" placeholder="email address"/>
            </FloatingLabel>
            <iframe src="http://localhost:3000/registerform" width="300px" height="300px"></iframe>
            <Stack>
                <Form>
                    <Form.Group>
                        <Col> Radios </Col>
                        <Col> 
                            <Stack direction="vertical">
                                <Form.Group as={Row}>
                                    <Form.Check type="radio"/>
                                    <Form.Text>first radio</Form.Text>
                                </Form.Group>
                                <Form.Group>
                                    <Form.Check type="radio"/>
                                    <Form.Text>second radio</Form.Text>
                                </Form.Group>
                                <Form.Group>
                                    <Form.Check type="radio"/>
                                    <Form.Text>third radio</Form.Text>
                                </Form.Group>
                                <Form.Group>
                                    <Form.Check type="checkbox"/>
                                    <Form.Text>Remember me</Form.Text>
                                </Form.Group>
                            </Stack>
                        </Col>
                    </Form.Group>
                </Form>
            </Stack>
            <Stack>
                <Tabs>
                    <Tab eventKey="menu1" title="Menu 1">Menu 1</Tab>
                    <Tab eventKey="menu2" title="Menu 2">Menu 2</Tab>
                    <Tab eventKey="menu3"  title="Menu 3">Menu 3</Tab>
                    <Tab eventKey="menu4"  title="Menu 4">Menu 4</Tab>
                </Tabs>
            </Stack>
            <Stack>
                <Toast>
                    <Toast.Header>Title</Toast.Header>
                    <Toast.Body>Body</Toast.Body>
                </Toast>
            </Stack>
        </div>
    )
}