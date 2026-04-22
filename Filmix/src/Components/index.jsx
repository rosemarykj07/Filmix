import React from "react";
import './index.css';
import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import pic1 from './strangerthings.jpg';
import pic2 from './open.webp'; 
import pic3 from './topgun.jpg';
import pic4 from './gosted.jpg';
import pic5 from './johnwick.jpeg';
import pic6 from './onepiece.jpg';
import pic7 from './jjk.jpg';
import pic8 from './solo.jpg';
import pic9 from './lock.png';
import pic10 from './spy.jpg';
const slide={
    width:"100%",
    height:"80vh"
};
const n={
    fontSize:"30px",
    textAlign:"center",
    marginLeft:"2px"
};
const m={
    textAlign:"center"
}
function IndexContents(){
    return(
        <>
            <div className="header">
                <div id="navbar">
                    <a href="/" className="hd">Filmix</a>
                    <input type="search" placeholder="Search here" className="txt" />
                    <a href="#" className="li">Home</a>
                    <a href="reg" className="li">Sign Up</a>
                    <a href="log" className="li">Sign In</a>
                    
                </div>
            </div>

            <div className="contnent">
                <div className="car">
                    <Carousel>
                        <Carousel.Item>
                            <img src={pic1} text="First slide" style={slide} />
                            <Carousel.Caption>
                            <h3>Stranger Things </h3>
                            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                            </Carousel.Caption>
                        </Carousel.Item>
                            <Carousel.Item>
                            <img src={pic2}  text="Second slide" style={slide} />
                            <Carousel.Caption>
                            <h3>Oppenheimer</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                            </Carousel.Caption>
                        </Carousel.Item>
                        <Carousel.Item>
                            <img src={pic3} text="Third slide" style={slide} />
                            <Carousel.Caption>
                            <h3>Top Gun Maverick</h3>
                            <p>
                                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                            </p>
                            </Carousel.Caption>
                        </Carousel.Item>
                    </Carousel>
                </div>
            </div> 

            
            <div id="card-container">
                <h1 style={{ color:"orange"}}>Action Moives you like</h1>
                <div className="card-row">
                    <div className="card"style={{backgroundColor:"white"}}>
                        <img src={pic1} alt="" />
                    <h1 style={n}>Stranger Things</h1>
                    <p style={m}>5 September 2023</p>
                    </div>
                    <div className="card"style={{backgroundColor:"white"}}>
                        <img src={pic2} alt="" />
                    <h1 style={n}>Oppenheimer</h1>
                    <p style={m}>5 September 2023</p>
                    </div>
                    <div className="card"style={{backgroundColor:"white"}}>
                        <img src={pic3} alt="" />
                    <h1 style={n}>Top Gun</h1>
                    <p style={m}>5 September 2023</p>
                    </div>
                    <div className="card"style={{backgroundColor:"white"}}>
                        <img src={pic4} alt="" />
                    <h1 style={n}>Gosted</h1>
                    <p style={m}>5 September 2023</p>
                    </div>
                    <div className="card"style={{backgroundColor:"white"}}>
                        <img src={pic5} alt="" />
                    <h1 style={n}>John Wick 4</h1>
                    <p style={m}>5 September 2023</p>
                    </div>
                </div>
            </div>


            <div id="card-container">
                <h1 style={{ color:"orange"}}>Trending Animes</h1>
                <div className="card-row">
                    <div className="card"style={{backgroundColor:"white"}}>
                        <img src={pic6} alt="" />
                    <h1 style={n}>One Piece</h1>
                    <p style={m}>Ongoing</p>
                    </div>
                    <div className="card" style={{backgroundColor:"white"}}>
                        <img src={pic7} alt="" />
                    <h1 style={n}>Jujustu Kaisen</h1>
                    <p style={m}>Finished</p>
                    </div>
                    <div className="card"style={{backgroundColor:"white"}}>
                        <img src={pic8} alt="" />
                    <h1 style={n}>Solo Leveling</h1>
                    <p style={m}>Finished</p>
                    </div>
                    <div className="card"style={{backgroundColor:"white"}}>
                        <img src={pic9} alt="" />
                    <h1 style={n}>Blue Lock</h1>
                    <p style={m}>Finished</p>
                    </div>
                    <div className="card"style={{backgroundColor:"white"}}>
                        <img src={pic10} alt="" />
                    <h1 style={n}>Spy X Family</h1>
                    <p style={m}>Finished</p>
                    </div>
                </div>
            </div>

            <Card.Body style={{ display: "flex", justifyContent: "space-between",backgroundColor:" #222",color:"orange" }}>
  
                <div style={{marginLeft:"70px", fontSize:"20px"}}>
                    <Card.Title style={{fontSize:"40px"}}>Get in Touch</Card.Title>
                    <Card.Text>
                        <p><FaMapMarkerAlt /> 123 Street, New York, USA</p>
                        <p><FaPhone /> +012 345 67890</p>
                        <p><FaEnvelope /> filmix@gmail.com</p>
                    </Card.Text>
                </div>

                <div style={{marginRight:"70px", fontSize:"20px",height:"70px"}}>
                    <Card.Title style={{fontSize:"40px"}}>Follow us</Card.Title>
                    <Card.Text>
                        <p>Amet elitr vero magna sed ipsum sit <br /> kasd sea elitr lorem rebum</p>
                        <div className="social-icons">
                            <a href="#"><FaTwitter /></a>
                            <a href="#"><FaFacebookF /></a>
                            <a href="#"><FaLinkedinIn /></a>
                            <a href="#"><FaInstagram /></a>
                        </div>
                    </Card.Text>
                </div>
                
                </Card.Body>
                <div style={{backgroundColor:" #222", color:"orange"}}>
                    <center style={{fontSize:"25px"}}>copyright©filmix.com</center>
                </div>
        </>
    );
}

export default IndexContents;
