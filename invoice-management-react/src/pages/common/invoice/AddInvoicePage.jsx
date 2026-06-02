import { useEffect, useState } from "react";
import axios from "axios";
import { baseUrl } from "../../../api/API";
import { toast } from "react-toastify";

const AddInvoicePage = () => {
    const [invoiceTpyes, setInvoiceTypes] = useState([{ Select: "Select" }]);
    const [selectedInvoiceTpyes, setSelectedInvoiceTypes] = useState("Select");
    const [invoiceVendors, setInvoiceVendors] = useState([
        { Select: "Select" },
    ]);
    const [selectednvoiceVendors, setSelectedInvoiceVendors] =
        useState("Select");
    const [vendorShops, setVendorShops] = useState([{ Select: "Select" }]);
    const [selectedVendorShops, setSelectedVendorShops] = useState("Select");
    const [lastPaymentDetails, setLastPaymentDetails] = useState({
        last_payment_date: null,
        last_payment_amount: null,
        average_payment_amount: null,
    });
    const [invoiceDocument, setInvoiceDocument] = useState(null);
    const [ocrDocument, setOcrDocument] = useState(null);
    const [ocrLoading, setOcrLoading] = useState(false);
    const [ocrResult, setOcrResult] = useState(null);
    const [inputs, setInputs] = useState({});
    const [errors, setErrors] = useState({});

    const userToken = localStorage.getItem("user-token");

    const config = {
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${userToken}`,
        },
    };

    const getInvoiceTypes = async () => {
        let url = baseUrl + "vendor/type";

        const response = await axios.get(url, config);

        const data = await response.data.data;

        let objArr = [];

        data.map((v) => {
            objArr.push({ [v]: v });
        });
        setInvoiceVendors([{"Select": "Select"}]);
        setVendorShops([{"Select": "Select"}]);
        setInvoiceTypes([{ Select: "Select" }, ...objArr]);
    };

    const getInvoiceVendor = async (value) => {
        let url = baseUrl + "vendor/type/" + value;

        const response = await axios.get(url, config);

        const data = await response.data.data;

        let objArr = [];

        data.map((v) => {
            objArr.push({ [v.id]: v.name });
        });
        setVendorShops([{ Select: "Select" }]);
        setInvoiceVendors([{ Select: "Select" }, ...objArr]);
    };

    const getVendorShops = async (value) => {
        let url = baseUrl + "shop/getShopsByVendor/" + value;

        const response = await axios.get(url, config);

        const data = await response.data;

        let objArr = [];

        data.map((v) => {
            objArr.push({ [v.id]: v.name });
        });
        setVendorShops([{ Select: "Select" }, ...objArr]);
    };

    const getPreviousBillData = async () => {
        let url =
            baseUrl +
            "payments/" +
            selectedVendorShops +
            "/" +
            selectednvoiceVendors;
        const response = await axios.get(url, config);
        const data = await response.data;

        setLastPaymentDetails(data);
    };

    useEffect(() => {
        getInvoiceTypes();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleInvoiceTypeChange = (event) => {
        setSelectedInvoiceTypes(event.target.data);
        getInvoiceVendor(event.target.value);
    };

    const handleInvoiceVendorChange = (event) => {
        setSelectedInvoiceVendors(event.target.value);
        getVendorShops(event.target.value);
    };

    const handleVendorShopChange = (event) => {
        setSelectedVendorShops(event.target.value);
        getPreviousBillData();
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const errors = {};

        if (selectedInvoiceTpyes === "Select") {
            errors.biller_type = "Please select vendor type";
        }
        if (selectednvoiceVendors === "Select") {
            errors.biller_name = "Please select vendor name";
        }
        if (selectedVendorShops === "Select") {
            errors.shop = "Please select shop";
        }
        if (!inputs.received_mode || inputs.received_mode === "Select") {
            errors.received_mode = "Please select invoice received mode";
        }
        if (!inputs.reference_no) {
            errors.reference_no = "Invoice reference number is required";
        }
        if (!inputs.received_date) {
            errors.received_date = "Invoice received date is required";
        }
        if (!inputs.generated_date) {
            errors.generated_date = "Invoice generated date is required";
        }
        if (!inputs.due_date) {
            errors.due_date = "Invoice due date is required";
        }
        if (!inputs.current_due_amount) {
            errors.current_due_amount =
                "Invoice current due amount is required";
        }
        if (!inputs.previous_balance) {
            errors.previous_balance = "Invoice previous balance is required";
        }
        if (!inputs.late_payment_charges) {
            errors.late_payment_charges =
                "Invoice late payment charges is required";
        }
        if (!inputs.other_charges) {
            errors.other_charges = "Invoice other charges is required";
        }
        if (!inputs.payment_status || inputs.payment_status === "Select") {
            errors.payment_status = "Please select invoice payment status";
        }
        if (!inputs.invoice_attached || inputs.invoice_attached === "Select") {
            errors.invoice_attached =
                "Please select if you want to attached invoice document";
        }

        if (inputs.invoice_attached === "1" && invoiceDocument === null) {
            errors.invoice_document = "Please add invoice document";
        }

        if (Object.keys(errors).length === 0) {
            setErrors({});

            let data = new FormData();
            data.append("shop_id", selectedVendorShops);
            data.append("vendor_id", selectednvoiceVendors);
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
            if (inputs.invoice_attached == 1) {
                data.append("invoice_document", invoiceDocument);
            }
            
            const addInvoiceAPI = baseUrl + 'invoice';

            const config = {
                headers: {
                    'content-type': 'multipart/form-data',
                    Authorization: `Bearer ${userToken}`
                },
            };

            axios.post(addInvoiceAPI, data, config).then(() => {
                setInputs({});
                toast.success("Invoice Add Successfully");
            }).catch((error) => {
                toast.error(error.response.data.errors);
            });
        } else {
            setErrors(errors);
        }
    };

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInputs((values) => ({ ...values, [name]: value }));
    };

    function handleChangeFile(event) {
        setInvoiceDocument(event.target.files[0]);
    }

    const handleOcrFileChange = (event) => {
        setOcrDocument(event.target.files[0] || null);
    };

    const handleExtract = async () => {
        if (!ocrDocument) {
            toast.error("Please choose an image or PDF to extract.");
            return;
        }

        const formData = new FormData();
        formData.append("document", ocrDocument);
        setOcrLoading(true);

        try {
            const response = await axios.post(`${baseUrl}invoice/extract`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${userToken}`,
                },
            });

            const extracted = response.data.data;
            setOcrResult(extracted);
            setInputs((values) => ({
                ...values,
                reference_no: extracted.invoice_no || values.reference_no || "",
                generated_date: extracted.date || values.generated_date || "",
                current_due_amount: extracted.total || values.current_due_amount || "",
            }));
            toast.success("Invoice details extracted successfully.");
        } catch (error) {
            const message =
                error.response?.data?.error ||
                error.response?.data?.message ||
                error.response?.data?.errors ||
                "Unable to extract text from the selected file.";
            toast.error(message);
        } finally {
            setOcrLoading(false);
        }
    };

    return (
        <>
            <h2>Add Invoice</h2>
            <div className="card bg-white p-3">
                <form method="post" onSubmit={handleSubmit}>
                    <div className="row mb-4">
                        <label
                            htmlFor="ocr_document"
                            className="col-sm-2 col-form-label"
                        >
                            OCR Extract
                        </label>
                        <div className="col-sm-10">
                            <div className="border rounded-4 p-3 bg-light">
                                <p className="mb-2 fw-semibold">
                                    Upload an invoice image or PDF to autofill key fields
                                </p>
                                <div className="d-flex flex-column flex-md-row gap-2">
                                    <input
                                        type="file"
                                        className="form-control"
                                        id="ocr_document"
                                        accept=".jpg,.jpeg,.png,.webp,.pdf"
                                        onChange={handleOcrFileChange}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-outline-primary"
                                        onClick={handleExtract}
                                        disabled={ocrLoading}
                                    >
                                        {ocrLoading ? "Extracting..." : "Extract Text"}
                                    </button>
                                </div>
                                <small className="text-muted d-block mt-2">
                                    Detected values will fill invoice number, invoice date, and total amount.
                                </small>
                                {ocrResult && (
                                    <div className="mt-3 rounded-3 border bg-white p-3">
                                        <div className="row g-2">
                                            <div className="col-md-4">
                                                <strong>Invoice No:</strong>{" "}
                                                {ocrResult.invoice_no || "Not found"}
                                            </div>
                                            <div className="col-md-4">
                                                <strong>Date:</strong>{" "}
                                                {ocrResult.date || "Not found"}
                                            </div>
                                            <div className="col-md-4">
                                                <strong>Total:</strong>{" "}
                                                {ocrResult.total || "Not found"}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="biller_type"
                            className="col-sm-2 col-form-label"
                        >
                            Vendor/Biller Type
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                aria-label="Default select example"
                                onChange={handleInvoiceTypeChange}
                            >
                                {invoiceTpyes.map((v) => {
                                    return (
                                        <option
                                            key={Object.keys(v)[0]}
                                            value={Object.keys(v)[0]}
                                        >
                                            {Object.keys(v)[0]}
                                        </option>
                                    );
                                })}
                            </select>
                            {errors.biller_type && (
                                <span style={{ color: "red" }}>
                                    {errors.biller_type}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="biller_name"
                            className="col-sm-2 col-form-label"
                        >
                            Vendor/Biller Name
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                aria-label="Default select example"
                                onChange={handleInvoiceVendorChange}
                            >
                                {invoiceVendors.map((v) => {
                                    return (
                                        <option
                                            key={Object.keys(v)[0]}
                                            value={Object.keys(v)[0]}
                                        >
                                            {Object.values(v)[0]}
                                        </option>
                                    );
                                })}
                            </select>
                            {errors.biller_name && (
                                <span style={{ color: "red" }}>
                                    {errors.biller_name}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="shop"
                            className="col-sm-2 col-form-label"
                        >
                            Shop
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                aria-label="Default select example"
                                onChange={handleVendorShopChange}
                            >
                                {vendorShops.map((v) => {
                                    return (
                                        <option
                                            key={Object.keys(v)[0]}
                                            value={Object.keys(v)[0]}
                                        >
                                            {Object.values(v)[0]}
                                        </option>
                                    );
                                })}
                            </select>
                            {errors.shop && (
                                <span style={{ color: "red" }}>
                                    {errors.shop}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="received_mode"
                            className="col-sm-2 col-form-label"
                        >
                            Invoice Recieved Mode
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                aria-label="Default select example"
                                name="received_mode"
                                onChange={handleChange}
                            >
                                <option selected value={"Select"}>
                                    Select
                                </option>
                                <option value={"Email"}>Email</option>
                                <option value={"Fax"}>Fax</option>
                            </select>
                            {errors.received_mode && (
                                <span style={{ color: "red" }}>
                                    {errors.received_mode}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="reference_no"
                            className="col-sm-2 col-form-label"
                        >
                            Invoice Reference No.
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="text"
                                className="form-control"
                                id="reference_no"
                                name="reference_no"
                                value={inputs.reference_no || ""}
                                onChange={handleChange}
                            />
                            {errors.reference_no && (
                                <span style={{ color: "red" }}>
                                    {errors.reference_no}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="received_date"
                            className="col-sm-2 col-form-label"
                        >
                            Invoice Recieved Date
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="date"
                                className="form-control"
                                id="received_date"
                                name="received_date"
                                value={inputs.received_date || ""}
                                onChange={handleChange}
                            />
                            {errors.received_date && (
                                <span style={{ color: "red" }}>
                                    {errors.received_date}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="generated_date"
                            className="col-sm-2 col-form-label"
                        >
                            Invoice Date (Generated date)
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="date"
                                className="form-control"
                                id="generated_date"
                                name="generated_date"
                                value={inputs.generated_date || ""}
                                onChange={handleChange}
                            />
                            {errors.generated_date && (
                                <span style={{ color: "red" }}>
                                    {errors.generated_date}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="due_date"
                            className="col-sm-2 col-form-label"
                        >
                            Due Date
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="date"
                                className="form-control"
                                id="due_date"
                                name="due_date"
                                value={inputs.due_date || ""}
                                onChange={handleChange}
                            />
                            {errors.due_date && (
                                <span style={{ color: "red" }}>
                                    {errors.due_date}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="current_due_amount"
                            className="col-sm-2 col-form-label"
                        >
                            Current Due Amount
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="number"
                                className="form-control"
                                id="current_due_amount"
                                name="current_due_amount"
                                value={inputs.current_due_amount || ""}
                                onChange={handleChange}
                            />
                            {errors.current_due_amount && (
                                <span style={{ color: "red" }}>
                                    {errors.current_due_amount}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="previous_balance"
                            className="col-sm-2 col-form-label"
                        >
                            Previous Balance
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="number"
                                className="form-control"
                                id="previous_balance"
                                name="previous_balance"
                                value={inputs.previous_balance || ""}
                                onChange={handleChange}
                            />
                            {errors.previous_balance && (
                                <span style={{ color: "red" }}>
                                    {errors.previous_balance}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="late_payment_charges"
                            className="col-sm-2 col-form-label"
                        >
                            Late Payment Charges/interest
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="number"
                                className="form-control"
                                id="late_payment_charges"
                                name="late_payment_charges"
                                value={inputs.late_payment_charges || ""}
                                onChange={handleChange}
                            />
                            {errors.late_payment_charges && (
                                <span style={{ color: "red" }}>
                                    {errors.late_payment_charges}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="other_charges"
                            className="col-sm-2 col-form-label"
                        >
                            Other Charges
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="number"
                                className="form-control"
                                id="other_charges"
                                name="other_charges"
                                value={inputs.other_charges || ""}
                                onChange={handleChange}
                            />
                            {errors.other_charges && (
                                <span style={{ color: "red" }}>
                                    {errors.other_charges}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="last_payment_date"
                            className="col-sm-2 col-form-label"
                        >
                            Last Payment Date
                        </label>
                        <div className="col-sm-10">
                            <input
                                type="number"
                                placeholder={
                                    lastPaymentDetails.last_payment_date
                                        ? lastPaymentDetails.last_payment_date
                                        : "No previous payment found"
                                }
                                className="form-control"
                                id="last_payment_date"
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
                                type="number"
                                placeholder={
                                    lastPaymentDetails.last_payment_amount
                                        ? lastPaymentDetails.last_payment_amount
                                        : "No previous payment found"
                                }
                                className="form-control"
                                id="last_payment_amount"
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
                                type="number"
                                placeholder={
                                    lastPaymentDetails.average_payment_amount
                                        ? lastPaymentDetails.average_payment_amount
                                        : "No previous payment found"
                                }
                                className="form-control"
                                id="average_payment_amount"
                                disabled
                            />
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="payment_status"
                            className="col-sm-2 col-form-label"
                        >
                            Payment Status
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                aria-label="Default select example"
                                name="payment_status"
                                onChange={handleChange}
                            >
                                <option selected value={"Select"}>
                                    Select
                                </option>
                                <option value={1}>Paid</option>
                                <option value={0}>Not Paid</option>
                            </select>
                            {errors.payment_status && (
                                <span style={{ color: "red" }}>
                                    {errors.payment_status}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="inputPassword3"
                            className="col-sm-2 col-form-label"
                        >
                            Invoice Attached
                        </label>
                        <div className="col-sm-10">
                            <select
                                className="form-select"
                                aria-label="Default select example"
                                id="invoice_attached"
                                name="invoice_attached"
                                onChange={handleChange}
                            >
                                <option selected value={"Select"}>
                                    Select
                                </option>
                                <option value={1}>Yes</option>
                                <option value={0}>No</option>
                            </select>
                            {errors.invoice_attached && (
                                <span style={{ color: "red" }}>
                                    {errors.invoice_attached}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="invoice_document"
                            className="col-sm-2 col-form-label"
                        >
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
                        Submit
                    </button>
                    {/* <button type="submit" className="btn btn-secondary">
                        Save as Draft
                    </button> */}
                </form>
            </div>
        </>
    );
};

export default AddInvoicePage;
