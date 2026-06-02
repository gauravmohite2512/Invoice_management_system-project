

const UpdateShopComponent = (props) => {

    return (
        <>
            <div
                className="modal fade"
                id="editShopModel"
                tabIndex={-1}
                aria-labelledby="editShopModelLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="editShopModelLabel">
                                Update Shop Details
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
                                    <label htmlFor="update-shop-name" className="col-form-label">
                                        Shop Name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="update-shop-name"
                                        name="name"
                                        value={props.inputs.name || ""}
                                        onChange={props.handleChange} />
                                    {props.errors.name && <span style={{ color: "red" }}>{props.errors.name}</span>}
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="update-shop-address" className="col-form-label">
                                        Address
                                    </label>
                                    <textarea
                                        className="form-control"
                                        id="update-shop-address"
                                        name="address"
                                        defaultValue={props.inputs.address || ""}
                                        onChange={props.handleChange}
                                        
                                    />
                                </div>
                                {props.errors.address && <span style={{ color: "red" }}>{props.errors.address}</span>}
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        data-bs-dismiss="modal"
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

export default UpdateShopComponent;