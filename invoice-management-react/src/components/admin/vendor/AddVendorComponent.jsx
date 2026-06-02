import { useRef, useState } from "react";
import axios from 'axios';
import { baseUrl } from "../../../api/API";
import { toast } from 'react-toastify';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';

const animatedComponents = makeAnimated();

const AddVendorComponent = (props) => {
    const [inputs, setInputs] = useState({});
    const [errors, setErrors] = useState({});
    const [selectedShops, setSelectedShops] = useState([]);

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
            error.name = "Please enter name of the vendor";
        }

        if (!inputs.type) {
            error.type = "Please enter type of vendor";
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

            const url = baseUrl + 'vendor';

            inputs.shops = selectedShops.map(item => item.value);

            axios.post(url, inputs, config).then((responce) => {
                props.getData();
                setInputs({});
                setSelectedShops([]);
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
                id="addVendorModel"
                tabIndex={-1}
                aria-labelledby="addVendorModelLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="addVendorModelLabel">
                                Add New Vendor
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
                                    <label htmlFor="add-vendor-name" className="col-form-label">
                                        Vendor Name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="add-vendor"
                                        name="name"
                                        value={inputs.name || ""}
                                        onChange={handleChange}
                                    />
                                    {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="add-vendor-type" className="col-form-label">
                                        Vendor Type
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="add-vendor-type"
                                        name="type"
                                        value={inputs.type || ""}
                                        onChange={handleChange}
                                    />
                                    {errors.type && <span style={{ color: "red" }}>{errors.type}</span>}
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="add-vendor-shop" className="col-form-label">
                                        Vendor Type
                                    </label>
                                    <Select
                                        closeMenuOnSelect={false}
                                        components={animatedComponents}
                                        isMulti
                                        options={props.options}
                                        value={selectedShops}
                                        onChange={(selectedShops) => setSelectedShops(selectedShops)}
                                    />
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
                                        Add Vendor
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

export default AddVendorComponent;