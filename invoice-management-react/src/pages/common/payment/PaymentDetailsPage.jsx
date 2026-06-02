import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { baseUrl } from "../../../api/API";
import axios from "axios";
import InvoiceDetailsComponent2 from "../../../components/common/payment/InvoiceDetailsComponent2";
import PaymentDetailsCompoent from "../../../components/common/payment/PaymentDetailsCompoent";

const PaymentDetailsPage = () => {
    const params = useParams();
    const [data, setData] = useState({});
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    const getData = (id) => {
        const userToken = localStorage.getItem("user-token");

        const config = {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${userToken}`,
            },
        };

        let url = baseUrl + "payment/" + id;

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
            <div className="d-flex justify-content-between">
                <InvoiceDetailsComponent2 data={data.invoice} />
                <PaymentDetailsCompoent data={data} />
            </div>
        </>
    );
};

export default PaymentDetailsPage;
