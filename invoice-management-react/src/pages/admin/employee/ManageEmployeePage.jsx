import { useEffect, useRef, useState } from "react";
import AddEmployeeComponent from "../../../components/admin/employee/AddEmployeeComponent";
import EmployeeTableComponent from "../../../components/admin/employee/EmployeesTableComponent";
import UpdateEmployeeComponent from "../../../components/admin/employee/UpdateEmployeeComponent";
import axios from "axios";
import { baseUrl } from "../../../api/API";
import { toast } from 'react-toastify';

const ManageEmployeePage = () => {
    const [data, setData] = useState({});
    const [isDataLoaded, setIsDataLoaded] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState({});
    const [inputs, setInputs] = useState({});

    const getData = async (uri) => {
        // setIsDataLoaded(false);
        try {
            const userToken = localStorage.getItem('user-token');

            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: `Bearer ${userToken}`
                }
            };

            let url = baseUrl + 'user';
            if (uri !== "" && uri !== undefined && uri !== null) {
                url = uri;
            }

            const response = await axios.get(url,
                config);

            const data = await response.data;

            setData(data);

            setIsDataLoaded(true);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    const [errors, setErrors] = useState({});
    const closeButtonRef = useRef(null); // Reference for the close button

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInputs(values => ({ ...values, [name]: value }))
    }

    const handleSubmit = (event) => {
        const userToken = localStorage.getItem('user-token');
        const updateEmployeeAPI = baseUrl + 'user/' + selectedEmployee.id;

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
        if (inputs.password && inputs.password.length < 6) {
            errors.password = 'Password is must be atleast 6 charactors';
        }
        if (!inputs.role || inputs.role === "select") {
            errors.role = 'Please select a role';
        }

        if (Object.keys(errors).length === 0) {
            setErrors({});

            let data = {};

            if (inputs.password === "") {
                if (inputs.email === selectedEmployee.email) {
                    data = {
                        "name": inputs.name,
                        "role": inputs.role
                    };
                } else {
                    data = {
                        "name": inputs.name,
                        "email": inputs.email,
                        "role": inputs.role,
                    }
                }
            } else {
                if (inputs.email === selectedEmployee.email) {
                    data = {
                        "name": inputs.name,
                        "role": inputs.role,
                        "password": inputs.password,
                    };
                } else {
                    data = {
                        "name": inputs.name,
                        "email": inputs.email,
                        "role": inputs.role,
                        "password": inputs.password,
                    }
                }
            }
            axios.put(updateEmployeeAPI, data, config).then((response) => {
                console.log(response.data);
                toast.success("Employee Updated Successfully");
                setInputs({});
                getData();
                closeButtonRef.current.click();
            }).catch((error) => {
                toast.error(error.response.data.errors);
            });
        } else {
            setErrors(errors);
        }
    }

    if (!isDataLoaded) {
        return (
            <>
                <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh', width: '80vw' }}>
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <div className="d-flex justify-content-between w-100">
                <p className="h2">Manage Employees</p>
                <button
                    type="button"
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#addEmployeeModel"
                    data-bs-whatever="@mdo"
                >
                    <i className="fa-solid fa-plus" /> Add Employees
                </button>
            </div>

            <EmployeeTableComponent data={data.data} getData={getData} onClick={setSelectedEmployee} setInputs={setInputs} />
            <AddEmployeeComponent getData={getData} />
            <UpdateEmployeeComponent closeButtonRef={closeButtonRef} inputs={inputs} errors={errors} handleChange={handleChange} handleSubmit={handleSubmit} />

        </>
    )
}

export default ManageEmployeePage;