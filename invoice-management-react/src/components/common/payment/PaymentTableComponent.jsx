import { useNavigate } from "react-router-dom";
import FormatedDateComponent from "../FormatedDateComponent";
import FormatedDateComponent2 from "../FormatedDateComponent2";
import axios from "axios";
import { toast } from "react-toastify";
import { baseUrl } from "../../../api/API";

const PaymentTableComponent = (props) => {
    const navigate = useNavigate();

    const updateFlag = (id, isFlag) => {
        const userToken = localStorage.getItem("user-token");

        axios
            .put(
                `${baseUrl}payment/updateIsFlag/${id}`,
                { is_flag: isFlag },
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${userToken}`,
                    },
                }
            )
            .then(() => {
                toast.success(
                    isFlag
                        ? "Payment flagged successfully"
                        : "Payment flag removed successfully"
                );
                if (props.getData) {
                    props.getData();
                }
            })
            .catch((error) => {
                toast.error(error.message);
            });
    };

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
                        <th scope="col">Due Date</th>
                        <th scope="col">Payment Date</th>
                        <th scope="col">Status</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {props.data.data.map((payment, index) => {
                        let badge = "";

                        switch (payment.payment_status) {
                            case 1:
                                badge = (
                                    <span className="badge text-bg-success">
                                        Paid
                                    </span>
                                );
                                break;
                            case 0:
                                badge = (
                                    <span className="badge text-bg-warning">
                                        Unpaid
                                    </span>
                                );
                                break;
                            case 2:
                                badge = (
                                    <span className="badge text-bg-danger">
                                        Flagged
                                    </span>
                                );
                                break;
                        }

                        return (
                            <tr key={index}>
                                <th scope="row">
                                    {index +
                                        1 +
                                        parseInt(
                                            props.data.current_page - 1 + "0"
                                        )}
                                </th>
                                <td>{payment.invoice.vendor.name}</td>
                                <td>{payment.invoice.vendor.type}</td>
                                <td>{payment.invoice.shop.name}</td>
                                <td>${payment.payment_amount}</td>
                                <td>
                                    <FormatedDateComponent2
                                        date={payment.invoice.due_date}
                                    />
                                </td>
                                <td>
                                    <FormatedDateComponent2
                                        date={payment.payment_date}
                                    />
                                </td>
                                <td>{badge}</td>
                                <td>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigate(
                                                "payment-details/" + payment.id
                                            )
                                        }
                                        className="btn btn-sm btn-outline-primary me-2"
                                    >
                                        <i className="bi bi-eye" />
                                    </button>
                                    {props.allowDownload && (
                                        <button
                                            onClick={() =>
                                                props.download(payment.id)
                                            }
                                            className="btn btn-sm btn-outline-success me-2"
                                        >
                                            <i className="bi bi-file-earmark-arrow-down" />
                                        </button>
                                    )}
                                    {props.allowFlagging && (
                                        <button
                                            className={
                                                payment.is_flag
                                                    ? "btn btn-sm btn-danger"
                                                    : "btn btn-sm btn-outline-danger"
                                            }
                                            onClick={() =>
                                                updateFlag(
                                                    payment.id,
                                                    payment.is_flag ? 0 : 1
                                                )
                                            }
                                        >
                                            <i className="bi bi-flag" />
                                        </button>
                                    )}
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

export default PaymentTableComponent;
