import React, { useEffect, useState } from "react";
import "./viewemployee.css";
import axios from "axios";

export default function ViewEmployee() {

    const [employees, setEmployees] = useState([]);

    const profileId = localStorage.getItem("profileId");

    useEffect(() => {

        axios.get(`http://localhost:8080/viewemployee/${profileId}`)
            .then((res) => {
                console.log(res.data);
                setEmployees(res.data);
            })
            .catch((err) => {
                console.log(err);
            });

    }, []);

    return (
        <div className="view-employee-root">
            <div className="view-employee-card">

                <div className="view-header">
                    <div>
                        <h3>Employee Details</h3>
                        <p>All Employees</p>
                    </div>
                </div>

                {
                    employees.length > 0 ? (

                        employees.map((emp) => (

                            <div className="employee-card-item" key={emp.id}>

                                <div className="card-actions">
                                    <button className="action-btn primary">
                                        Edit
                                    </button>

                                    <button className="action-btn danger">
                                        Delete
                                    </button>
                                </div>

                                <div className="employee-field">
                                    <span>Name</span>
                                    <strong>{emp.name}</strong>
                                </div>

                                <div className="employee-field">
                                    <span>Email</span>
                                    <strong>{emp.email}</strong>
                                </div>

                                <div className="employee-field">
                                    <span>Designation</span>
                                    <strong>{emp.designation}</strong>
                                </div>

                                <div className="employee-field">
                                    <span>Joining Date</span>
                                    <strong>{emp.joiningDate}</strong>
                                </div>

                                <div className="employee-field">
                                    <span>Salary</span>
                                    <strong>₹ {emp.salary}</strong>
                                </div>

                            </div>

                        ))

                    ) : (

                        <h3 style={{ textAlign: "center", marginTop: "30px" }}>
                            No Employees Found
                        </h3>

                    )
                }

            </div>
        </div>
    );
}