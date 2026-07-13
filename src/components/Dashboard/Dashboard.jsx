import {
  Building2,
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Users,
  Wallet,
  Bell,
  Search,
} from "lucide-react";
import "./dashboard.css";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {

  const [info, setInfo] = useState([]);
  const [totalExpense, setTotalExpense] = useState(0)
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalEmployee, setTotalEmployee] = useState(0);
  const [employees, setEmployees] = useState([]);
  const [profileId, setProfileId] = useState(
    localStorage.getItem("profileId") || ""
  );

  const selectedCompany = info.find((item) => item.id == profileId);

  // add revenue api
  useEffect(() => {

    if (profileId === "")
      return;

    axios.get(`http://localhost:8080/viewRevenue/${profileId}`)
      .then(res => {

        const total = res.data.reduce(
          (sum, item) => sum + item.amountRev, 0
        );
        console.log(res.data);

        setTotalRevenue(total);

      });

  }, [profileId]);

  // view expense api
  useEffect(() => {

    if (profileId === "")
      return;

    axios.get(`http://localhost:8080/viewExpense/${profileId}`)
      .then(res => {

        const total = res.data.reduce(
          (sum, item) => sum + item.amountExp
          , 0);
        console.log(res.data);
        setTotalExpense(total);

      });

  }, [profileId]);

  const totalprofit = totalRevenue - totalExpense;


  // company details api
  const userId = localStorage.getItem("userId");

  useEffect(() => {

    axios.get(`http://localhost:8080/viewcompanydetails/${userId}`)
      .then((res) => {
        console.log(res.data);
        console.log(typeof res.data);
        setInfo(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);


  // viewemployee api
  useEffect(() => {

    if (profileId === "")
      return;

    axios.get(`http://localhost:8080/viewemployee/${profileId}`)
      .then((res) => {

        console.log(res.data);

        setEmployees(res.data);
        setTotalEmployee(res.data.length);

      })
      .catch((err) => {
        console.log(err);
      });

  }, [profileId]);


  return (
    <div className="dashboard-root container-fluid">


      <div className="top-navbar">

        <div>
          <h2 className="dashboard-title">
            Business Dashboard
          </h2>

          <p className="dashboard-subtitle">
            Welcome back, Admin
          </p>
        </div>

        <div className="navbar-right">

          <div className="search-box">
            <select className="form-select business-select" aria-label="Select business type"
              value={profileId}

              onChange={(e) => {

                setProfileId(e.target.value);

                localStorage.setItem("profileId", e.target.value);

              }}
            >
              <option value="">Select Business Type</option>
              {info.map((item) => (

                <option key={item.id} value={item.id}>
                  {item.businessName}
                </option>
              ))}
            </select>
          </div>

          <div className="notification-box">
            <Bell />
          </div>
          {selectedCompany && (
            <div>
              <img
                src={selectedCompany.businessLogo}
                alt="profile"
                className="profile-img"
                style={{ objectFit: "cover" }}
              />
            </div>
          )}
        </div>

      </div>

      <div className="row mt-4 g-4">

        <div className="col-lg-3 col-md-6">
          <div className="stats-card income-card">

            <div className="icon-circle">
              <IndianRupee />
            </div>

            <h6>Total Revenue</h6>

            <h2>₹{totalRevenue}</h2>

          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="stats-card expense-card">

            <div className="icon-circle">
              <Wallet />
            </div>

            <h6>Total Expenses</h6>

            <h2>₹{totalExpense}</h2>



          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="stats-card profit-card">

            <div className="icon-circle">
              <TrendingUp />
            </div>

            <h6>Net Profit</h6>

            <h2>₹{totalprofit}</h2>

          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="stats-card employee-card">

            <div className="icon-circle">
              <Users />
            </div>

            <h6>Total Employees</h6>

            <h2>{totalEmployee}</h2>

          </div>
        </div>

      </div>



      <div className="row mt-4 g-4">



        <div className="col-lg-8">

          <div className="overview-card">

            <div className="overview-header">
              <h4>Business Overview</h4>

              <select className="form-select overview-select">
                <option>Monthly</option>
                <option>Yearly</option>
              </select>
            </div>

            <div className="chart-area">

              <div className="chart-bar bar1"></div>
              <div className="chart-bar bar2"></div>
              <div className="chart-bar bar3"></div>
              <div className="chart-bar bar4"></div>
              <div className="chart-bar bar5"></div>
              <div className="chart-bar bar6"></div>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="col-lg-4">
          {selectedCompany && (
            <div className="overview-card">

              <h4 className="mb-4">
                Company Details
              </h4>

              <div className="company-item">
                <Building2 size={20} />
                <span>{selectedCompany.businessName}</span>
              </div>

              <div className="company-item">
                <IndianRupee size={20} />
                <span>GST : {selectedCompany.gstNumber}</span>
              </div>

              <div className="company-item">
                <Wallet size={20} />
                <span>{selectedCompany.businessType}</span>
              </div>

              <div className="company-item">
                <Users size={20} />
                <span>{selectedCompany.totalEmployee} Employees Working</span>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* TRANSACTION TABLE */}

      <div className="transaction-card mt-4">

        <div className="transaction-header">
          <h4>View Employees</h4>

          <button className="btn btn-primary">
            View All
          </button>
        </div>

        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Joining Date</th>
                <th>Salary</th>
                <th>Status</th>
              </tr>
            </thead>
            {employees.map((emp) => (
              <tbody key={emp.id} value={emp.id}>

                <tr>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.joiningDate}</td>
                  <td>{emp.salary}</td>
                  <td>
                    <span className="status success">
                      {emp.designation}
                    </span>
                  </td>
                </tr>

              </tbody>
            ))}
          </table>

        </div>

      </div>

    </div>
  );
}