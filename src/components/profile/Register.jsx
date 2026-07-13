import React from 'react'
import Form from 'react-bootstrap/Form';
import { UserRoundPlus } from "lucide-react";
import "./register.css"
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Register() {

    var { register, handleSubmit, reset } = useForm();
    var nav = useNavigate();

    var addUser = (user) => {

        axios.post("http://localhost:8080/adduser", user)
            .then((res) => {
                console.log(res.data);
                if (res.data === "User added Succesfully") {
                    alert("User Added Successfully");
                    nav("/login");
                    reset();
                }

            })
    }

    return (
        <div className='parentdiv'>

            <div className='header-section'>
                <div className='header-icon'><UserRoundPlus /></div>
                <div className='header-register'>
                    <h1><span>User</span> Register</h1>
                    <p>Welcome User Register first..</p>
                </div>
            </div>


            <main>
                <div className='parent-formdiv'>
                    <div className='formdiv'>
                        <form action="#" onSubmit={handleSubmit(addUser)}>
                            <Form.Group className="mb-3">
                                <Form.Label>Name:</Form.Label>
                                <Form.Control placeholder="Enter the full Name"   {...register("name")} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Email:</Form.Label>
                                <Form.Control placeholder="Enter the Emial"  {...register("email")} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Contact:</Form.Label>
                                <Form.Control placeholder="Contact"   {...register("contact")} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Password:</Form.Label>
                                <Form.Control placeholder="Enter the Password"  {...register("password")} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Confirm Password:</Form.Label>
                                <Form.Control placeholder="Enter the password"  {...register("compassword")} />
                            </Form.Group>
                            <div className='btnform'>
                                <button type='submit'>Submit</button>
                                <button type='button' onClick={() => { nav("/login") }}>Back Login</button>
                            </div>
                        </form>
                    </div>
                    <div className='register-image'>
                        <img src="public/images/ChatGPT Image Jun 25, 2026, 10_31_13 AM.png" alt="image" />
                    </div>
                </div>
            </main>


        </div >
    )
}

export default Register