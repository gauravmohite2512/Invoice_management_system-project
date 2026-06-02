/* eslint-disable react/prop-types */
import FormatedDateComponent from "../FormatedDateComponent";
import { useNavigate } from "react-router-dom";
import FormatedDateComponent2 from "../FormatedDateComponent2";
import axios from "axios";
import { baseUrl } from "../../../api/API";
import { toast } from "react-toastify";

const InvoiceTableComponent = (props) => {
    const navigate = useNavigate();

    const changeStatus = (id, s) => {
        const userToken = localStorage.getItem("user-token");
        const url = baseUrl + "invoice/updateStatus/" + id;

        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${userToken}`,
            },
        };

        axios
            .put(
                url,
                {
                    status: s,
                },
                config
            )
            .then((response) => {
                toast.success("Invoice Updated Successfully");
                props.getData();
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
                        <th scope="col">Added Date</th>
                        <th scope="col">Due Date</th>
                        <th scope="col">Status</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {props.data.data.map((invoice, index) => {
                        let badge = "";

                        switch (invoice.status) {
                            case 0:
                                badge = (
                                    <span className="badge text-bg-info">
                                        Added
                                    </span>
                                );
                                break;
                            case 1:
                                badge = (
                                    <span className="badge text-bg-warning">
                                        Unpaid
                                    </span>
                                );
                                break;
                            case 2:
                                badge = (
                                    <span className="badge text-bg-success">
                                        Paid
                                    </span>
                                );
                                break;
                            case 3:
                                badge = (
                                    <span className="badge text-bg-danger">
                                        Flagged
                                    </span>
                                );
                            case 4:
                                badge = (
                                    <span className="badge text-bg-success">
                                        Approved
                                    </span>
                                );
                                break;
                            case 5:
                                badge = (
                                    <span className="badge text-bg-danger">
                                        Disapproved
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
                                <td>{badge}</td>
                                <td>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigate(
                                                "invoice-details/" + invoice.id
                                            )
                                        }
                                        className="btn btn-sm btn-outline-primary me-2"
                                    >
                                        <i className="bi bi-eye" />
                                    </button>
                                    {props.allowEdit && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                navigate(
                                                    "update-invoice/" + invoice.id
                                                )
                                            }
                                            className="btn btn-sm btn-outline-warning me-2"
                                        >
                                            <i className="bi bi-pencil-square" />
                                        </button>
                                    )}
                                    {props.allowDownload && (
                                        <button
                                            onClick={() =>
                                                props.download(invoice.id)
                                            }
                                            className="btn btn-sm btn-outline-success me-2"
                                        >
                                            <i className="bi bi-file-earmark-arrow-down" />
                                        </button>
                                    )}
                                    {props.allowStatusToggle &&
                                        (invoice.status == 0 ||
                                        invoice.status == 5 ? (
                                            <button
                                                onClick={(event) => {
                                                    event.preventDefault();
                                                    changeStatus(invoice.id, 4);
                                                }}
                                                className="btn btn-sm btn-outline-success"
                                            >
                                                <i className="bi bi-check-circle" />
                                            </button>
                                        ) : (
                                            <button
                                                onClick={(event) => {
                                                    event.preventDefault();
                                                    changeStatus(invoice.id, 5);
                                                }}
                                                className="btn btn-sm btn-outline-danger"
                                            >
                                                <i className="bi bi-ban" />
                                            </button>
                                        ))}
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

export default InvoiceTableComponent;
