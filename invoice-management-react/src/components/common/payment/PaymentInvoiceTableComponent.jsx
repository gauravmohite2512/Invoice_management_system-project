import { useNavigate } from "react-router-dom";
import FormatedDateComponent from "../FormatedDateComponent";
import FormatedDateComponent2 from "../FormatedDateComponent2";

const PaymentInvoiceTableComponent = (props) => {
    const navigate = useNavigate();

    return (
        <>
            <table className="table mt-4 table-bordered table-striped">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Biller Name</th>
                        <th scope="col">Type</th>
                        <th scope="col">Shops</th>
                        <th scope="col">Amount</th>
                        <th scope="col">Added Date</th>
                        <th scope="col">Due Date</th>
                        <th scope="col">Pay</th>
                    </tr>
                </thead>
                <tbody>
                    {props.data.data.map((invoice, index) => {
                        return (
                            <tr key={index}>
                                <th scope="row">
                                    {index +
                                        1 +
                                        parseInt(
                                            props.data.current_page - 1 + "0"
                                        )}
                                </th>
                                <td>{invoice.vendor.name}</td>
                                <td>{invoice.vendor.type}</td>
                                <td>{invoice.shop.name}</td>
                                <td>${invoice.current_due_amount}</td>
                                <td>
                                    <FormatedDateComponent
                                        date={invoice.created_at}
                                    />
                                </td>
                                <td>
                                    <FormatedDateComponent2
                                        date={invoice.due_date}
                                    />
                                </td>
                                <td>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigate(
                                                "add-payment/" + invoice.id
                                            )
                                        }
                                        className="btn btn-sm btn-outline-primary me-2"
                                    >
                                        Pay
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                    <tr>
                        <td colSpan={9} className="pt-3">
                            <div className="d-flex justify-content-between">
                                <p>
                                    Showing <b>{props.data.from}</b> to{" "}
                                    <b>{props.data.to}</b> results of total{" "}
                                    <b>{props.data.total}</b>
                                </p>
                                <div
                                    className="btn-group btn-group-sm"
                                    role="group"
                                    aria-label="Small button group"
                                >
                                    <button
                                        key={"previous"}
                                        type="button"
                                        onClick={() =>
                                            props.getData(
                                                props.data.prev_page_url
                                            )
                                        }
                                        className="btn btn-outline-primary"
                                    >
                                        Previous
                                    </button>
                                    {props.data.links.map(
                                        (link, index, links) => {
                                            if (
                                                index !== 0 &&
                                                index !== links.length - 1
                                            ) {
                                                return (
                                                    <button
                                                        key={index}
                                                        type="button"
                                                        onClick={() =>
                                                            props.getData(
                                                                link.url
                                                            )
                                                        }
                                                        className={
                                                            props.data
                                                                .current_page ==
                                                            link.label
                                                                ? "btn btn-primary"
                                                                : "btn btn-outline-primary"
                                                        }
                                                    >
                                                        {link.label}
                                                    </button>
                                                );
                                            }
                                        }
                                    )}
                                    <button
                                        key={"next"}
                                        type="button"
                                        onClick={() =>
                                            props.getData(
                                                props.data.next_page_url
                                            )
                                        }
                                        className="btn btn-outline-primary"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </>
    );
};

export default PaymentInvoiceTableComponent;
