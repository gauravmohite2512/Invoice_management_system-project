import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { baseUrl } from "../../../api/API";

const UpdateInvoicePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const userToken = localStorage.getItem("user-token");

    const [loading, setLoading] = useState(true);
    const [invoiceTypes, setInvoiceTypes] = useState([{ Select: "Select" }]);
    const [selectedInvoiceType, setSelectedInvoiceType] = useState("Select");
    const [invoiceVendors, setInvoiceVendors] = useState([{ Select: "Select" }]);
    const [selectedInvoiceVendor, setSelectedInvoiceVendor] = useState("Select");
    const [vendorShops, setVendorShops] = useState([{ Select: "Select" }]);
    const [selectedVendorShop, setSelectedVendorShop] = useState("Select");
    const [lastPaymentDetails, setLastPaymentDetails] = useState({
        last_payment_date: null,
        last_payment_amount: null,
        average_payment_amount: null,
    });
    const [invoiceDocument, setInvoiceDocument] = useState(null);
    const [inputs, setInputs] = useState({});
    const [errors, setErrors] = useState({});

    const config = {
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${userToken}`,
        },
    };

    const getInvoiceTypes = async () => {
        const response = await axios.get(baseUrl + "vendor/type", config);
        const data = response.data.data;
        const typeOptions = data.map((value) => ({ [value]: value }));
        setInvoiceTypes([{ Select: "Select" }, ...typeOptions]);
    };

    const getInvoiceVendor = async (value, selectedVendorId = "Select") => {
        const response = await axios.get(baseUrl + "vendor/type/" + value, config);
        const data = response.data.data;
        const vendorOptions = data.map((vendor) => ({ [vendor.id]: vendor.name }));
        setInvoiceVendors([{ Select: "Select" }, ...vendorOptions]);
        setSelectedInvoiceVendor(String(selectedVendorId));
    };

    const getVendorShops = async (value, selectedShopId = "Select") => {
        const response = await axios.get(
            baseUrl + "shop/getShopsByVendor/" + value,
            config
        );
        const data = response.data;
        const shopOptions = data.map((shop) => ({ [shop.id]: shop.name }));
        setVendorShops([{ Select: "Select" }, ...shopOptions]);
        setSelectedVendorShop(String(selectedShopId));
    };

    const getPreviousBillData = async (shopId, vendorId) => {
        if (!shopId || !vendorId || shopId === "Select" || vendorId === "Select") {
            return;
        }

        const response = await axios.get(
            baseUrl + "payments/" + shopId + "/" + vendorId,
            config
        );
        setLastPaymentDetails(response.data);
    };

    const loadInvoice = async () => {
        try {
            const response = await axios.get(baseUrl + "invoice/" + id, config);
            const invoice = response.data.data;

            setInputs({
                received_mode: invoice.received_mode,
                reference_no: invoice.reference_no,
                received_date: invoice.received_date,
                generated_date: invoice.generated_date,
                due_date: invoice.due_date,
                current_due_amount: invoice.current_due_amount,
                previous_balance: invoice.previous_balance,
                late_payment_charges: invoice.late_payment_charges,
                other_charges: invoice.other_charges,
                payment_status: String(invoice.payment_status),
                invoice_attached: String(invoice.invoice_attached),
            });

            setSelectedInvoiceType(invoice.vendor.type);
            await getInvoiceVendor(invoice.vendor.type, invoice.vendor.id);
            await getVendorShops(invoice.vendor.id, invoice.shop.id);
            await getPreviousBillData(invoice.shop.id, invoice.vendor.id);
        } catch (error) {
            toast.error("Unable to load invoice details");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const initialize = async () => {
            try {
                await getInvoiceTypes();
                await loadInvoice();
            } catch (error) {
                setLoading(false);
                toast.error("Unable to initialize invoice edit page");
            }
        };

        initialize();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const handleInvoiceTypeChange = async (event) => {
        const value = event.target.value;
        setSelectedInvoiceType(value);
        setSelectedInvoiceVendor("Select");
        setSelectedVendorShop("Select");
        setVendorShops([{ Select: "Select" }]);
        await getInvoiceVendor(value);
    };

    const handleInvoiceVendorChange = async (event) => {
        const value = event.target.value;
        setSelectedInvoiceVendor(value);
        setSelectedVendorShop("Select");
        await getVendorShops(value);
    };

    const handleVendorShopChange = async (event) => {
        const value = event.target.value;
        setSelectedVendorShop(value);
        await getPreviousBillData(value, selectedInvoiceVendor);
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        setInputs((values) => ({ ...values, [name]: value }));
    };

    const handleChangeFile = (event) => {
        setInvoiceDocument(event.target.files[0] || null);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const nextErrors = {};

        if (selectedInvoiceType === "Select") {
            nextErrors.biller_type = "Please select vendor type";
        }
        if (selectedInvoiceVendor === "Select") {
            nextErrors.biller_name = "Please select vendor name";
        }
        if (selectedVendorShop === "Select") {
            nextErrors.shop = "Please select shop";
        }
        if (!inputs.received_mode || inputs.received_mode === "Select") {
            nextErrors.received_mode = "Please select invoice received mode";
        }
        if (!inputs.reference_no) {
            nextErrors.reference_no = "Invoice reference number is required";
        }
        if (!inputs.received_date) {
            nextErrors.received_date = "Invoice received date is required";
        }
        if (!inputs.generated_date) {
            nextErrors.generated_date = "Invoice generated date is required";
        }
        if (!inputs.due_date) {
            nextErrors.due_date = "Invoice due date is required";
        }
        if (inputs.current_due_amount === "" || inputs.current_due_amount === undefined) {
            nextErrors.current_due_amount = "Invoice current due amount is required";
        }
        if (inputs.previous_balance === "" || inputs.previous_balance === undefined) {
            nextErrors.previous_balance = "Invoice previous balance is required";
        }
        if (
            inputs.late_payment_charges === "" ||
            inputs.late_payment_charges === undefined
        ) {
            nextErrors.late_payment_charges =
                "Invoice late payment charges is required";
        }
        if (inputs.other_charges === "" || inputs.other_charges === undefined) {
            nextErrors.other_charges = "Invoice other charges is required";
        }
        if (!inputs.payment_status || inputs.payment_status === "Select") {
            nextErrors.payment_status = "Please select invoice payment status";
        }
        if (!inputs.invoice_attached || inputs.invoice_attached === "Select") {
            nextErrors.invoice_attached =
                "Please select if you want to attach invoice document";
        }
        if (inputs.invoice_attached === "1" && !invoiceDocument) {
            nextErrors.invoice_document =
                "Please add invoice document or select No";
        }

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            return;
        }

        setErrors({});

        const data = new FormData();
        data.append("shop_id", selectedVendorShop);
        data.append("vendor_id", selectedInvoiceVendor);
        data.append("received_mode", inputs.received_mode);
        data.append("reference_no", inputs.reference_no);
        data.append("received_date", inputs.received_date);
        data.append("generated_date", inputs.generated_date);
        data.append("due_date", inputs.due_date);
        data.append("current_due_amount", inputs.current_due_amount);
        data.append("previous_balance", inputs.previous_balance);
        data.append("late_payment_charges", inputs.late_payment_charges);
        data.append("other_charges", inputs.other_charges);
        data.append("payment_status", inputs.payment_status);
        data.append("invoice_attached", inputs.invoice_attached);

        if (inputs.invoice_attached === "1" && invoiceDocument) {
            data.append("invoice_document", invoiceDocument);
        }

        try {
            await axios.post(baseUrl + "invoice/" + id, data, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${userToken}`,
                },
            });

            toast.success("Invoice updated successfully");
            navigate(-1);
        } catch (error) {
            toast.error(
                error.response?.data?.errors ||
                    error.response?.data?.message ||
                    "Invoice update failed"
            );
        }
    };

    if (loading) {
        return (
            <div
                className="d-flex justify-content-center align-items-center"
                style={{ height: "70vh" }}
            >
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <>
            <h2>Update Invoice</h2>
            <div className="card bg-white p-3">
                <form method="post" onSubmit={handleSubmit}>
                    <div className="row mb-3">
                        <label htmlFor="biller_type" className="col-sm-2 col-form-label">
                            Vendor/Biller Type
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                value={selectedInvoiceType}
                                onChange={handleInvoiceTypeChange}
                            >
                                {invoiceTypes.map((item) => (
                                    <option
                                        key={Object.keys(item)[0]}
                                        value={Object.keys(item)[0]}
                                    >
                                        {Object.keys(item)[0]}
                                    </option>
                                ))}
                            </select>
                            {errors.biller_type && (
                                <span style={{ color: "red" }}>{errors.biller_type}</span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label htmlFor="biller_name" className="col-sm-2 col-form-label">
                            Vendor/Biller Name
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                value={selectedInvoiceVendor}
                                onChange={handleInvoiceVendorChange}
                            >
                                {invoiceVendors.map((item) => (
                                    <option
                                        key={Object.keys(item)[0]}
                                        value={Object.keys(item)[0]}
                                    >
                                        {Object.values(item)[0]}
                                    </option>
                                ))}
                            </select>
                            {errors.biller_name && (
                                <span style={{ color: "red" }}>{errors.biller_name}</span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label htmlFor="shop" className="col-sm-2 col-form-label">
                            Shop
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                value={selectedVendorShop}
                                onChange={handleVendorShopChange}
                            >
                                {vendorShops.map((item) => (
                                    <option
                                        key={Object.keys(item)[0]}
                                        value={Object.keys(item)[0]}
                                    >
                                        {Object.values(item)[0]}
                                    </option>
                                ))}
                            </select>
                            {errors.shop && (
                                <span style={{ color: "red" }}>{errors.shop}</span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label htmlFor="received_mode" className="col-sm-2 col-form-label">
                            Invoice Recieved Mode
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                name="received_mode"
                                value={inputs.received_mode || "Select"}
                                onChange={handleChange}
                            >
                                <option value="Select">Select</option>
                                <option value="Email">Email</option>
                                <option value="Fax">Fax</option>
                            </select>
                            {errors.received_mode && (
                                <span style={{ color: "red" }}>{errors.received_mode}</span>
                            )}
                        </div>
                    </div>
                    {[
                        ["reference_no", "Invoice Reference No.", "text"],
                        ["received_date", "Invoice Recieved Date", "date"],
                        ["generated_date", "Invoice Date (Generated date)", "date"],
                        ["due_date", "Due Date", "date"],
                        ["current_due_amount", "Current Due Amount", "number"],
                        ["previous_balance", "Previous Balance", "number"],
                        ["late_payment_charges", "Late Payment Charges/interest", "number"],
                        ["other_charges", "Other Charges", "number"],
                    ].map(([name, label, type]) => (
                        <div className="row mb-3" key={name}>
                            <label htmlFor={name} className="col-sm-2 col-form-label">
                                {label}
                            </label>
                            <div className="col-sm-10">
                                <input
                                    type={type}
                                    className="form-control"
                                    id={name}
                                    name={name}
                                    value={inputs[name] || ""}
                                    onChange={handleChange}
                                />
                                {errors[name] && (
                                    <span style={{ color: "red" }}>{errors[name]}</span>
                                )}
                            </div>
                        </div>
                    ))}
                    <div className="row mb-3">
                        <label htmlFor="last_payment_date" className="col-sm-2 col-form-label">
                            Last Payment Date
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="text"
                                className="form-control"
                                id="last_payment_date"
                                placeholder={
                                    lastPaymentDetails.last_payment_date ||
                                    "No previous payment found"
                                }
                                disabled
                            />
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="last_payment_amount"
                            className="col-sm-2 col-form-label"
                        >
                            Last Payment Amount
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="text"
                                className="form-control"
                                id="last_payment_amount"
                                placeholder={
                                    lastPaymentDetails.last_payment_amount ||
                                    "No previous payment found"
                                }
                                disabled
                            />
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="average_payment_amount"
                            className="col-sm-2 col-form-label"
                        >
                            Average Amount
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="text"
                                className="form-control"
                                id="average_payment_amount"
                                placeholder={
                                    lastPaymentDetails.average_payment_amount ||
                                    "No previous payment found"
                                }
                                disabled
                            />
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label htmlFor="payment_status" className="col-sm-2 col-form-label">
                            Payment Status
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                name="payment_status"
                                value={inputs.payment_status || "Select"}
                                onChange={handleChange}
                            >
                                <option value="Select">Select</option>
                                <option value="1">Paid</option>
                                <option value="0">Not Paid</option>
                            </select>
                            {errors.payment_status && (
                                <span style={{ color: "red" }}>{errors.payment_status}</span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label htmlFor="invoice_attached" className="col-sm-2 col-form-label">
                            Invoice Attached
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                id="invoice_attached"
                                name="invoice_attached"
                                value={inputs.invoice_attached || "Select"}
                                onChange={handleChange}
                            >
                                <option value="Select">Select</option>
                                <option value="1">Yes</option>
                                <option value="0">No</option>
                            </select>
                            {errors.invoice_attached && (
                                <span style={{ color: "red" }}>{errors.invoice_attached}</span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label htmlFor="invoice_document" className="col-sm-2 col-form-label">
                            Invoice Document
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="file"
                                className="form-control"
                                id="invoice_document"
                                name="invoice_document"
                                onChange={handleChangeFile}
                            />
                            {errors.invoice_document && (
                                <span style={{ color: "red" }}>
                                    {errors.invoice_document}
                                </span>
                            )}
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary me-2">
                        Update Invoice
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => navigate(-1)}
                    >
                        Cancel
                    </button>
                </form>
            </div>
        </>
    );
};

export default UpdateInvoicePage;
