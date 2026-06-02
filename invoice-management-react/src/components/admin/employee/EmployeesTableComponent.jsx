import axios from "axios";
import { baseUrl } from "../../../api/API";
import { toast } from 'react-toastify';
import FormatedDateComponent from "../../common/FormatedDateComponent";

const EmployeeTableComponent = (props) => {

    const role = {
        "admin": "Admin",
        "invoice": "Invoice Clerk",
        "payment": "Payment Clerk",
        "supervisor": "Supervisor",
    };

    const updateStatus = (id, status) => {
        const userToken = localStorage.getItem('user-token');
        const updateEmployeeAPI = baseUrl + 'user/' + id;

        const config = {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${userToken}`
            }
        };

        axios.put(updateEmployeeAPI, {
            "is_active": status
        }, config).then((response) => {
            toast.success("Employee Updated Successfully");
            props.getData();
        }).catch((error) => {
            toast.error(error.message);
        });
    }

    return (
        <>
            <table className="table mt-4 table-bordered table-striped">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Name</th>
                        <th scope="col">Role</th>
                        <th scope="col">Email</th>
                        <th scope="col">Status</th>
                        <th scope="col">Added Date</th>
                        <th scope="col">Updated Date</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {props.data.data.map((employee, index) => {

                        const status = employee.is_active === 1 ? <span className="badge text-bg-success">Active</span> : <span className="badge text-bg-danger">Suspended</span>;
                        const button =
                            employee.is_active === 0
                                ?
                                <button onClick={() => { updateStatus(employee.id, 1); }} className="btn btn-outline-success">
                                    <i className="bi bi-check-circle" />
                                </button>
                                :
                                <button onClick={() => { updateStatus(employee.id, 0); }} className="btn btn-outline-danger">
                                    <i className="bi bi-ban" />
                                </button>;

                        return (
                            <tr key={index}>
                                <th scope="row">{(index + 1) + parseInt(props.data.current_page - 1 + "0")}</th>
                                <td>{employee.name}</td>
                                <td>{role[employee.role]}</td>
                                <td>{employee.email}</td>
                                <td>{status}</td>
                                <td><FormatedDateComponent date={employee.created_at} /></td>
                                <td><FormatedDateComponent date={employee.updated_at} /></td>
                                <td>
                                    <button
                                        type="button"
                                        className="btn btn-outline-warning me-2"
                                        data-bs-toggle="modal"
                                        data-bs-target="#editEmployeeModel"
                                        data-bs-whatever="@mdo"
                                        onClick={() => {
                                            props.onClick(employee);
                                            props.setInputs(employee);
                                        }}
                                    >
                                        <i className="bi bi-pencil-square" />
                                    </button>
                                    {button}
                                </td>
                            </tr>
                        );
                    })}
                    <tr>
                        <td colSpan={8} className="pt-3">
                            <div className="d-flex justify-content-between">
                                <p>
                                    Showing from <b>{props.data.from}</b> to <b>{props.data.to}</b> results of total <b>{props.data.total}</b>
                                </p>
                                <div
                                    className="btn-group btn-group-sm"
                                    role="group"
                                    aria-label="Small button group"
                                >
                                    <button onClick={() => props.getData(props.data.prev_page_url)} type="button" key={"previous"} className="btn btn-outline-primary">
                                        Previous
                                    </button>
                                    {props.data.links.map(
                                        (link, index, links) => {
                                        if (index !== 0 && index !== links.length - 1) {
                                            return (
                                                <button
                                                    key={index}
                                                    type="button"
                                                    onClick={() => props.getData(link.url)}
                                                    className={props.data.current_page == link.label ? "btn btn-primary" : "btn btn-outline-primary"}>
                                                    {link.label}
                                                </button>);
                                        }
                                    })}
                                    <button type="button" onClick={() => props.getData(props.data.next_page_url)} key={"next"} className="btn btn-outline-primary">
                                        Next
                                    </button>
                                </div>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}

export default EmployeeTableComponent;