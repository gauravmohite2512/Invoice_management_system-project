import WorkspaceLayout from "../../components/layout/WorkspaceLayout";

const InvoiceLayout = () => {
    return (
        <WorkspaceLayout
            role="invoice"
            eyebrow="Invoice Workspace"
            subtitle="Create and update invoices, manage vendors and shops, and keep billing records complete."
            heading="Invoice Desk"
            topText="Handle invoice entry, reference details, and vendor or shop setup from one place."
            badgeIcon="bi-receipt-cutoff"
            sections={[
                {
                    label: "Invoices",
                    items: [
                        {
                            to: "/invoice_clerk/invoices",
                            label: "Manage Invoices",
                            icon: "bi bi-receipt-cutoff",
                        },
                    ],
                },
                {
                    label: "Directory",
                    items: [
                        {
                            to: "/invoice_clerk/vendors",
                            label: "Vendors",
                            icon: "bi bi-buildings",
                        },
                        {
                            to: "/invoice_clerk/shops",
                            label: "Shops",
                            icon: "bi bi-shop-window",
                        },
                    ],
                },
            ]}
        />
    );
};

export default InvoiceLayout;
