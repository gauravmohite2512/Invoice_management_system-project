import { useParams } from "react-router-dom";
import AddPaymentComponent from "../../../components/common/payment/AddPaymentComponent";
import InvoiceDetailsComponent from "../../../components/common/payment/InvoiceDetailsComponent";

const AddPaymentPage = () => {
    const params = useParams();

    return (
        <>
            <>
                <h2>Add Payment</h2>
                <div className="d-flex justify-content-between">
                    <InvoiceDetailsComponent id={params.id} />
                    <AddPaymentComponent id={params.id} />
                </div>
            </>
        </>
    );
};

export default AddPaymentPage;
