import Select from 'react-select';

const UpdateVendorCompoent = (props) => {
    return (
        <>
            <div
                className="modal fade"
                id="editVendorModel"
                tabIndex={-1}
                aria-labelledby="editVendorModelLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="editVendorModelLabel">
                                Update Vendor Details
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
                            <form method="post" onSubmit={props.handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="recipient-name" className="col-form-label">
                                        Vendor Name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="name"
                                        id="update-vendor-name"
                                        value={props.inputs.name || ""}
                                        onChange={props.handleChange}
                                    />
                                    {props.errors.name && <span style={{ color: "red" }}>{props.errors.name}</span>}
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="update-vendor-type" className="col-form-label">
                                        Vendor Type
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="type"
                                        id="update-vendor-type"
                                        value={props.inputs.type || ""}
                                        onChange={props.handleChange}
                                    />
                                    {props.errors.type && <span style={{ color: "red" }}>{props.errors.type}</span>}
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="update-vendor-shop" className="col-form-label">
                                        Shops
                                    </label>
                                    <Select
                                        closeMenuOnSelect={false}
                                        isMulti
                                        options={props.options}
                                        value={props.selectedShops}
                                        onChange={(selectedShops) => props.setSelectedShops(selectedShops || [])}
                                    />
                                    {props.errors.shops && <span style={{ color: "red" }}>{props.errors.shops}</span>}
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        data-bs-dismiss="modal"
                                        onClick={props.handleClose}
                                    >
                                        Close
                                    </button>
                                    <button type="submit" className="btn btn-warning">
                                        Update
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default UpdateVendorCompoent;
