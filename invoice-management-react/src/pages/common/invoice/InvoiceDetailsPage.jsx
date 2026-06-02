import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { baseUrl } from "../../../api/API";
import axios from "axios";
import FormatedDateComponent2 from "../../../components/common/FormatedDateComponent2";

const InvoiceDetailsPage = () => {
    const params = useParams();
    const [data, setData] = useState({});
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    const paymentStatus = {
        0: "Unpaid",
        1: "Paid",
    };

    const status = {
        0: "Added",
        1: "Unpaid",
        2: "Paid",
        3: "Flagged",
        4: "Approved"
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
        getData(params.id);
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
            <div className="card p-4">
                <div className="row">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Reference Number</div>
                    <div className="col-md-3">{data.reference_no}</div>
                    <div className="col-md-3"></div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Invoice Clerk</div>
                    <div className="col-md-3">{data.user.name}</div>
                    <div className="col-md-3"></div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Shop Name</div>
                    <div className="col-md-3">{data.shop.name}</div>
                    <div className="col-md-3"></div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Vendor Name</div>
                    <div className="col-md-3">{data.vendor.name}</div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Vendor Type</div>
                    <div className="col-md-3">{data.vendor.type}</div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Received Mode</div>
                    <div className="col-md-3">{data.received_mode}</div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Received Date</div>
                    <div className="col-md-3">
                        <FormatedDateComponent2 date={data.received_date} />
                    </div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Generated Date</div>
                    <div className="col-md-3">
                        <FormatedDateComponent2 date={data.generated_date} />
                    </div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Due Date</div>
                    <div className="col-md-3">
                        <FormatedDateComponent2 date={data.due_date} />
                    </div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Current Due Amount</div>
                    <div className="col-md-3">${data.current_due_amount}</div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Previous Balance</div>
                    <div className="col-md-3">${data.previous_balance}</div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Late Payment Charges</div>
                    <div className="col-md-3">${data.late_payment_charges}</div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Other Charges</div>
                    <div className="col-md-3">${data.other_charges}</div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Payment Status</div>
                    <div className="col-md-3">
                        {paymentStatus[data.payment_status]}
                    </div>
                </div>
                <div className="row mt-2">
                    <div className="col-md-3"></div>
                    <div className="col-md-3 fw-bold">Status</div>
                    <div className="col-md-3">{status[data.status]}</div>
                </div>
                {data.invoice_attached === 1 && (
                    <div className="row mt-2">
                        <div className="col-md-3"></div>
                        <div className="col-md-3 fw-bold">Invoice Document</div>
                        <div className="col-md-3">
                            <button
                                className="btn btn-primary btn-sm"
                                role="button"
                                onClick={() => download(data.invoice_document)}
                            >
                                Download
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default InvoiceDetailsPage;
