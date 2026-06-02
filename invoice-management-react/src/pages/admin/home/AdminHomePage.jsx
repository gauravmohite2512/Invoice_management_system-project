import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { baseUrl } from "../../../api/API";
import "./AdminHomePage.css";

const metricCards = [
    {
        key: "shops",
        label: "Shops",
        helper: "Live store network",
        icon: "bi-shop-window",
        accent: "teal",
        link: "/admin/shops",
    },
    {
        key: "employees",
        label: "Employees",
        helper: "Team members with access",
        icon: "bi-people-fill",
        accent: "blue",
        link: "/admin/employees",
    },
    {
        key: "invoices",
        label: "Invoices",
        helper: "Tracked billing documents",
        icon: "bi-receipt-cutoff",
        accent: "amber",
        link: "/admin/invoices",
    },
    {
        key: "payments",
        label: "Payments",
        helper: "Settlements in motion",
        icon: "bi-credit-card-2-front-fill",
        accent: "coral",
        link: "/admin/payments",
    },
];

const statusLabels = {
    0: "Added",
    1: "Unpaid",
    2: "Paid",
    3: "Flagged",
    4: "Approved",
    5: "Disapproved",
};

const paymentStatusLabels = {
    0: "Unpaid",
    1: "Paid",
    2: "Flagged",
};

const teamLabels = {
    admin: "Admin",
    invoice: "Invoice Clerk",
    payment: "Payment Clerk",
    supervisor: "Supervisor",
};

const fallbackState = {
    totals: {
        shops: 0,
        vendors: 0,
        employees: 0,
        invoices: 0,
        payments: 0,
        flaggedPayments: 0,
    },
    shopStatus: { active: 0, suspended: 0 },
    teamMix: [
        { label: "Admin", value: 0 },
        { label: "Invoice Clerk", value: 0 },
        { label: "Payment Clerk", value: 0 },
        { label: "Supervisor", value: 0 },
    ],
    invoiceStatus: [
        { label: "Added", value: 0 },
        { label: "Unpaid", value: 0 },
        { label: "Paid", value: 0 },
        { label: "Approved", value: 0 },
    ],
    paymentStatus: [
        { label: "Unpaid", value: 0 },
        { label: "Paid", value: 0 },
        { label: "Flagged", value: 0 },
    ],
    invoiceTrend: [0, 0, 0, 0, 0, 0],
    paymentTrend: [0, 0, 0, 0, 0, 0],
    focusList: [],
};

const monthShort = new Intl.DateTimeFormat("en-US", { month: "short" });

const toChartPoints = (values) => {
    if (!values.length) {
        return "";
    }

    const maxValue = Math.max(...values, 1);

    return values
        .map((value, index) => {
            const x = (index / Math.max(values.length - 1, 1)) * 100;
            const y = 100 - (value / maxValue) * 100;
            return `${x},${y}`;
        })
        .join(" ");
};

const groupMonthly = (rows, dateSelector) => {
    const monthBuckets = Array.from({ length: 6 }, (_, index) => {
        const date = new Date();
        date.setMonth(date.getMonth() - (5 - index));
        return {
            key: `${date.getFullYear()}-${date.getMonth()}`,
            label: monthShort.format(date),
            value: 0,
        };
    });

    const bucketMap = new Map(monthBuckets.map((bucket) => [bucket.key, bucket]));

    rows.forEach((row) => {
        const rawValue = dateSelector(row);
        if (!rawValue) {
            return;
        }

        const date = new Date(rawValue);
        if (Number.isNaN(date.getTime())) {
            return;
        }

        const key = `${date.getFullYear()}-${date.getMonth()}`;
        if (bucketMap.has(key)) {
            bucketMap.get(key).value += 1;
        }
    });

    return monthBuckets;
};

const AdminHomePage = () => {
    const [dashboard, setDashboard] = useState(fallbackState);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        const userToken = localStorage.getItem("user-token");

        if (!userToken) {
            setLoading(false);
            setLoadError("Admin session not found.");
            return;
        }

        const config = {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${userToken}`,
            },
        };

        const requests = [
            axios.get(`${baseUrl}shop`, config),
            axios.get(`${baseUrl}vendor`, config),
            axios.get(`${baseUrl}user`, config),
            axios.get(`${baseUrl}invoice`, config),
            axios.get(`${baseUrl}payment`, config),
            axios.get(`${baseUrl}payment/flagged`, config),
        ];

        Promise.allSettled(requests)
            .then((results) => {
                const [shopsRes, vendorsRes, usersRes, invoicesRes, paymentsRes, flaggedRes] =
                    results;

                const shopsPage =
                    shopsRes.status === "fulfilled" ? shopsRes.value.data?.data : null;
                const vendorsPage =
                    vendorsRes.status === "fulfilled" ? vendorsRes.value.data?.data : null;
                const usersPage =
                    usersRes.status === "fulfilled" ? usersRes.value.data?.data : null;
                const invoicesPage =
                    invoicesRes.status === "fulfilled" ? invoicesRes.value.data?.data : null;
                const paymentsPage =
                    paymentsRes.status === "fulfilled" ? paymentsRes.value.data?.data : null;
                const flaggedPage =
                    flaggedRes.status === "fulfilled" ? flaggedRes.value.data?.data : null;

                const shopRows = shopsPage?.data ?? [];
                const employeeRows = usersPage?.data ?? [];
                const invoiceRows = invoicesPage?.data ?? [];
                const paymentRows = paymentsPage?.data ?? [];

                const activeShops = shopRows.filter((shop) => Number(shop.status) === 1).length;
                const suspendedShops = shopRows.length - activeShops;

                const teamMixMap = employeeRows.reduce(
                    (accumulator, employee) => {
                        const role = employee.role || "admin";
                        accumulator[role] = (accumulator[role] || 0) + 1;
                        return accumulator;
                    },
                    { admin: 0, invoice: 0, payment: 0, supervisor: 0 }
                );

                const invoiceStatusMap = invoiceRows.reduce((accumulator, invoice) => {
                    const status = Number(invoice.status);
                    accumulator[status] = (accumulator[status] || 0) + 1;
                    return accumulator;
                }, {});

                const paymentStatusMap = paymentRows.reduce((accumulator, payment) => {
                    const status = Number(payment.payment_status);
                    accumulator[status] = (accumulator[status] || 0) + 1;
                    return accumulator;
                }, {});

                const invoiceTrend = groupMonthly(invoiceRows, (row) => row.created_at);
                const paymentTrend = groupMonthly(
                    paymentRows,
                    (row) => row.payment_date || row.created_at
                );

                const topVendors = invoiceRows.reduce((accumulator, invoice) => {
                    const name = invoice?.vendor?.name || "Unknown vendor";
                    const amount = Number(invoice.current_due_amount || 0);

                    if (!accumulator[name]) {
                        accumulator[name] = { label: name, invoices: 0, amount: 0 };
                    }

                    accumulator[name].invoices += 1;
                    accumulator[name].amount += amount;
                    return accumulator;
                }, {});

                setDashboard({
                    totals: {
                        shops: shopsPage?.total ?? 0,
                        vendors: vendorsPage?.total ?? 0,
                        employees: usersPage?.total ?? 0,
                        invoices: invoicesPage?.total ?? 0,
                        payments: paymentsPage?.total ?? 0,
                        flaggedPayments: flaggedPage?.total ?? 0,
                    },
                    shopStatus: {
                        active: activeShops,
                        suspended: suspendedShops,
                    },
                    teamMix: Object.entries(teamMixMap).map(([key, value]) => ({
                        label: teamLabels[key] || key,
                        value,
                    })),
                    invoiceStatus: [0, 1, 2, 4].map((status) => ({
                        label: statusLabels[status],
                        value: invoiceStatusMap[status] || 0,
                    })),
                    paymentStatus: [0, 1, 2].map((status) => ({
                        label: paymentStatusLabels[status],
                        value: paymentStatusMap[status] || 0,
                    })),
                    invoiceTrend: invoiceTrend.map((item) => item.value),
                    paymentTrend: paymentTrend.map((item) => item.value),
                    focusList: Object.values(topVendors)
                        .sort((left, right) => right.amount - left.amount)
                        .slice(0, 4),
                });

                const hasFailure = results.some((result) => result.status === "rejected");
                setLoadError(hasFailure ? "Some live dashboard data could not be loaded." : "");
            })
            .catch(() => {
                setLoadError("Dashboard data could not be loaded.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const invoicePoints = useMemo(
        () => toChartPoints(dashboard.invoiceTrend),
        [dashboard.invoiceTrend]
    );
    const paymentPoints = useMemo(
        () => toChartPoints(dashboard.paymentTrend),
        [dashboard.paymentTrend]
    );

    const invoicePeak = Math.max(...dashboard.invoiceTrend, 1);
    const paymentPeak = Math.max(...dashboard.paymentTrend, 1);

    return (
        <div className="admin-home">
            <section className="admin-home__hero">
                <div className="admin-home__hero-card admin-home__hero-card--primary">
                    <div className="admin-home__hero-copy">
                        <span className="admin-home__eyebrow">Operations Dashboard</span>
                        <h2>One view for shops, employees, invoices, payments, and daily flow.</h2>
                        <p>
                            This dashboard brings the moving pieces together so you can spot
                            workload, payment friction, and team coverage without opening five
                            different modules.
                        </p>
                    </div>
                    <div className="admin-home__hero-actions">
                        <Link className="admin-home__hero-link" to="/admin/invoices">
                            Review invoices
                        </Link>
                        <Link
                            className="admin-home__hero-link admin-home__hero-link--muted"
                            to="/admin/payments"
                        >
                            Check payments
                        </Link>
                    </div>
                </div>
                <div className="admin-home__hero-card admin-home__hero-card--secondary">
                    <div className="admin-home__mini-stat">
                        <span className="admin-home__meta-label">Flagged Payments</span>
                        <p className="admin-home__meta-value">{dashboard.totals.flaggedPayments}</p>
                        <p className="admin-home__meta-text">
                            Payments that may need supervisor review.
                        </p>
                    </div>
                    <div className="admin-home__mini-stat">
                        <span className="admin-home__meta-label">Vendors</span>
                        <p className="admin-home__meta-value">{dashboard.totals.vendors}</p>
                        <p className="admin-home__meta-text">
                            Partners currently tracked in the system.
                        </p>
                    </div>
                </div>
            </section>

            <section className="admin-home__metrics">
                {metricCards.map((card) => (
                    <article
                        key={card.key}
                        className={`admin-home__metric admin-home__metric--${card.accent}`}
                    >
                        <div className="admin-home__metric-top">
                            <span className="admin-home__metric-icon">
                                <i className={`bi ${card.icon}`} />
                            </span>
                            <span className="admin-home__metric-helper">{card.helper}</span>
                        </div>
                        <h3>{dashboard.totals[card.key]}</h3>
                        <p>{card.label}</p>
                        <Link className="admin-home__card-link" to={card.link}>
                            Open {card.label.toLowerCase()}
                        </Link>
                    </article>
                ))}
            </section>

            {loading && <div className="admin-home__notice">Loading live dashboard data...</div>}

            {!loading && loadError && (
                <div className="admin-home__notice admin-home__notice--warning">
                    {loadError}
                </div>
            )}

            <section className="admin-home__insights">
                <article className="admin-home__panel admin-home__panel--wide">
                    <div className="admin-home__panel-head">
                        <div>
                            <span className="admin-home__panel-label">6 Month Trend</span>
                            <h3>Invoices vs payments</h3>
                        </div>
                        <div className="admin-home__legend">
                            <span>
                                <i className="bi bi-dot" /> Invoices
                            </span>
                            <span>
                                <i className="bi bi-dot" /> Payments
                            </span>
                        </div>
                    </div>
                    <div className="admin-home__chart">
                        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                            <polyline
                                className="admin-home__chart-line admin-home__chart-line--invoice"
                                points={invoicePoints}
                            />
                            <polyline
                                className="admin-home__chart-line admin-home__chart-line--payment"
                                points={paymentPoints}
                            />
                        </svg>
                        <div className="admin-home__chart-scale">
                            <span>{Math.max(invoicePeak, paymentPeak)}</span>
                            <span>0</span>
                        </div>
                    </div>
                    <div className="admin-home__chart-labels">
                        {Array.from({ length: 6 }, (_, index) => {
                            const date = new Date();
                            date.setMonth(date.getMonth() - (5 - index));
                            return <span key={index}>{monthShort.format(date)}</span>;
                        })}
                    </div>
                </article>

                <article className="admin-home__panel">
                    <div className="admin-home__panel-head">
                        <div>
                            <span className="admin-home__panel-label">Shops</span>
                            <h3>Operational health</h3>
                        </div>
                    </div>
                    <div className="admin-home__donut">
                        <div className="admin-home__donut-center">
                            <strong>{dashboard.totals.shops}</strong>
                            <span>Total shops</span>
                        </div>
                    </div>
                    <div className="admin-home__status-list">
                        <div>
                            <strong>{dashboard.shopStatus.active}</strong>
                            <span>Active</span>
                        </div>
                        <div>
                            <strong>{dashboard.shopStatus.suspended}</strong>
                            <span>Suspended</span>
                        </div>
                    </div>
                </article>
            </section>

            <section className="admin-home__detail-grid">
                <article className="admin-home__panel">
                    <div className="admin-home__panel-head">
                        <div>
                            <span className="admin-home__panel-label">Employees</span>
                            <h3>Team mix</h3>
                        </div>
                    </div>
                    <div className="admin-home__bars">
                        {dashboard.teamMix.map((item) => (
                            <div key={item.label} className="admin-home__bar-row">
                                <div className="admin-home__bar-copy">
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </div>
                                <div className="admin-home__bar-track">
                                    <div
                                        className="admin-home__bar-fill admin-home__bar-fill--blue"
                                        style={{
                                            width: `${(item.value / Math.max(dashboard.totals.employees, 1)) * 100}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </article>

                <article className="admin-home__panel">
                    <div className="admin-home__panel-head">
                        <div>
                            <span className="admin-home__panel-label">Invoices</span>
                            <h3>Status snapshot</h3>
                        </div>
                    </div>
                    <div className="admin-home__bars">
                        {dashboard.invoiceStatus.map((item) => (
                            <div key={item.label} className="admin-home__bar-row">
                                <div className="admin-home__bar-copy">
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </div>
                                <div className="admin-home__bar-track">
                                    <div
                                        className="admin-home__bar-fill admin-home__bar-fill--amber"
                                        style={{
                                            width: `${(item.value / Math.max(dashboard.totals.invoices, 1)) * 100}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </article>

                <article className="admin-home__panel">
                    <div className="admin-home__panel-head">
                        <div>
                            <span className="admin-home__panel-label">Payments</span>
                            <h3>Collection status</h3>
                        </div>
                    </div>
                    <div className="admin-home__bars">
                        {dashboard.paymentStatus.map((item) => (
                            <div key={item.label} className="admin-home__bar-row">
                                <div className="admin-home__bar-copy">
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </div>
                                <div className="admin-home__bar-track">
                                    <div
                                        className="admin-home__bar-fill admin-home__bar-fill--coral"
                                        style={{
                                            width: `${(item.value / Math.max(dashboard.totals.payments, 1)) * 100}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </article>
            </section>

            <section className="admin-home__bottom-grid">
                <article className="admin-home__panel">
                    <div className="admin-home__panel-head">
                        <div>
                            <span className="admin-home__panel-label">Priority Vendors</span>
                            <h3>Largest invoice exposure</h3>
                        </div>
                        <Link className="admin-home__panel-link" to="/admin/vendors">
                            View vendors
                        </Link>
                    </div>
                    <div className="admin-home__focus-list">
                        {dashboard.focusList.length > 0 ? (
                            dashboard.focusList.map((item) => (
                                <div key={item.label} className="admin-home__focus-item">
                                    <div>
                                        <strong>{item.label}</strong>
                                        <span>{item.invoices} invoices on the current page</span>
                                    </div>
                                    <strong>${item.amount.toFixed(2)}</strong>
                                </div>
                            ))
                        ) : (
                            <p className="admin-home__empty">No invoice data available yet.</p>
                        )}
                    </div>
                </article>

                <article className="admin-home__panel">
                    <div className="admin-home__panel-head">
                        <div>
                            <span className="admin-home__panel-label">Quick Access</span>
                            <h3>Move faster</h3>
                        </div>
                    </div>
                    <div className="admin-home__quick-links">
                        <Link to="/admin/shops">
                            <i className="bi bi-shop-window" />
                            Shops
                        </Link>
                        <Link to="/admin/employees">
                            <i className="bi bi-people-fill" />
                            Employees
                        </Link>
                        <Link to="/admin/invoices">
                            <i className="bi bi-receipt-cutoff" />
                            Invoices
                        </Link>
                        <Link to="/admin/payment-mode">
                            <i className="bi bi-wallet2" />
                            Settings
                        </Link>
                    </div>
                </article>
            </section>
        </div>
    );
};

export default AdminHomePage;
