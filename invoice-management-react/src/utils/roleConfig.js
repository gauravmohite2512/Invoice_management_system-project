export const ROLE_BASE_PATHS = {
    admin: "/admin",
    invoice: "/invoice_clerk",
    payment: "/payment_clerk",
    supervisor: "/supervisor",
};

export const ROLE_LABELS = {
    admin: "Administrator",
    invoice: "Invoice Clerk",
    payment: "Payment Clerk",
    supervisor: "Supervisor",
};

export const getStoredRole = () => localStorage.getItem("role");

export const getRoleBasePath = (role) => ROLE_BASE_PATHS[role] || "/login";

export const getRoleHomePath = (role) => {
    switch (role) {
        case "admin":
            return "/admin/dashboard";
        case "invoice":
            return "/invoice_clerk/invoices";
        case "payment":
            return "/payment_clerk/payments";
        case "supervisor":
            return "/supervisor/flagged-payments";
        default:
            return "/login";
    }
};
