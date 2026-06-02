
const UpdateEmployeeComponent = (props) => {

    return (
        <div
            className="modal fade"
            id="editEmployeeModel"
            tabIndex={-1}
            aria-labelledby="editEmployeeModelLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="editEmployeeModelLabel">
                            Update Employee Details
                        </h1>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                            ref={props.closeButtonRef}
                        />
                    </div>
                    <div className="modal-body">
                        <form
                            onSubmit={props.handleSubmit}
                            method="POST">
                            <div className="mb-3">
                                <label htmlFor="employee-name" className="col-form-label">
                                    Employee Name
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="update-employee-name"
                                    name="name"
                                    value={props.inputs.name || ""}
                                    onChange={props.handleChange}
                                    autoComplete="off"
                                    required

                                />
                                {props.errors.name && <span style={{ color: "red" }}>{props.errors.name}</span>}
                            </div>
                            <div className="mb-3">
                                <label htmlFor="employee-email" className="col-form-label">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="form-control"
                                    id="update-employee-email"
                                    name="email"
                                    value={props.inputs.email || ""}
                                    onChange={props.handleChange}
                                    autoComplete="off"
                                    required
                                />
                                {props.errors.email && <span style={{ color: "red" }}>{props.errors.email}</span>}
                            </div>
                            <div className="mb-3">
                                <label htmlFor="employee-password" className="col-form-label">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    className="form-control"
                                    id="update-employee-password"
                                    name="password"
                                    value={props.inputs.password || ""}
                                    onChange={props.handleChange}
                                    autoComplete="off"
                                />
                                {props.errors.password && <span style={{ color: "red" }}>{props.errors.password}</span>}
                            </div>
                            <div className="mb-3">
                                <label htmlFor="message-text" className="col-form-label">
                                    Role
                                </label>
                                <select
                                    className="form-select"
                                    aria-label="Default select example"
                                    name="role"
                                    value={props.inputs.role || 'select'}
                                    onChange={props.handleChange}
                                >
                                    <option value="select">Select</option>
                                    <option value="invoice">Invoice Clerk</option>
                                    <option value="payment">Payment Clerk</option>
                                    <option value="supervisor">Supervisor</option>
                                </select>
                                {props.errors.role && <span style={{ color: "red" }}>{props.errors.role}</span>}
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    data-bs-dismiss="modal"
                                >
                                    Close
                                </button>
                                <button type="submit" className="btn btn-warning">
                                    Update Employee
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UpdateEmployeeComponent;