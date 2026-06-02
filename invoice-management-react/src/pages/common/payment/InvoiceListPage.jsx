
import { useEffect, useState } from "react";
import { baseUrl } from "../../../api/API";
import axios from "axios";
import PaymentInvoiceTableComponent from "../../../components/common/payment/PaymentInvoiceTableComponent";

const InvoiceListPage = () => {
    const [data, setData] = useState();
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    const getData = (uri) => {
        const userToken = localStorage.getItem("user-token");

        const config = {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${userToken}`,
            },
        };

        let url = baseUrl + "invoice?payment_status=0&status=4";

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
            <div className="">
                <p className="h2">Invoice List</p>
            </div>

            <PaymentInvoiceTableComponent data={data.data} />
        </>
    );
};

export default InvoiceListPage;
