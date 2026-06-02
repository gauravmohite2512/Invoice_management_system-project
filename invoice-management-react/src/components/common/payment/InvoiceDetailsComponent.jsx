import { useEffect, useState } from "react";
import { baseUrl } from "../../../api/API";
import axios from "axios";
import FormatedDateComponent2 from "../../../components/common/FormatedDateComponent2";

const InvoiceDetailsComponent = (props) => {
    const [data, setData] = useState({});
    const [isDataLoaded, setIsDataLoaded] = useState(false);
    const status = {
        0: "Added",
        1: "Unpaid",
        2: "Paid",
        3: "Flagged",
    };

    const getData = (id) => {
        const userToken = localStorage.getItem("user-token");

        const config = {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${userToken}`,
            },
        };

        let url = baseUrl + "invoice/" + id;

        axios
            .get(url, config)
            .then((response) => {
                setData(response.data.data);
                setIsDataLoaded(true);
            })
            .catch((error) => {});
    };

    useEffect(() => {
        getData(props.id);
    }, []);

    const download = (filename) => {
        const apiUrl = `${baseUrl}invoice/invoiceDownload/${filename}`;
        const userToken = localStorage.getItem("user-token");
        const config = {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${userToken}`,
            },
            responseType: "blob",
        };

        // Make a GET request to the API endpoint to download the file
        axios
            .get(apiUrl, config)
            .then((response) => {
                // Create a blob URL from the response data
                const blobUrl = window.URL.createObjectURL(
                    new Blob([response.data])
                );

                // Create a link element for download
                const link = document.createElement("a");
                link.href = blobUrl;
                link.setAttribute("download", filename); // Set the filename for the downloaded file
                document.body.appendChild(link);

                // Trigger the download
                link.click();

                // Cleanup: Remove the link and revoke the URL
                document.body.removeChild(link);
                window.URL.revokeObjectURL(blobUrl);
            })
            .catch((error) => {
                console.error("Error downloading file:", error);
            });
    };
    if (!isDataLoaded) {
        return (
            <>
                <div
                    className="d-flex justify-content-center align-items-center"
                    style={{ width: "100%" }}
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
            <div className="card bg-white w-100 p-3 me-2">
                <form>
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Shop
                        </label>
                        <div className="col-sm-7">
                            <label htmlFor="">{data.shop.name}</label>
                        </div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputPassword3"
                            className="col-sm-5 col-form-label"
                        >
                            Vendor/Biller Type
                        </label>
                        <div className="col-sm-7">{data.vendor.type}</div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputPassword3"
                            className="col-sm-5 col-form-label"
                        >
                            Vendor/Biller Name
                        </label>
                        <div className="col-sm-7">{data.vendor.name}</div>
                    </div>
                    {/* <div className="row ">
                                <label
                                    htmlFor="inputPassword3"
                                    className="col-sm-5 col-form-label"
                                >
                                    Invoice Recieved Mode
                                </label>
                                <div className="col-sm-7">
                                    {data.received_mode}
                                </div>
                            </div> */}
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Invoice Reference No.
                        </label>
                        <div className="col-sm-7">{data.reference_no}</div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Invoice Recieved Date
                        </label>
                        <div className="col-sm-7">
                            <FormatedDateComponent2 date={data.received_date} />
                        </div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Invoice Date (Generated date)
                        </label>
                        <div className="col-sm-7">
                            <FormatedDateComponent2
                                date={data.generated_date}
                            />
                        </div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Due Date
                        </label>
                        <div className="col-sm-7">
                            <FormatedDateComponent2 date={data.due_date} />
                        </div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Current Due Amount
                        </label>
                        <div className="col-sm-7">
                            ${data.current_due_amount}
                        </div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Previous Balance
                        </label>
                        <div className="col-sm-7">${data.previous_balance}</div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Late Payment Charges/interest
                        </label>
                        <div className="col-sm-7">
                            ${data.late_payment_charges}
                        </div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Other Charges
                        </label>
                        <div className="col-sm-7">${data.other_charges}</div>
                    </div>
                    {/* <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Last Payment Date
                        </label>
                        <div className="col-sm-7">18-01-2024</div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Last Payment Amount
                        </label>
                        <div className="col-sm-7">$1600</div>
                    </div>
                    <div className="row ">
                        <label
                            htmlFor="inputEmail3"
                            className="col-sm-5 col-form-label"
                        >
                            Average Amount
                        </label>
                        <div className="col-sm-7">$1300</div>
                    </div> */}
                    <div className="row ">
                        <label
                            htmlFor="inputPassword3"
                            className="col-sm-5 col-form-label"
                        >
                            Status
                        </label>
                        <div className="col-sm-7">{status[data.status]}</div>
                    </div>
                    {data.invoice_attached == 1 && (
                        <div className="row ">
                            <label
                                htmlFor="inputEmail3"
                                className="col-sm-5 col-form-label"
                            >
                                Invoice Document
                            </label>
                            <div className="col-sm-7">
                                <button
                                    className="btn btn-primary"
                                    onClick={(event) => {
                                        event.preventDefault();
                                        download(data.invoice_document);
                                    }}
                                >
                                    View
                                </button>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </>
    );
};

export default InvoiceDetailsComponent;
