import WorkspaceLayout from "../../components/layout/WorkspaceLayout";

const PaymentLayout = () => {
    return (
        <WorkspaceLayout
            role="payment"
            eyebrow="Payment Workspace"
            subtitle="Review invoices, record payments, flag exceptions, and export payment activity."
            heading="Payment Desk"
            topText="Track payment activity, follow up on unpaid invoices, and surface issues that need attention."
            badgeIcon="bi-credit-card-2-front-fill"
            sections={[
                {
                    label: "Payments",
                    items: [
                        {
                            to: "/payment_clerk/payments",
                            label: "Manage Payments",
                            icon: "bi bi-credit-card-2-front-fill",
                        },
                        {
                            to: "/payment_clerk/payments/payment-list",
                            label: "Record Payment",
                            icon: "bi bi-cash-coin",
                        },
                    ],
                },
                {
                    label: "Reference",
                    items: [
                        {
                            to: "/payment_clerk/invoices",
                            label: "View Invoices",
                            icon: "bi bi-journal-text",
                        },
                    ],
                },
            ]}
        />
    );
};

export default PaymentLayout;
