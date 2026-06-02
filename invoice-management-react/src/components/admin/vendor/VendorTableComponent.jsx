import FormatedDateComponent from "../../common/FormatedDateComponent";
import axios from "axios";
import { baseUrl } from "../../../api/API";
import { toast } from 'react-toastify';

const VendorTableComponent = (props) => {

    const updateStatus = (id, status) => {
        const userToken = localStorage.getItem('user-token');
        const url = baseUrl + 'vendor/changeStatus/' + id;

        const config = {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${userToken}`
            }
        };

        axios.put(url, {
            "status": status
        }, config).then((response) => {
            toast.success("Vendor Updated Successfully");
            props.getData();
        }).catch((error) => {
            toast.error(error.message);
        });
    }

    return (
        <>
            <table className="table mt-4 table-bordered table-striped">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Name</th>
                        <th scope="col">Type</th>
                        <th scope="col">Shops</th>
                        <th scope="col">Status</th>
                        <th scope="col">Added Date</th>
                        <th scope="col">Updated Date</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {props.data.data.map((vendor, index) => {
                        const status = vendor.status === 1 ? <span className="badge text-bg-success">Active</span> : <span className="badge text-bg-danger">Suspended</span>;
                        const button =
                            vendor.status === 0
                                ?
                                <button onClick={() => { updateStatus(vendor.id, 1); }} className="btn btn-sm btn-outline-success">
                                    <i className="bi bi-check-circle" />
                                </button>
                                :
                                <button onClick={() => { updateStatus(vendor.id, 0); }} className="btn btn-sm btn-outline-danger">
                                    <i className="bi bi-ban" />
                                </button>;
                        return (
                            <tr key={index}>
                                <th scope="row">{(index + 1) + parseInt(props.data.current_page - 1 + "0")}</th>
                                <td>{vendor.name}</td>
                                <td>{vendor.type}</td>
                                <td>{vendor.shops.map((shop) => shop.name).join(", ")}</td>
                                <td>{status}</td>
                                <td><FormatedDateComponent date={vendor.created_at} /></td>
                                <td><FormatedDateComponent date={vendor.updated_at} /></td>
                                <td>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-outline-warning me-2"
                                        data-bs-toggle="modal"
                                        data-bs-target="#editVendorModel"
                                        data-bs-whatever="@mdo"
                                        onClick={() => props.onEdit(vendor)}
                                    >
                                        <i className="bi bi-pencil-square" />
                                    </button>
                                    {button}
                                </td>
                            </tr>
                        );
                    })}
                    <tr>
                        <td colSpan={8} className="pt-3">
                            <div className="d-flex justify-content-between">
                                <p>
                                    Showing <b>{props.data.from}</b> to <b>{props.data.to}</b> results of total <b>{props.data.total}</b>
                                </p>
                                <div
                                    className="btn-group btn-group-sm"
                                    role="group"
                                    aria-label="Small button group"
                                >
                                    <button key={"previous"} type="button" onClick={() => props.getData(props.data.prev_page_url)} className="btn btn-outline-primary">
                                        Previous
                                    </button>
                                    {props.data.links.map(
                                        (link, index, links) => {
                                            if (index !== 0 && index !== links.length - 1) {
                                                return (
                                                    <button
                                                        key={index}
                                                        type="button"
                                                        onClick={() => props.getData(link.url)}
                                                        className={props.data.current_page == link.label ? "btn btn-primary" : "btn btn-outline-primary"}>
                                                        {link.label}
                                                    </button>);
                                            }
                                        }
                                    )}
                                    <button key={"next"} type="button" onClick={() => props.getData(props.data.next_page_url)} className="btn btn-outline-primary">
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
}

export default VendorTableComponent;
