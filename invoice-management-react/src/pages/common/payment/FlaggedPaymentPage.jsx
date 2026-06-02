import { useEffect, useState } from "react";
import axios from "axios";
import { baseUrl } from "../../../api/API";
import PaymentTableComponent from "../../../components/common/payment/PaymentTableComponent";

const FlaggedPaymentPage = () => {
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

        const url = uri || `${baseUrl}payment/flagged`;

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
            <div
                className="d-flex justify-content-center align-items-center"
                style={{ height: "90vh", width: "80vw" }}
            >
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="d-flex justify-content-between w-100">
                <p className="h2 mb-0">Flagged Payments Dashboard</p>
            </div>
            <PaymentTableComponent
                data={data.data}
                getData={getData}
                allowDownload={false}
                allowFlagging={false}
            />
        </>
    );
};

export default FlaggedPaymentPage;
