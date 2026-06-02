import { useEffect, useRef, useState } from "react";
import { baseUrl } from "../../../api/API";
import axios from "axios";
import { toast } from "react-toastify";
import VendorTableComponent from "../../../components/admin/vendor/VendorTableComponent";
import AddVendorComponent from "../../../components/admin/vendor/AddVendorComponent";
import UpdateVendorCompoent from "../../../components/admin/vendor/UpdateVendorCompoent";

const ManageVendorPage = () => {
    const [data, setData] = useState();
    const [isDataLoaded, setIsDataLoaded] = useState(false);
    const [shops, setShops] = useState([]);
    const [inputs, setInputs] = useState({});
    const [errors, setErrors] = useState({});
    const [selectedShops, setSelectedShops] = useState([]);
    const [selectedVendor, setSelectedVendor] = useState(null);
    const closeButtonRef = useRef(null); // Reference for the close button

    const getData = (uri) => {
        const userToken = localStorage.getItem("user-token");

        const config = {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${userToken}`,
            },
        };

        let url = baseUrl + "vendor";
        const url2 = baseUrl + "shop/all";

        if (uri !== undefined) {
            url = uri;
        }

        axios
            .get(url, config)
            .then((response) => {
                axios
                    .get(url2, config)
                    .then((res) => {
                        setShops(res.data.data);
                        setData(response.data);
                        setIsDataLoaded(true);
                    })
                    .catch(() => {});
            })
            .catch(() => {});
    };

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInputs((values) => ({ ...values, [name]: value }));
    };

    const handleEditVendor = (vendor) => {
        setSelectedVendor(vendor);
        setInputs({
            name: vendor.name || "",
            type: vendor.type || "",
        });
        setSelectedShops(
            (vendor.shops || []).map((shop) => ({
                value: shop.id,
                label: shop.name,
            }))
        );
        setErrors({});
    };

    const handleCloseEdit = () => {
        setInputs({});
        setErrors({});
        setSelectedShops([]);
        setSelectedVendor(null);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const error = {};

        if (!inputs.name) {
            error.name = "Please enter name of the vendor";
        }

        if (!inputs.type) {
            error.type = "Please enter type of vendor";
        }

        if (selectedShops.length === 0) {
            error.shops = "Please select at least one shop";
        }

        if (Object.keys(error).length === 0) {
            setErrors({});

            if (!selectedVendor?.id) {
                toast.error("Vendor not selected");
                return;
            }

            const userToken = localStorage.getItem("user-token");

            const config = {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${userToken}`,
                },
            };

            const url = baseUrl + "vendor/" + selectedVendor.id;
            const payload = {
                name: inputs.name,
                type: inputs.type,
                status: selectedVendor.status ?? 1,
                shops: selectedShops.map((item) => item.value),
            };

            axios
                .put(url, payload, config)
                .then((responce) => {
                    handleCloseEdit();
                    closeButtonRef.current.click();
                    getData();
                    toast.success(responce.data.message);
                })
                .catch((error) => {
                    const backendErrors = error.response?.data?.errors;
                    const firstError = backendErrors
                        ? Object.values(backendErrors).flat()[0]
                        : null;

                    toast.error(
                        firstError ||
                            error.response?.data?.message ||
                            "Vendor update failed"
                    );
                });
        } else {
            setErrors(error);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    if (!isDataLoaded) {
        return (
            <>
                <div
                    className="d-flex justify-content-center align-items-center"
                    style={{ height: "90vh", width: "80vw" }}
                >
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
                <p className="h2">Manage Vendors</p>
                <button
                    type="button"
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#addVendorModel"
                    data-bs-whatever="@mdo"
                >
                    <i className="fa-solid fa-plus" /> Add Vendor
                </button>
            </div>

            <VendorTableComponent
                data={data.data}
                getData={getData}
                onEdit={handleEditVendor}
            />
            <AddVendorComponent getData={getData} options={shops} />
            <UpdateVendorCompoent
                options={shops}
                selectedShops={selectedShops}
                setSelectedShops={setSelectedShops}
                closeButtonRef={closeButtonRef}
                inputs={inputs}
                errors={errors}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                handleClose={handleCloseEdit}
            />
        </>
    );
};

export default ManageVendorPage;
