import { useEffect, useRef, useState } from "react";
import { baseUrl } from "../../../api/API";
import axios from 'axios';
import ShopTableComponent from "../../../components/admin/shop/ShopTableComponent";
import AddShopComponent from "../../../components/admin/shop/AddShopComponent";
import UpdateShopComponent from "../../../components/admin/shop/UpdateShopComponent";
import { toast } from 'react-toastify';

const ManageShopsPage = () => {
    const [data, setData] = useState();
    const [isDataLoaded, setIsDataLoaded] = useState(false);
    const [inputs, setInputs] = useState({});
    const [errors, setErrors] = useState({});
    const [selectedShop, setSelectedShop] = useState({});
    const closeButtonRef = useRef(null); // Reference for the close button

    const getData = (uri) => {

        const userToken = localStorage.getItem('user-token');

        const config = {
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Authorization: `Bearer ${userToken}`
            }
        };

        let url = baseUrl + 'shop';

        if (uri !== undefined) {
            url = uri;
        }

        axios.get(url, config).then((response) => {
            setData(response.data);
            setIsDataLoaded(true)
        }).catch((error) => {

        });

    }

    useEffect(() => {
        getData();
    }, []);

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInputs(values => ({ ...values, [name]: value }))
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        const error = {};

        if (!inputs.name) {
            error.name = "Please enter name of the shop";
        }

        if (!inputs.address) {
            error.address = "Please enter address";
        }

        if (Object.keys(error).length === 0) {
            setErrors({});

            const userToken = localStorage.getItem('user-token');

            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userToken}`
                }
            }

            const url = baseUrl + 'shop/' + selectedShop.id;
            axios.put(url, inputs, config).then((responce) => {
                setInputs({});
                getData();
                closeButtonRef.current.click();
                toast.success(responce.data.message);
            }).catch((error2) => {
                toast.error(error2.response.error.message)
            });
        } else {
            setErrors(error);
        }
    }

    if (!isDataLoaded) {
        return (
            <>
                <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh', width: '80vw' }}>
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <div className="d-flex justify-content-between w-100">
                <p className="h2">Manage Shops</p>
                <button
                    type="button"
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#addShopModel"
                    data-bs-whatever="@mdo"
                >
                    <i className="fa-solid fa-plus" /> Add Shop
                </button>
            </div>
            <ShopTableComponent
                shops={data.data}
                getData={getData}
                setInputs={setInputs}
                setSelectedShop={setSelectedShop}
            />
            <AddShopComponent getData={getData} />
            <UpdateShopComponent closeButtonRef={closeButtonRef} inputs={inputs} errors={errors} handleChange={handleChange} handleSubmit={handleSubmit} />
        </>
    );
}

export default ManageShopsPage;