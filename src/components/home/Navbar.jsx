import React from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import './header.css';
import Footer from './Footer';

function Navbar() {
    const navigate = useNavigate();
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

    const handleLogout = () => {
        localStorage.setItem('isAuthenticated', 'false');
        navigate('/login');
    };

    return (
        <>
            <nav>

                <div>
                    <header>
                        <div className="head">
                            <div className='head1'>
                                <img src="/images/logo.png" id="logo"></img>
                            </div>
                            <div className='head2'>
                                <NavLink to='/'>HOME</NavLink>
                                {isAuthenticated && (
                                    <>
                                        <NavLink to='/profile'>PROFILE</NavLink>
                                        <NavLink to='/dashboard'>DASHBOARD</NavLink>
                                        <div className="dropdown">
                                            <span
                                                className="dropdown-toggle fw-bold"
                                                data-bs-toggle="dropdown"
                                                style={{ cursor: "pointer" }}
                                            >
                                                STAFFHUB
                                            </span>

                                            <ul className="dropdown-menu">
                                                <li><NavLink to="/staffhub/add-employee">Add Employee</NavLink></li>
                                                <li><NavLink to="/staffhub/view-employee">View Employee</NavLink></li>
                                            </ul>
                                        </div>
                                        <NavLink to='/dailyentries'>DAILYENTRIES</NavLink>
                                    </>
                                )}
                            </div>
                            <div className='head3'>
                                {!isAuthenticated ? (
                                    <>
                                        <NavLink to='/login'><button>SIGN IN</button></NavLink>
                                        <NavLink to='/register'><button>REGISTER</button></NavLink>
                                    </>
                                ) : (
                                    <button type='button' onClick={handleLogout}>LOG OUT</button>
                                )}
                            </div>
                        </div>
                    </header>

                </div>





            </nav>
            <Outlet />
            <Footer />
        </>

    )
}

export default Navbar