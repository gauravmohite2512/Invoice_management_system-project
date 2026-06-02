import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LoginPage from "./pages/auth/LoginPage.jsx";
import ProtectedRoute from "./utils/ProtectedRoute.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";
import InvoiceLayout from "./pages/invoice_clerk/InvoiceLayout.jsx";
import PaymentLayout from "./pages/payment_clerk/PaymentLayout.jsx";
import SupervisorLayout from "./pages/supervisor/SupervisorLayout.jsx";
import ManageShopsPage from "./pages/common/shop/ManageShopsPage.jsx";
import ManageVendorPage from "./pages/common/vendor/ManageVendorPage.jsx";
import ManageEmployeePage from "./pages/admin/employee/ManageEmployeePage.jsx";
import AdminHomePage from "./pages/admin/home/AdminHomePage.jsx";
import NotificationsSettingsPage from "./pages/admin/settings/NotificationsSettingsPage.jsx";
import RolesSettingsPage from "./pages/admin/settings/RolesSettingsPage.jsx";
import ManageInvoicePage from "./pages/common/invoice/ManageInvoicePage.jsx";
import ManagePaymentPage from "./pages/common/payment/ManagePaymentPage.jsx";
import AddInvoicePage from "./pages/common/invoice/AddInvoicePage.jsx";
import AddPaymentPage from "./pages/common/payment/AddPaymentPage.jsx";
import InvoiceDetailsPage from "./pages/common/invoice/InvoiceDetailsPage.jsx";
import InvoiceListPage from "./pages/common/payment/InvoiceListPage.jsx";
import PaymentDetailsPage from "./pages/common/payment/PaymentDetailsPage.jsx";
import InvoiceRecievedModePage from "./pages/common/invoice/InvoiceRecievedModePage.jsx";
import PaymentModePage from "./pages/common/payment/PaymentModePage.jsx";
import UpdateInvoicePage from "./pages/common/invoice/UpdateInvoicePage.jsx";
import UpdatePaymentPage from "./pages/common/payment/UpdatePaymentPage.jsx";
import FlaggedPaymentPage from "./pages/common/payment/FlaggedPaymentPage.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
        />
        <BrowserRouter basename={"/"}>
            <Routes>
                <Route path="login" element={<LoginPage />} />
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <App />
                        </ProtectedRoute>
                    }
                ></Route>
                <Route path="admin" element={<AdminLayout />}>
                    <Route
                        index
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <Navigate to="dashboard" replace />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="dashboard"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <AdminHomePage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="shops"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <ManageShopsPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="vendors"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <ManageVendorPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="employees"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <ManageEmployeePage />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="invoices">
                        <Route
                            index
                            element={
                                <ProtectedRoute allowedRoles={["admin"]}>
                                    <ManageInvoicePage
                                        allowEdit
                                        allowStatusToggle
                                        allowRowDownload
                                    />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="add-invoice"
                            element={
                                <ProtectedRoute allowedRoles={["admin"]}>
                                    <AddInvoicePage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="invoice-details/:id"
                            element={
                                <ProtectedRoute allowedRoles={["admin"]}>
                                    <InvoiceDetailsPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="update-invoice/:id"
                            element={
                                <ProtectedRoute allowedRoles={["admin"]}>
                                    <UpdateInvoicePage />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                    <Route path="payments">
                        <Route
                            index
                            element={
                                <ProtectedRoute allowedRoles={["admin"]}>
                                    <ManagePaymentPage
                                        allowDownload
                                        allowFlagging
                                    />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="payment-list"
                            element={
                                <ProtectedRoute allowedRoles={["admin"]}>
                                    <InvoiceListPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="payment-list/add-payment/:id"
                            element={
                                <ProtectedRoute allowedRoles={["admin"]}>
                                    <AddPaymentPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="update-payment/:id"
                            element={
                                <ProtectedRoute allowedRoles={["admin"]}>
                                    <UpdatePaymentPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="payment-details/:id"
                            element={
                                <ProtectedRoute allowedRoles={["admin"]}>
                                    <PaymentDetailsPage />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                    <Route
                        path="invoice-recieved-mode"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <InvoiceRecievedModePage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="payment-mode"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <PaymentModePage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="settings/notifications"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <NotificationsSettingsPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="settings/roles"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <RolesSettingsPage />
                            </ProtectedRoute>
                        }
                    />
                </Route>
                <Route path="invoice_clerk" element={<InvoiceLayout />}>
                    <Route
                        index
                        element={
                            <ProtectedRoute allowedRoles={["invoice"]}>
                                <Navigate to="invoices" replace />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="shops"
                        element={
                            <ProtectedRoute allowedRoles={["invoice"]}>
                                <ManageShopsPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="vendors"
                        element={
                            <ProtectedRoute allowedRoles={["invoice"]}>
                                <ManageVendorPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="invoices">
                        <Route
                            index
                            element={
                                <ProtectedRoute allowedRoles={["invoice"]}>
                                    <ManageInvoicePage
                                        allowEdit
                                        allowRowDownload
                                    />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="add-invoice"
                            element={
                                <ProtectedRoute allowedRoles={["invoice"]}>
                                    <AddInvoicePage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="invoice-details/:id"
                            element={
                                <ProtectedRoute allowedRoles={["invoice"]}>
                                    <InvoiceDetailsPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="update-invoice/:id"
                            element={
                                <ProtectedRoute allowedRoles={["invoice"]}>
                                    <UpdateInvoicePage />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                </Route>
                <Route path="payment_clerk" element={<PaymentLayout />}>
                    <Route
                        index
                        element={
                            <ProtectedRoute allowedRoles={["payment"]}>
                                <Navigate to="payments" replace />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="payments">
                        <Route
                            index
                            element={
                                <ProtectedRoute allowedRoles={["payment"]}>
                                    <ManagePaymentPage
                                        allowDownload
                                        allowFlagging
                                    />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="payment-list"
                            element={
                                <ProtectedRoute allowedRoles={["payment"]}>
                                    <InvoiceListPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="payment-list/add-payment/:id"
                            element={
                                <ProtectedRoute allowedRoles={["payment"]}>
                                    <AddPaymentPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="payment-details/:id"
                            element={
                                <ProtectedRoute allowedRoles={["payment"]}>
                                    <PaymentDetailsPage />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                    <Route path="invoices">
                        <Route
                            index
                            element={
                                <ProtectedRoute allowedRoles={["payment"]}>
                                    <ManageInvoicePage
                                        title="View Invoices"
                                        showDownloadButton={false}
                                        showAddButton={false}
                                    />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="invoice-details/:id"
                            element={
                                <ProtectedRoute allowedRoles={["payment"]}>
                                    <InvoiceDetailsPage />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                </Route>
                <Route path="supervisor" element={<SupervisorLayout />}>
                    <Route
                        index
                        element={
                            <ProtectedRoute allowedRoles={["supervisor"]}>
                                <Navigate to="flagged-payments" replace />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="flagged-payments"
                        element={
                            <ProtectedRoute allowedRoles={["supervisor"]}>
                                <FlaggedPaymentPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="invoices">
                        <Route
                            index
                            element={
                                <ProtectedRoute allowedRoles={["supervisor"]}>
                                    <ManageInvoicePage
                                        title="Invoices"
                                        showDownloadButton={false}
                                        showAddButton={false}
                                    />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="invoice-details/:id"
                            element={
                                <ProtectedRoute allowedRoles={["supervisor"]}>
                                    <InvoiceDetailsPage />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                    <Route path="payments">
                        <Route
                            index
                            element={
                                <ProtectedRoute allowedRoles={["supervisor"]}>
                                    <ManagePaymentPage
                                        title="Payments"
                                        showDownloadButton={false}
                                        showAddButton={false}
                                        allowDownload={false}
                                    />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="payment-details/:id"
                            element={
                                <ProtectedRoute allowedRoles={["supervisor"]}>
                                    <PaymentDetailsPage />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);
