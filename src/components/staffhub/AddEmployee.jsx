import React from 'react';
import { useForm } from 'react-hook-form';
import './addemployee.css';
import { UserPlus, Mail, Briefcase, DollarSign, Calendar } from 'lucide-react';
import axios from 'axios';

export default function AddEmployee() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        defaultValues: {
            name: '',
            email: '',
            designation: '',
            salary: '',
            joiningDate: ''
        }
    });
    const profileId = localStorage.getItem("profileId");
    console.log(profileId);


    function AddEmployee(employee) {
        axios.post(`http://localhost:8080/addemployee/${profileId}`, employee)
            .then((res) => {
                console.log(res.data);
                alert("Employee data inserted successfully.");
                reset();
                console.log("Employee data inserted successfully.");

            })


    }
    const onSubmit = (data) => {
        console.log('Collected employee data:', data);
        reset();
    };

    return (
        <div className="add-employee-root container">
            <div className="card add-employee-card simple-card">
                <div className="card-body">
                    <h3 className="card-title">Add Employee</h3>

                    <form onSubmit={handleSubmit(AddEmployee) || onSubmit} className="add-employee-form">

                        <div className="form-row">
                            <label className="input-label">
                                <UserPlus className="icon" />
                                <div>
                                    <span>Name</span>
                                    <input
                                        {...register('name', { required: 'Name is required' })}
                                        placeholder="Full name"
                                        className={errors.name ? 'error' : ''}
                                    />
                                    {errors.name && <small>{errors.name.message}</small>}
                                </div>
                            </label>

                            <label className="input-label">
                                <Mail className="icon" />
                                <div>
                                    <span>Email</span>
                                    <input
                                        {...register('email', {
                                            required: 'Email is required',
                                            pattern: {
                                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                message: 'Enter a valid email'
                                            }
                                        })}
                                        placeholder="Email address"
                                        className={errors.email ? 'error' : ''}
                                    />
                                    {errors.email && <small>{errors.email.message}</small>}
                                </div>
                            </label>
                        </div>

                        <div className="form-row">
                            <label className="input-label">
                                <Briefcase className="icon" />
                                <div>
                                    <span>Designation</span>
                                    <input {...register('designation')} placeholder="Designation" />
                                </div>
                            </label>

                            <label className="input-label">
                                <DollarSign className="icon" />
                                <div>
                                    <span>Salary</span>
                                    <input {...register('salary')} placeholder="Salary" />
                                </div>
                            </label>
                        </div>

                        <div className="form-row single-row">
                            <label className="input-label full-width">
                                <Calendar className="icon" />
                                <div>
                                    <span>Joining Date</span>
                                    <input type="date" {...register('joiningDate')} />
                                </div>
                            </label>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary">Save Employee</button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}
