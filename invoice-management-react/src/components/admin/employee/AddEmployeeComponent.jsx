import { useRef, useState } from "react";
import { baseUrl } from "../../../api/API";
import axios from "axios";
import { toast } from 'react-toastify';

const AddEmployeeComponent = (props) => {

    const [inputs, setInputs] = useState({});
    const [errors, setErrors] = useState({});
    const closeButtonRef = useRef(null); // Reference for the close button

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInputs(values => ({ ...values, [name]: value }))
    }

    const handleSubmit = (event) => {
        const userToken = localStorage.getItem('user-token');
        const addEmployeeAPI = baseUrl + 'user';

        const config = {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${userToken}`
            }
        };

        event.preventDefault();

        const errors = {};
        if (!inputs.name) {
            errors.name = 'Name is required';
        }
        if (!inputs.email) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(inputs.email)) {
            errors.email = 'Email is invalid';
        }
        if (!inputs.password) {
            errors.password = 'Password is required';
        } else if (inputs.password.length < 6) {
            errors.password = 'Password is must be atleast 6 charactors';
        }
        if (!inputs.role || inputs.role === "select") {
            errors.role = 'Please select a role';
        }

        if (Object.keys(errors).length === 0) {
            setErrors({});
            axios.post(addEmployeeAPI, inputs, config).then(() => {
                setInputs({});
                toast.success("Employee Add Successfully");
                closeButtonRef.current.click();
                props.getData();
            }).catch((error) => {
                toast.error(error.response.data.errors);
            });
        } else {
            setErrors(errors);
        }
    }

    return (
        <div
            className="modal fade"
            id="addEmployeeModel"
            tabIndex={-1}
            aria-labelledby="addEmployeeModelLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="addEmployeeModelLabel">
                            Add New Employee
                        </h1>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                            ref={closeButtonRef}
                        />
                    </div>
                    <div className="modal-body">
                        <form
                            onSubmit={handleSubmit}
                            method="POST">
                            <div className="mb-3">
                                <label htmlFor="employee-name" className="col-form-label">
                                    Employee Name
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="add-employee-name"
                                    name="name"
                                    value={inputs.name || ""}
                                    onChange={handleChange}
                                    required
                                />
                                {errors.name && <span style={{color: "red"}}>{errors.name}</span>}
                            </div>
                            <div className="mb-3">
                                <label htmlFor="employee-email" className="col-form-label">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="form-control"
                                    id="add-employee-email"
                                    name="email"
                                    value={inputs.email || ""}
                                    onChange={handleChange}
                                    required
                                />
                                {errors.email && <span style={{color: "red"}}>{errors.email}</span>}
                            </div>
                            <div className="mb-3">
                                <label htmlFor="employee-password" className="col-form-label">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    className="form-control"
                                    id="add-employee-password"
                                    name="password"
                                    value={inputs.password || ""}
                                    onChange={handleChange}
                                    required
                                />
                                {errors.password && <span style={{color: "red"}}>{errors.password}</span>}
                            </div>
                            <div className="mb-3">
                                <label htmlFor="message-text" className="col-form-label">
                                    Role
                                </label>
                                <select
                                    className="form-select"
                                    aria-label="Default select example"
                                    name="role"
                                    id="add-employee-role"
                                    value={inputs.role}
                                    onChange={handleChange}
                                >
                                    <option value="select">Select</option>
                                    <option value="invoice">Invoice Clerk</option>
                                    <option value="payment">Payment Clerk</option>
                                    <option value="supervisor">Supervisor</option>
                                </select>
                                {errors.role && <span style={{color: "red"}}>{errors.role}</span>}
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    data-bs-dismiss="modal"
                                >
                                    Close
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Add Employee
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddEmployeeComponent;