import FormatedDateComponent from "../../common/FormatedDateComponent";
import axios from "axios";
import { baseUrl } from "../../../api/API";
import { toast } from 'react-toastify';

const ShopTableComponent = (props) => {

    const updateStatus = (id, status) => {
        const userToken = localStorage.getItem('user-token');
        const url = baseUrl + 'shop/changeStatus/' + id;

        const config = {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${userToken}`
            }
        };

        axios.put(url, {
            "status": status
        }, config).then((response) => {
            toast.success("Shop Updated Successfully");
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
                        <th scope="col">Address</th>
                        <th scope="col">Status</th>
                        <th scope="col">Added Date</th>
                        <th scope="col">Updated Date</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {props.shops.data.map((shop, index) => {

                        const status = shop.status === 1 ? <span className="badge text-bg-success">Active</span> : <span className="badge text-bg-danger">Suspended</span>;
                        const button =
                            shop.status === 0
                                ?
                                <button onClick={() => { updateStatus(shop.id, 1); }} className="btn btn-sm btn-outline-success">
                                    <i className="bi bi-check-circle" />
                                </button>
                                :
                                <button onClick={() => { updateStatus(shop.id, 0); }} className="btn btn-sm btn-outline-danger">
                                    <i className="bi bi-ban" />
                                </button>;
                        return (
                            <tr key={index}>
                                <th scope="row">{(index + 1) + parseInt(props.shops.current_page - 1 + "0")}</th>
                                <td>{shop.name}</td>
                                <td>{shop.address}</td>
                                <td>{status}</td>
                                <td><FormatedDateComponent date={shop.created_at} /></td>
                                <td><FormatedDateComponent date={shop.updated_at} /></td>
                                <td>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-outline-warning me-2"
                                        data-bs-toggle="modal"
                                        data-bs-target="#editShopModel"
                                        data-bs-whatever="@mdo"
                                        onClick={() => {
                                            props.setSelectedShop(shop);
                                            props.setInputs(shop);
                                        }}
                                    >
                                        <i className="bi bi-pencil-square" />
                                    </button>
                                    {button}
                                </td>
                            </tr>
                        );
                    })}
                    <tr>
                        <td colSpan={7} className="pt-3">
                            <div className="d-flex justify-content-between">
                                <p>
                                    Showing <b>{props.shops.from}</b> to <b>{props.shops.to}</b> results of total <b>{props.shops.total}</b>
                                </p>
                                <div
                                    className="btn-group btn-group-sm"
                                    role="group"
                                    aria-label="Small button group"
                                >
                                    <button key={"previous"} type="button" onClick={() => props.getData(props.shops.prev_page_url)} className="btn btn-outline-primary">
                                        Previous
                                    </button>
                                    {props.shops.links.map(
                                        (link, index, links) => {
                                            if (index !== 0 && index !== links.length - 1) {
                                                return (
                                                    <button
                                                        key={index}
                                                        type="button"
                                                        onClick={() => props.getData(link.url)}
                                                        className={props.shops.current_page == link.label ? "btn btn-primary" : "btn btn-outline-primary"}>
                                                        {link.label}
                                                    </button>);
                                            }
                                        }
                                    )}
                                    <button key={"next"} type="button" onClick={() => props.getData(props.shops.next_page_url)} className="btn btn-outline-primary">
                                        Next
                                    </button>
                                </div>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>

        </>
    )
}

export default ShopTableComponent;