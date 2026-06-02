import WorkspaceLayout from "../../components/layout/WorkspaceLayout";

const SupervisorLayout = () => {
    return (
        <WorkspaceLayout
            role="supervisor"
            eyebrow="Supervisor Workspace"
            subtitle="Monitor invoice and payment activity with quick access to the flagged payments dashboard."
            heading="Supervisor Panel"
            topText="Review operations, inspect payment details, and keep an eye on exceptions without editing records."
            badgeIcon="bi-shield-check"
            sections={[
                {
                    label: "Monitoring",
                    items: [
                        {
                            to: "/supervisor/flagged-payments",
                            label: "Flagged Payments",
                            icon: "bi bi-flag-fill",
                        },
                        {
                            to: "/supervisor/invoices",
                            label: "Invoices",
                            icon: "bi bi-receipt-cutoff",
                        },
                        {
                            to: "/supervisor/payments",
                            label: "Payments",
                            icon: "bi bi-credit-card-2-front-fill",
                        },
                    ],
                },
            ]}
        />
    );
};

export default SupervisorLayout;
