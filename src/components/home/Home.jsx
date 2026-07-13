
import "./home.css";
import Form from 'react-bootstrap/Form';
// import { LogIn } from "lucide-react";
import { data, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
function Home() {

  var [email, setEmail] = useState();
  var [password, setPassword] = useState();
  var nav = useNavigate();
  useEffect(() => {

    if (localStorage.getItem("isAuthenticated") === "true") {

      const userId = localStorage.getItem("userId");

      if (userId) {

        axios.get(`http://localhost:8080/viewcompanydetails/${userId}`)
          .then((res) => {

            if (res.data.length > 0) {
              nav("/dashboard");
            } else {
              nav("/profile");
            }

          });

      }

    }

  }, [nav]);
  function loginForm() {
    console.log("Login button clicked");
    console.log(email);
    console.log(password);


    axios.get(`http://localhost:8080/login/${email}/${password}`)
      .then((res) => {

        console.log(res.data);

        // Save Login Details
        localStorage.setItem("userId", res.data.id);
        localStorage.setItem("isAuthenticated", "true");

        // Check Company Profile
        axios.get(`http://localhost:8080/viewcompanydetails/${res.data.id}`)
          .then((response) => {

            console.log(response.data);

            if (response.data.length === 0) {

              alert("Please Create Your First Company");

              nav("/profile");

            } else {

              alert("Login Successfully");

              nav("/dashboard");

            }

          })
          .catch((err) => {

            console.log(err);

          });

      })
      .catch((err) => {

        localStorage.removeItem("userId");
        localStorage.removeItem("isAuthenticated");

        alert("Invalid Email or Password");

      });

  }





  return (
    <div className="parent-head">
      <div className="login-img">
        <img src="public/images/ChatGPT Image Jun 25, 2026, 10_37_17 AM.png" alt="image" />
      </div>

      <div className="form-head">

        <div className='head1'>


          <img src="public/images/logo.png" id="logo"></img>

        </div>
        <div className="welcomeLogin"> <h3>Welcome to finovo Login First..</h3></div>
        <div className='formhead1'>

          <form method="post">
            <Form.Group className="mb-3">
              <Form.Label>Email:</Form.Label>
              <Form.Control placeholder="Enter the Email" onChange={(e) => { setEmail(e.target.value) }} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password:</Form.Label>
              <Form.Control placeholder="Enter the Password" onChange={(e) => { setPassword(e.target.value) }} />
            </Form.Group>

            <div className='btnform'>
              <button type="button" onClick={loginForm}>Login</button>
              <button type="button">Register</button>
              <button type="button">Forget</button>
            </div>

          </form>
        </div>
      </div >
    </div >

  );

}
export default Home;