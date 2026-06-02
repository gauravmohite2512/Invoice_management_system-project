import { useEffect, useState } from "react";
import { baseUrl } from "../../../api/API";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import PaymentTableComponent from "../../../components/common/payment/PaymentTableComponent";

const ManagePaymentPage = ({
    title = "Manage Payment",
    showDownloadButton = true,
    showAddButton = true,
    allowDownload = true,
    allowFlagging = false,
}) => {
    const [data, setData] = useState();
    const [isDataLoaded, setIsDataLoaded] = useState(false);
    const navigate = useNavigate();

    const getData = (uri) => {
        const userToken = localStorage.getItem("user-token");

        const config = {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${userToken}`,
            },
        };

        let url = baseUrl + "payment";

        if (uri !== undefined) {
            url = uri;
        }

        axios
            .get(url, config)
            .then((response) => {
                setData(response.data);
                setIsDataLoaded(true);
            })
            .catch(() => {});
    };

    useEffect(() => {
        getData();
    }, []);

    const download = (id) => {
        const userToken = localStorage.getItem("user-token");

        let url = baseUrl + "payments/download";

        if (id !== 0) {
            console.log(id);
            url = baseUrl + "payment/download/" + id;
        }

        axios
            .get(url, {
                headers: {
                    Authorization: `Bearer ${userToken}`,
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                responseType: "blob", // Set response type to 'blob' to receive binary data
            })
            .then((response) => {
                const blobUrl = window.URL.createObjectURL(
                    new Blob([response.data])
                );
                const link = document.createElement("a");
                const fileName = Date.now().toString() + "_payment.xlsx";
                link.href = blobUrl;
                link.setAttribute("download", fileName); // Set desired file name
                document.body.appendChild(link);
                link.click();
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
            <div className="d-flex justify-content-between w-100">
                <p className="h2">{title}</p>
                <div>
                    {showDownloadButton && (
                        <button
                            type="button"
                            className="btn btn-success me-2"
                            onClick={() => download(0)}
                        >
                            <i className="bi bi-file-earmark-arrow-down" /> Download
                        </button>
                    )}
                    {showAddButton && (
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => navigate("payment-list")}
                        >
                            <i className="fa-solid fa-plus" /> Add Payment
                        </button>
                    )}
                </div>
            </div>
            <PaymentTableComponent
                data={data.data}
                download={download}
                getData={getData}
                allowDownload={allowDownload}
                allowFlagging={allowFlagging}
            />
        </>
    );
};

export default ManagePaymentPage;
