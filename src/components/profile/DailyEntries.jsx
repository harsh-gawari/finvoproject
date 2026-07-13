import React, { useEffect } from 'react'
import "./profile.css";
import { useForm } from 'react-hook-form';
import axios from 'axios';
function DailyEntries() {

    const revenueForm = useForm();
    const expenseForm = useForm();

    const {
        register: registerRevenue,
        handleSubmit: handleRevenueSubmit,
        reset: resetRevenue
    } = revenueForm;

    const {
        register: registerExpense,
        handleSubmit: handleExpenseSubmit,
        reset: resetExpense
    } = expenseForm;



    const profileId = localStorage.getItem("profileId");

    function addEntriesRevenue(revenue) {
        console.log(revenue);

        axios.post(`http://localhost:8080/addentriesrevenue/${profileId}`, revenue)
            .then((res) => {
                console.log(res.data);
                alert("Revenue Added Successfully");
                resetRevenue();
            })
    }

    function addEntriesExpense(expensive) {
        console.log(expensive);

        axios.post(`http://localhost:8080/addexpense/${profileId}`, expensive)
            .then((res) => {
                alert("Expense Added Successfully");
                resetExpense();

            })
            .catch((err) => {
                console.log(err);
            })
    }


    return (
        <div className="main-card">

            <div className="top-header">
                <h1>Trak Revenue and Expensive</h1>
                <p>Manage Business Details, User Information & Financial Records</p>
            </div>

            <form onSubmit={handleRevenueSubmit(addEntriesRevenue)}>
                <div className="form-section">

                    <div className="card-box">

                        <div className="icon-box">🏢</div>

                        <h2 className="section-title">Daily Entries for Revenue</h2>

                        <div className="row">

                            <div className="col-md-6 mb-4">
                                <label>Order ID</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Order ID"
                                    {...registerRevenue("orderId")}
                                />
                            </div>

                            <div className="col-md-6 mb-4">
                                <label>Order Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Order name"
                                    {...registerRevenue("orderName")}
                                />
                            </div>
                            <div className="col-md-6 mb-4">
                                <label>Amount</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Enter the Amount"
                                    {...registerRevenue("amountRev")}
                                />
                            </div>

                            <div className="col-md-6 mb-4">
                                <label>Amount Status</label>

                                <select className="form-select"
                                    {...registerRevenue("amountStatusRev")}>
                                    <option>Select Type</option>
                                    <option>Received</option>
                                    <option>Pending</option>

                                </select>
                            </div>
                            <div className="col-md-6 mb-4">
                                <label>Time</label>

                                <input
                                    type="time"
                                    className="form-control"
                                    placeholder="Enter the Amount"
                                    {...registerRevenue("times")}
                                />
                            </div>
                            <div className="col-md-6 mb-4">
                                <label>Date</label>

                                <input
                                    type="date"
                                    className="form-control"
                                    placeholder="Enter the Amount"
                                    {...registerRevenue("dates")}
                                />
                            </div>



                        </div>
                    </div>
                    <button className="submit-btn" type="submit">
                        Add Revenue
                    </button>
                </div>
            </form>


            {/* section 2 */}

            <form onSubmit={handleExpenseSubmit(addEntriesExpense)}>
                <div className="form-section">

                    <div className="card-box">

                        <div className="icon-box">🏢</div>

                        <h2 className="section-title">Daily Entries for Expenses</h2>

                        <div className="row">

                            <div className="col-md-6 mb-4">
                                <label>Receiver ID</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Order ID"
                                    {...registerExpense("receiverId")}
                                />
                            </div>

                            <div className="col-md-6 mb-4">
                                <label>Receiver Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Order name"
                                    {...registerExpense("receiverName")}
                                />
                            </div>
                            <div className="col-md-6 mb-4">
                                <label>Amount</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter the Amount"
                                    {...registerExpense("amountExp")}
                                />
                            </div>

                            <div className="col-md-6 mb-4">
                                <label>Amount Status</label>

                                <select className="form-select"
                                    {...registerExpense("amountStatusExp")}>
                                    <option>Select Type</option>
                                    <option>Received</option>
                                    <option>Pending</option>

                                </select>
                            </div>
                            <div className="col-md-6 mb-4">
                                <label>Time</label>

                                <input
                                    type="time"
                                    className="form-control"
                                    placeholder="Enter the Amount"
                                    {...registerExpense("recTime")}
                                />
                            </div>
                            <div className="col-md-6 mb-4">
                                <label>Date</label>

                                <input
                                    type="date"
                                    className="form-control"
                                    placeholder="Enter the Amount"
                                    {...registerExpense("recDate")}
                                />
                            </div>

                        </div>
                    </div>
                    <button className="submit-btn" type="submit">
                        Add Expensive
                    </button>
                </div>
            </form>




        </div>
    )
}

export default DailyEntries