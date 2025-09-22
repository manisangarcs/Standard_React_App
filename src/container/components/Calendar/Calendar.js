import {useState, useEffect} from 'react'
import { Button, Container, Stack,Row, Col, Dropdown } from 'react-bootstrap'
import meetingData from "./calendar_meeting.json"
import "./Calendar.scss"

export default function Calendar(){
    const clockArr = Array.from(Array(24),(x,i)=> i)
    const [weekArr, setWeekArr] = useState(Array(7))
    //12 AM to 11 PM
    console.log("Meeting schedule is ",meetingData)
    console.log("day time is ",clockArr)
    const date = new Date()
    const currentDate = date.getDate()
    const currentDay  = date.getDay()
    console.log("current date is ",date.getDay(),date.getDate())
    const handleWeekDateFill = ()=> {
        
        for(let i=0;i<weekArr.length;i++){
            console.log(typeof currentDate, typeof currentDay, typeof i)
            if(i < currentDay){
                weekArr[i] = (currentDate + i) - currentDay
            }
            else if( i === currentDay){
                weekArr[i] = currentDate
            }
            else if( i > currentDay){
                weekArr[i] = (currentDate + i) - currentDay
            }
        }
        setWeekArr(weekArr)
    }
    console.log('week arr is ',weekArr)
    useEffect(()=>{
        handleWeekDateFill()
    })
    return(
        <Stack className="calendarMain">
            <Container className="calendarHeader">
                <Row className="headerRow">
                    <Col>
                        <Stack direction='horizontal'>
                            <i className="material-icons">calendar_month</i>
                            <h1>Calendar</h1>
                        </Stack>
                    </Col>
                    <Col>
                        <Stack direction='horizontal' className="newMeetContainer">
                            <Button className="meetButton">{/*<span className="material-icons">video_camera_back</span>*/} Meet Now</Button>
                            <div>
                                <Button className='newMeetBtn'>+ New Meeting</Button>
                                <Button className='newMeetBtn'><span className="material-icons">arrow_downward</span></Button>
                            </div>
                        </Stack>
                    </Col>
                </Row>
                <Row className="calendarSecRow">
                    <Col>
                        <Stack className="monthTraverseContainer"direction='horizontal'>
                            <div className="monthTraverseDiv1">
                                <i className="material-icons">calendar_month</i>
                                <p>Today</p>
                            </div>
                            <div className="monthTraverseDiv2">
                                <Button variant="link" className="monthTraverseBtn1"><i className="material-icons">arrow_back</i></Button>
                                <Button variant="link" className="monthTraverseBtn2"><i className="material-icons">arrow_forward</i></Button>
                            </div>
                            <div  className="monthTraverseDiv3">
                                <select className="yearSelect">
                                    <option>January 2021</option>
                                    <option>January 2022</option>
                                </select>
                            </div>
                        </Stack>
                    </Col>
                    <Col>
                        <Stack direction='horizontal' className="weekContainer">
                            <i className="material-icons">calendar_month</i>
                            <select className="weekSelection">
                                <option>week</option>
                            </select>
                        </Stack>
                    </Col>
                </Row>
            </Container>
            <Container className='calendarTable'>
                <Stack>
                    <table className="mainTable">
                        <thead>
                            <tr>    
                                <td className="calendarCell timing" key='1'></td>
                                <td className="calendarCell" key='2'>{weekArr[0]}{"  "}Sun</td>
                                <td className="calendarCell" key='3'>{weekArr[1]}{"  "}Mon</td>
                                <td className="calendarCell" key='4'>{weekArr[2]}{"  "}Tue</td>
                                <td className="calendarCell" key='5'>{weekArr[3]}{"  "}Wed</td>
                                <td className="calendarCell" key='6'>{weekArr[4]}{"  "}Thu</td>
                                <td className="calendarCell" key='7'>{weekArr[5]}{"  "}Fri</td>
                                <td className="calendarCell" key='8'>{weekArr[6]}{"  "}Sat</td>
                            </tr>
                        </thead>
                        <tbody>
                            {clockArr.map((time,i)=>(
                                <tr key={i}>
                                    <td className="calendarCell" key={`sno${i}`}></td>
                                    <td className="calendarCell" key={`sun${i}`}></td>
                                    <td className="calendarCell"  key={`mon${i}`}>
                                        {/* <div className="meetingSlot">
                                            <div className="meetingSideBar"></div>
                                            <div className="meetingDetials">
                                                <p className="meetingTitle">Research Workshop</p>
                                                <div className="meetingOrgDetials">
                                                    <p className="meetingOrganizer">Laurence Gilbertson</p>
                                                     <span className="material-icons">autorenew</span> 
                                                </div>
                                            </div>
                                        </div>*/}
                                    </td>
                                    <td className="calendarCell" key={`tue${i}`}></td>
                                    <td className="calendarCell" key={`wed${i}`}></td>
                                    <td className="calendarCell" key={`thu${i}`}></td>
                                    <td className="calendarCell" key={`fri${i}`}></td>
                                    <td className="calendarCell" key={`sat${i}`}></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Stack>

            </Container>
        </Stack>
    )
}