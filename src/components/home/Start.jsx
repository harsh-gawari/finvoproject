import { Button, Container, Card } from "react-bootstrap";
import "./start.css";
import { useNavigate } from "react-router-dom";
function Start() {
    var nav = useNavigate();
    var goingToLogin = () => {
        nav("/login");
    }

    return (
        <div className="welcome-container">


            {/* <img
                src="/public/images/logo.png"
                alt="Finovo Logo"
                className="logo"
            /> */}

            <h1 className="title"><span>Welcome </span> to Finovo</h1>

            <p className="subtitle">
                Your Smart Business Management System
            </p>

            <div className="info-card">
                <div>

                    <h3>About Finovo</h3>

                    <p>
                        Finovo is a modern Business Management System designed to simplify
                        business operations. It helps business owners manage daily
                        transactions, monitor profit and loss, maintain employee records,
                        and generate financial reports with ease.
                    </p>

                    <h3>Key Features</h3>

                    <ul>
                        <li>Manage Daily Business Transactions</li>
                        <li>Track Monthly & Yearly Profit/Loss</li>
                        <li>Employee Management</li>
                        <li>Sales & Expense Tracking</li>
                        <li>Secure User Accounts</li>
                        <li>Business Performance Reports</li>
                    </ul>

                    <h3>Terms & Conditions</h3>

                    <p className="terms">
                        By using Finovo, you agree to use the application responsibly.
                        Your business information remains confidential. Users are
                        responsible for maintaining the security of their login credentials.
                        Finovo is intended for business management purposes only.
                    </p>

                    <div className="button-div">
                        <Button variant="primary" size="lg" onClick={goingToLogin}>
                            Get Started
                        </Button>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Start;