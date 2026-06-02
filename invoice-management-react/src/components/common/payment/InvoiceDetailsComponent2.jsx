import FormatedDateComponent2 from "../../../components/common/FormatedDateComponent2";

const InvoiceDetailsComponent2 = (props) => {
    const status = {
        0: "Added",
        1: "Unpaid",
        2: "Paid",
        3: "Flagged",
        4: "Approved",
    };

    return (
        <>
            <div className="card bg-white w-100 p-3 me-2">
                <div className="row mt-2">
                    <label className="col-sm-5 ">Invoice Clerk</label>
                    <div className="col-sm-7">{props.data.user.name}</div>
                </div>
                <div className="row mt-2">
                    <label className="col-sm-5 ">Shop</label>
                    <div className="col-sm-7">{props.data.shop.name}</div>
                </div>
                <div className="row mt-2">
                    <label className="col-sm-5 ">Vendor/Biller Type</label>
                    <div className="col-sm-7">{props.data.vendor.type}</div>
                </div>
                <div className="row mt-2">
                    <label className="col-sm-5 ">Vendor/Biller Name</label>
                    <div className="col-sm-7">{props.data.vendor.name}</div>
                </div>
                {/* <div className="row mt-2">
                                <label
                                   
                                    className="col-sm-5 "
                                >
                                    Invoice Recieved Mode
                                </label>
                                <div className="col-sm-7">
                                    {data.received_mode}
                                </div>
                            </div> */}
                <div className="row mt-2">
                    <label className="col-sm-5 ">Invoice Reference No.</label>
                    <div className="col-sm-7">{props.data.reference_no}</div>
                </div>
                <div className="row mt-2">
                    <label className="col-sm-5 ">Invoice Recieved Date</label>
                    <div className="col-sm-7">
                        <FormatedDateComponent2
                            date={props.data.received_date}
                        />
                    </div>
                </div>
                <div className="row mt-2">
                    <label className="col-sm-5 ">
                        Invoice Date (Generated date)
                    </label>
                    <div className="col-sm-7">
                        <FormatedDateComponent2
                            date={props.data.generated_date}
                        />
                    </div>
                </div>
                <div className="row mt-2">
                    <label className="col-sm-5 ">Due Date</label>
                    <div className="col-sm-7">
                        <FormatedDateComponent2 date={props.data.due_date} />
                    </div>
                </div>
                <div className="row mt-2">
                    <label className="col-sm-5 ">Current Due Amount</label>
                    <div className="col-sm-7">
                        ${props.data.current_due_amount}
                    </div>
                </div>
                <div className="row mt-2">
                    <label className="col-sm-5 ">Previous Balance</label>
                    <div className="col-sm-7">
                        ${props.data.previous_balance}
                    </div>
                </div>
                <div className="row mt-2">
                    <label className="col-sm-5 ">
                        Late Payment Charges/interest
                    </label>
                    <div className="col-sm-7">
                        ${props.data.late_payment_charges}
                    </div>
                </div>
                <div className="row mt-2">
                    <label className="col-sm-5 ">Other Charges</label>
                    <div className="col-sm-7">${props.data.other_charges}</div>
                </div>
                {/* <div className="row mt-2">
                        <label
                            
                            className="col-sm-5 "
                        >
                            Last Payment Date
                        </label>
                        <div className="col-sm-7">18-01-2024</div>
                    </div>
                    <div className="row mt-2">
                        <label
                            
                            className="col-sm-5 "
                        >
                            Last Payment Amount
                        </label>
                        <div className="col-sm-7">$1600</div>
                    </div>
                    <div className="row mt-2">
                        <label
                            
                            className="col-sm-5 "
                        >
                            Average Amount
                        </label>
                        <div className="col-sm-7">$1300</div>
                    </div> */}
                <div className="row mt-2">
                    <label className="col-sm-5 ">Status</label>
                    <div className="col-sm-7">{status[props.data.status]}</div>
                </div>
                {props.data.invoice_attached == 1 && (
                    <div className="row mt-2">
                        <label className="col-sm-5 ">Invoice Document</label>
                        <div className="col-sm-7">
                            <button
                                className="btn btn-primary"
                                onClick={(event) => {
                                    event.preventDefault();
                                    download(props.data.invoice_document);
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

export default InvoiceDetailsComponent2;
