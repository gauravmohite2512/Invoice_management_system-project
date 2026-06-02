import FormatedDateComponent2 from "../../../components/common/FormatedDateComponent2";

const PaymentDetailsCompoent = (props) => {
    const status = {
        0: "Unpaid",
        1: "Paid",
    };

    const totalOutstandingPaid = {
        0: "No",
        1: "Yes",
    };

    return (
        <>
            <div className="card bg-white w-100 p-3 me-2">
                <div className="row">
                    <label
                        
                        className="col-sm-5 "
                    >
                        Payment Reference Number
                    </label>
                    <div className="col-sm-7">{props.data.reference_no}</div>
                </div>
                <div className="row mt-2">
                    <label
                        
                        className="col-sm-5 "
                    >
                        Payment Mode
                    </label>
                    <div className="col-sm-7">{props.data.payment_mode}</div>
                </div>
                <div className="row mt-2">
                    <label
                        
                        className="col-sm-5 "
                    >
                        Payment Date
                    </label>
                    <div className="col-sm-7">
                        <FormatedDateComponent2
                            date={props.data.payment_date}
                        />
                    </div>
                </div>
                <div className="row mt-2">
                    <label
                        
                        className="col-sm-5 "
                    >
                        Payment Amount
                    </label>
                    <div className="col-sm-7">${props.data.payment_amount}</div>
                </div>
                <div className="row mt-2">
                    <label
                        
                        className="col-sm-5 "
                    >
                        Balance Amount
                    </label>
                    <div className="col-sm-7">${props.data.balance_amount}</div>
                </div>
                <div className="row mt-2">
                    <label
                        
                        className="col-sm-5 "
                    >
                        Total Outstanding Paid
                    </label>
                    <div className="col-sm-7">
                        {
                            totalOutstandingPaid[
                                props.data.total_outstanding_paid
                            ]
                        }
                    </div>
                </div>
                <div className="row mt-2">
                    <label
                        
                        className="col-sm-5 "
                    >
                        Payment Clerk
                    </label>
                    <div className="col-sm-7">{props.data.user.name}</div>
                </div>
                <div className="row mt-2">
                    <label
                        
                        className="col-sm-5 "
                    >
                        Payment Status
                    </label>
                    <div className="col-sm-7">
                        {status[props.data.payment_status]}
                    </div>
                </div>
                {props.data.payment_reciept_attached == 1 && (
                    <div className="row mt-2">
                        <label
                            
                            className="col-sm-5 "
                        >
                            Invoice Document
                        </label>
                        <div className="col-sm-7">
                            <button
                                className="btn btn-primary"
                                onClick={(event) => {
                                    event.preventDefault();
                                    download(props.data.payment_reciept);
                                }}
                            >
                                View
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default PaymentDetailsCompoent;
