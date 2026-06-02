import { useState } from "react";
import { baseUrl } from "../../../api/API";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddPaymentComponent = (props) => {
    const [inputs, setInputs] = useState({});
    const [errors, setErrors] = useState({});
    const [paymentReciept, setPaymentReciept] = useState(null);
    const navigate = useNavigate();

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInputs((values) => ({ ...values, [name]: value }));
    };

    function handleChangeFile(event) {
        setPaymentReciept(event.target.files[0]);
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        const errors = {};

        if (!inputs.payment_amount) {
            errors.payment_amount = "Payment Amount is required";
        }

        if (!inputs.payment_date) {
            errors.payment_date = "Payment date is required";
        }

        if (!inputs.payment_mode || inputs.payment_mode === "Select") {
            errors.payment_mode = "Please select invoice payment mode";
        }

        if (!inputs.reference_no) {
            errors.reference_no = "Invoice reference no is required";
        }

        if (
            !inputs.total_outstanding_paid ||
            inputs.total_outstanding_paid === "Select"
        ) {
            errors.total_outstanding_paid =
                "Please select total outstanding paid";
        }
        if (!inputs.balance_amount) {
            errors.balance_amount = "Invoice balance amount is required";
        }

        if (
            !inputs.payment_reciept_attached ||
            inputs.payment_reciept_attached === "Select"
        ) {
            errors.payment_reciept_attached =
                "Please select payment reciept attached";
        }

        if (
            inputs.payment_reciept_attached === "1" &&
            paymentReciept === null
        ) {
            errors.payment_reciept = "Please add payment reciept";
        }

        if (Object.keys(errors).length === 0) {
            setErrors({});

            let data = new FormData();
            data.append("invoice_id", props.id);
            data.append("payment_amount", inputs.payment_amount);
            data.append("payment_date", inputs.payment_date);
            data.append("payment_mode", inputs.payment_mode);
            data.append("reference_no", inputs.reference_no);
            data.append(
                "total_outstanding_paid",
                inputs.total_outstanding_paid
            );
            data.append("payment_status", inputs.total_outstanding_paid);
            data.append("balance_amount", inputs.balance_amount);
            data.append(
                "payment_reciept_attached",
                inputs.payment_reciept_attached
            );
            if (inputs.payment_reciept_attached == 1) {
                data.append("payment_reciept", paymentReciept);
            }

            const userToken = localStorage.getItem("user-token");

            const addInvoiceAPI = baseUrl + "payment";

            const config = {
                headers: {
                    "content-type": "multipart/form-data",
                    Authorization: `Bearer ${userToken}`,
                },
            };

            axios
                .post(addInvoiceAPI, data, config)
                .then(() => {
                    setInputs({});
                    toast.success("Invoice Add Successfully");
                    navigate("/admin/payments");
                })
                .catch((error) => {
                    toast.error(error.response.data.errors);
                });
        } else {
            setErrors(errors);
        }
    };

    return (
        <>
            <div className="card bg-white w-100 p-3 ms-2">
                <form method="post" onSubmit={handleSubmit}>
                    <div className="row mb-3">
                        <label
                            htmlFor="payment_amount"
                            className="col-sm-5 col-form-label"
                        >
                            Payment Amount
                        </label>
                        <div className="col-sm-7">
                            <input
                                type="number"
                                className="form-control"
                                id="payment_amount"
                                name="payment_amount"
                                value={inputs.payment_amount || ""}
                                onChange={handleChange}
                            />
                            {errors.payment_amount && (
                                <span style={{ color: "red" }}>
                                    {errors.payment_amount}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Payment Date
                        </label>
                        <div className="col-sm-7">
                            <input
                                type="date"
                                className="form-control"
                                id="payment_date"
                                name="payment_date"
                                value={inputs.payment_date || ""}
                                onChange={handleChange}
                            />
                            {errors.payment_date && (
                                <span style={{ color: "red" }}>
                                    {errors.payment_date}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="inputPassword3"
                            className="col-sm-5 col-form-label"
                        >
                            Payment Mode
                        </label>
                        <div className="col-sm-7">
                            <select
                                className="form-select"
                                id="payment_mode"
                                name="payment_mode"
                                onChange={handleChange}
                            >
                                <option selected>Select</option>
                                <option value={"Cheques"}>Cheques</option>
                                <option value={"Cash"}>Cash</option>
                                <option value={"Debit Card"}>Debit Card</option>
                                <option value={"Credit Card"}>
                                    Credit Card
                                </option>
                            </select>
                            {errors.payment_mode && (
                                <span style={{ color: "red" }}>
                                    {errors.payment_mode}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Payment Reference No.
                        </label>
                        <div className="col-sm-7">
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
                            htmlFor="inputPassword3"
                            className="col-sm-5 col-form-label"
                        >
                            Total Outstanding Paid
                        </label>
                        <div className="col-sm-7">
                            <select
                                className="form-select"
                                aria-label="Default select example"
                                id="total_outstanding_paid"
                                name="total_outstanding_paid"
                                onChange={handleChange}
                            >
                                <option selected="">Select</option>
                                <option value={1}>Yes</option>
                                <option value={0}>No</option>
                            </select>
                            {errors.total_outstanding_paid && (
                                <span style={{ color: "red" }}>
                                    {errors.total_outstanding_paid}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Balance Amount(if any)
                        </label>
                        <div className="col-sm-7">
                            <input
                                type="number"
                                className="form-control"
                                id="balance_amount"
                                name="balance_amount"
                                value={inputs.balance_amount || ""}
                                onChange={handleChange}
                            />
                            {errors.balance_amount && (
                                <span style={{ color: "red" }}>
                                    {errors.balance_amount}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="inputPassword3"
                            className="col-sm-5 col-form-label"
                        >
                            Screenshot Attached
                        </label>
                        <div className="col-sm-7">
                            <select
                                className="form-select"
                                aria-label="Default select example"
                                id="payment_reciept_attached"
                                name="payment_reciept_attached"
                                onChange={handleChange}
                            >
                                <option>Select</option>
                                <option value={1}>Yes</option>
                                <option value={0}>No</option>
                            </select>
                            {errors.payment_reciept_attached && (
                                <span style={{ color: "red" }}>
                                    {errors.payment_reciept_attached}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="row mb-3">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Payment Screenshot
                        </label>
                        <div className="col-sm-7">
                            <input
                                type="file"
                                className="form-control"
                                id="payment_reciept"
                                name="payment_reciept"
                                onChange={handleChangeFile}
                            />
                            {errors.payment_reciept && (
                                <span style={{ color: "red" }}>
                                    {errors.payment_reciept}
                                </span>
                            )}
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Submit
                    </button>
                </form>
            </div>
        </>
    );
};

export default AddPaymentComponent;
