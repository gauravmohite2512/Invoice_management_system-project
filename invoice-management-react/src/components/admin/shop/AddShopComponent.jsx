import { useRef, useState } from "react";
import axios from 'axios';
import { baseUrl } from "../../../api/API";
import { toast } from 'react-toastify';

const AddShopComponent = (props) => {
    const [inputs, setInputs] = useState({});
    const [errors, setErrors] = useState({});
    const closeButtonRef = useRef(null);

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;

        setInputs({ ...inputs, [name]: value })
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        const error = {};

        if (!inputs.name) {
            error.name = "Please enter name of the shop";
        }

        if (!inputs.address) {
            error.address = "Please enter address";
        }

        if (Object.keys(error).length === 0) {
            setErrors({});

            const userToken = localStorage.getItem('user-token');

            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userToken}`
                }
            }

            const url = baseUrl + 'shop';

            axios.post(url, inputs, config).then((responce) => {
                props.getData();
                setInputs({});
                closeButtonRef.current.click();
                toast.success(responce.data.message);
            }).catch((error) => {
                toast.error(error.response.error.message)
            })

        } else {
            setErrors(error);
        }
    }

    return (
        <>
            <div
                className="modal fade"
                id="addShopModel"
                tabIndex={-1}
                aria-labelledby="addShopModelLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="addShopModelLabel">
                                Add New Shop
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
                            <form method="post" onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="add-shop-name" className="col-form-label">
                                        Shop Name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="add-shop-name"
                                        name="name"
                                        value={inputs.name || ""}
                                        onChange={handleChange}
                                    />
                                    {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="add-shop-address" className="col-form-label">
                                        Address
                                    </label>
                                    <textarea
                                        className="form-control"
                                        id="add-shop-address"
                                        name="address"
                                        value={inputs.address || ""}
                                        onChange={handleChange}
                                    />
                                    {errors.address && <span style={{ color: "red" }}>{errors.address}</span>}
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
                                        Add Shop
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

export default AddShopComponent;