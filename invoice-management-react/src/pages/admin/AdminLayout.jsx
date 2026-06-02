import WorkspaceLayout from "../../components/layout/WorkspaceLayout";

const AdminLayout = () => {
    return (
        <WorkspaceLayout
            role="admin"
            eyebrow="Admin Workspace"
            subtitle="Review invoices, monitor operations, and manage staff activity from one place."
            heading="Admin Panel"
            topText="Manage operations, people, invoices, and payment workflows."
            badgeIcon="bi-shield-check"
            sections={[
                {
                    label: "Management",
                    variant: "management",
                    items: [
                        {
                            to: "/admin/dashboard",
                            label: "Dashboard",
                            icon: "bi bi-speedometer2",
                        },
                        {
                            to: "/admin/shops",
                            label: "Shops",
                            icon: "bi bi-shop-window",
                        },
                        {
                            to: "/admin/vendors",
                            label: "Vendors",
                            icon: "bi bi-buildings",
                        },
                        {
                            to: "/admin/employees",
                            label: "Employees",
                            icon: "bi bi-people-fill",
                        },
                        {
                            to: "/admin/invoices",
                            label: "Invoices",
                            icon: "bi bi-receipt-cutoff",
                        },
                        {
                            to: "/admin/payments",
                            label: "Payments",
                            icon: "bi bi-credit-card-2-front-fill",
                        },
                    ],
                },
                {
                    label: "Settings",
                    variant: "settings",
                    items: [
                        {
                            to: "/admin/invoice-recieved-mode",
                            label: "Invoice Settings",
                            icon: "bi bi-archive-fill",
                        },
                        {
                            to: "/admin/payment-mode",
                            label: "Payment Settings",
                            icon: "bi bi-wallet2",
                        },
                        {
                            to: "/admin/settings/notifications",
                            label: "Notifications",
                            icon: "bi bi-bell-fill",
                        },
                        {
                            to: "/admin/settings/roles",
                            label: "Roles",
                            icon: "bi bi-shield-lock-fill",
                        },
                    ],
                },
            ]}
        />
    )
}

export default AdminLayout;
