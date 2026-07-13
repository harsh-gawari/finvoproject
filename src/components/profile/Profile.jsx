
import { useForm } from "react-hook-form";
import "./profile.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function Profile() {

  var { register, handleSubmit, reset } = useForm();
  var nav = useNavigate();

  function addProfile(profile) {
    const userId = localStorage.getItem("userId");
    console.log(userId);

    console.log(profile);

    axios.post(`http://localhost:8080/addprofile/${userId}`, profile)
      .then((res) => {

        console.log(res.data);

        localStorage.setItem("profileId", res.data.id);

        nav("/dashboard");

        reset();

      })
      .catch((err) => {
        console.log(err);
      })

  }






  return (
    <div className="main-card">

      <div className="top-header">
        <h1>Business Accountability System</h1>
        <p>Manage Business Details, User Information & Financial Records</p>
      </div>

      <form onSubmit={handleSubmit(addProfile)}>
        <div className="form-section">

          <div className="card-box">

            <div className="icon-box">🏢</div>

            <h2 className="section-title">Business Information</h2>

            <div className="row">

              <div className="col-md-6 mb-4">
                <label>Business Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter business name"
                  {...register("businessName")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>Owner Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter owner name"
                  {...register("owner")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>Business Type</label>

                <select className="form-select"
                  {...register("businessType")}>
                  <option>Select Type</option>
                  <option>Retail</option>
                  <option>IT Company</option>
                  <option>Manufacturing</option>
                  <option>Restaurant</option>
                </select>
              </div>

              <div className="col-md-6 mb-4">
                <label>GST Number</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter GST number"
                  {...register("gstNumber")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>PAN Number</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter PAN number"
                  {...register("panNumber")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>Business Logo</label>

                <input
                  type="text"
                  placeholder="Enter only url.."
                  className="form-control"
                  {...register("businessLogo")}
                />
              </div>

            </div>
          </div>

          {/* SECTION 2 */}

          <div className="card-box">

            <div className="icon-box">📞</div>

            <h2 className="section-title">Contact Information</h2>

            <div className="row">

              <div className="col-md-6 mb-4">
                <label>Mobile Number</label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter mobile number"
                  {...register("mobileNo")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>Email Address</label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                  {...register("email")}
                />
              </div>

              <div className="col-md-12 mb-4">
                <label>Business Address</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter address"
                  {...register("businessAddress")}

                />
              </div>

              <div className="col-md-4 mb-4">
                <label>City</label>

                <input
                  type="text"
                  className="form-control"
                  {...register("city")}
                />
              </div>

              <div className="col-md-4 mb-4">
                <label>State</label>

                <input
                  type="text"
                  className="form-control"
                  {...register("state")}
                />
              </div>

              <div className="col-md-4 mb-4">
                <label>Pincode</label>

                <input
                  type="number"
                  className="form-control"
                  {...register("pinCode")}
                />
              </div>

            </div>
          </div>

          {/* SECTION 3 */}

          <div className="card-box">

            <div className="icon-box">👤</div>

            <h2 className="section-title">User Login Information</h2>

            <div className="row">

              <div className="col-md-6 mb-4">
                <label>Username</label>

                <input
                  type="text"
                  className="form-control"
                  {...register("userName")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>User Role</label>

                <select className="form-select"
                  {...register("userRole")}>
                  <option>Select Role</option>
                  <option>Admin</option>
                  <option>Manager</option>
                  <option>Accountant</option>
                </select>
              </div>

              <div className="col-md-6 mb-4">
                <label>Password</label>

                <input
                  type="password"
                  className="form-control"
                  {...register("password")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>Confirm Password</label>

                <input
                  type="password"
                  className="form-control"
                  {...register("confirmPassword")}
                />
              </div>

            </div>
          </div>

          {/* SECTION 4 */}

          <div className="card-box">

            <div className="icon-box">💰</div>

            <h2 className="section-title">Financial Information</h2>

            <div className="row">

              <div className="col-md-6 mb-4">
                <label>Bank Name</label>

                <input
                  type="text"
                  className="form-control"
                  {...register("bankName")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>Account Number</label>

                <input
                  type="number"
                  className="form-control"
                  {...register("accountNumber")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>IFSC Code</label>

                <input
                  type="text"
                  className="form-control"
                  {...register("ifscCode")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>UPI ID</label>

                <input
                  type="text"
                  className="form-control"
                  {...register("upiId")}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label>Currency</label>

                <select className="form-select"
                  {...register("currency")}>
                  <option>Select Currency</option>
                  <option>INR</option>
                  <option>USD</option>
                  <option>EURO</option>
                </select>
              </div>

              <div className="col-md-6 mb-4">
                <label>Tax Percentage</label>

                <input
                  type="number"
                  className="form-control"
                  {...register("taxPercentage")}
                />
              </div>

            </div>
          </div>

          {/* BUTTON */}

          <button className="submit-btn" type="submit">
            Save Business Information
          </button>

        </div>
      </form>
    </div>
  );
}