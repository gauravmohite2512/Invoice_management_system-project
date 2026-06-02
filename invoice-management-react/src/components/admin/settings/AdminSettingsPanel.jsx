import { useRef, useState } from "react";
import "./AdminSettingsPanel.css";

const SETTINGS_META = {
    invoice: {
        title: "Invoice Settings",
        description:
            "Tune invoice numbering, template visibility, payment terms, and invoice delivery defaults.",
    },
    payment: {
        title: "Payment Settings",
        description:
            "Control payment modes, account details, tracking automation, and settlement rules.",
    },
    notifications: {
        title: "Notifications",
        description:
            "Manage reminder channels and automated report notifications for the admin team.",
    },
    roles: {
        title: "Roles",
        description:
            "Keep access rules clear for supervisors and clerks across the billing workflow.",
    },
};

const AdminSettingsPanel = ({ initialTab = "invoice" }) => {
    const logoInputRef = useRef(null);
    const qrInputRef = useRef(null);

    const activeTab = initialTab;
    const [settings, setSettings] = useState({
        invoicePrefix: "INV-2026-001",
        autoInvoiceNumber: true,
        currency: "INR",
        taxPercentage: "18",
        companyLogoName: "",
        invoiceTemplate: "modern",
        themeColor: "#1f6feb",
        showDueDate: true,
        showTax: true,
        showNotes: true,
        showSignature: false,
        dueDays: "15",
        lateFeeType: "fixed",
        lateFeeValue: "250",
        reminderBeforeDue: true,
        reminderAfterDue: true,
        sendByEmail: true,
        allowPdfDownload: true,
        autoSendOnCreate: false,
        paymentModes: {
            cash: true,
            bankTransfer: true,
            upi: true,
            card: true,
        },
        accountName: "Invoice Management Pvt Ltd",
        accountNumber: "123456789012",
        ifscCode: "HDFC0001234",
        bankName: "HDFC Bank",
        upiId: "billing@upi",
        qrCodeName: "",
        autoMarkAsPaid: "manual",
        partialPaymentSupport: true,
        paymentConfirmationRequired: true,
        allowAdvancePayments: true,
        allowOverpayment: false,
        autoCalculateOutstanding: true,
        emailReminders: true,
        smsReminders: false,
        autoGenerateMonthlyReports: true,
        supervisorAccess: "View Only",
        clerkAccess: "Add/Edit Payments",
    });

    const updateSetting = (key, value) => {
        setSettings((current) => ({ ...current, [key]: value }));
    };

    const updatePaymentMode = (key, value) => {
        setSettings((current) => ({
            ...current,
            paymentModes: {
                ...current.paymentModes,
                [key]: value,
            },
        }));
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case "invoice":
                return (
                    <>
                        <SettingsSection
                            eyebrow="Invoice Setup"
                            title="General Invoice Settings"
                            description="Configure the numbering system, tax defaults, and the core invoice behavior your team sees first."
                        >
                            <FormGrid>
                                <InputCard
                                    label="Default Invoice Prefix"
                                    hint="Used as the starting pattern for new invoices"
                                >
                                    <input
                                        className="settings-input"
                                        value={settings.invoicePrefix}
                                        onChange={(event) =>
                                            updateSetting("invoicePrefix", event.target.value)
                                        }
                                    />
                                </InputCard>
                                <InputCard
                                    label="Default Currency"
                                    hint="Choose the preferred billing currency"
                                >
                                    <select
                                        className="settings-input"
                                        value={settings.currency}
                                        onChange={(event) =>
                                            updateSetting("currency", event.target.value)
                                        }
                                    >
                                        <option value="INR">₹ INR</option>
                                        <option value="USD">$ USD</option>
                                        <option value="EUR">€ EUR</option>
                                        <option value="GBP">£ GBP</option>
                                    </select>
                                </InputCard>
                                <InputCard
                                    label="Default Tax Percentage"
                                    hint="Applied when tax is enabled on the invoice"
                                >
                                    <input
                                        type="number"
                                        className="settings-input"
                                        value={settings.taxPercentage}
                                        onChange={(event) =>
                                            updateSetting("taxPercentage", event.target.value)
                                        }
                                    />
                                </InputCard>
                                <ToggleCard
                                    label="Auto-generate invoice numbers"
                                    description="Generate invoice numbers automatically using the current prefix rules."
                                    checked={settings.autoInvoiceNumber}
                                    onChange={(value) =>
                                        updateSetting("autoInvoiceNumber", value)
                                    }
                                />
                            </FormGrid>
                        </SettingsSection>

                        <SettingsSection
                            eyebrow="Branding"
                            title="Invoice Template Customization"
                            description="Give invoices a consistent visual identity with template choices, branded color, and visible field controls."
                        >
                            <FormGrid>
                                <UploadCard
                                    label="Company Logo"
                                    fileName={settings.companyLogoName}
                                    onSelect={() => logoInputRef.current?.click()}
                                >
                                    <input
                                        ref={logoInputRef}
                                        type="file"
                                        className="d-none"
                                        accept="image/*"
                                        onChange={(event) =>
                                            updateSetting(
                                                "companyLogoName",
                                                event.target.files?.[0]?.name || ""
                                            )
                                        }
                                    />
                                </UploadCard>
                                <InputCard
                                    label="Invoice Template"
                                    hint="Pick a layout style for generated invoices"
                                >
                                    <select
                                        className="settings-input"
                                        value={settings.invoiceTemplate}
                                        onChange={(event) =>
                                            updateSetting("invoiceTemplate", event.target.value)
                                        }
                                    >
                                        <option value="modern">Modern Corporate</option>
                                        <option value="classic">Classic Minimal</option>
                                        <option value="bold">Bold Summary</option>
                                    </select>
                                </InputCard>
                                <InputCard
                                    label="Theme Color"
                                    hint="Used for headers, highlights, and PDF accents"
                                >
                                    <div className="settings-color-row">
                                        <input
                                            type="color"
                                            className="settings-color-picker"
                                            value={settings.themeColor}
                                            onChange={(event) =>
                                                updateSetting("themeColor", event.target.value)
                                            }
                                        />
                                        <input
                                            className="settings-input"
                                            value={settings.themeColor}
                                            onChange={(event) =>
                                                updateSetting("themeColor", event.target.value)
                                            }
                                        />
                                    </div>
                                </InputCard>
                            </FormGrid>
                            <ToggleFieldGrid>
                                <ToggleChip
                                    label="Due Date"
                                    checked={settings.showDueDate}
                                    onChange={(value) => updateSetting("showDueDate", value)}
                                />
                                <ToggleChip
                                    label="Tax"
                                    checked={settings.showTax}
                                    onChange={(value) => updateSetting("showTax", value)}
                                />
                                <ToggleChip
                                    label="Notes"
                                    checked={settings.showNotes}
                                    onChange={(value) => updateSetting("showNotes", value)}
                                />
                                <ToggleChip
                                    label="Signature"
                                    checked={settings.showSignature}
                                    onChange={(value) => updateSetting("showSignature", value)}
                                />
                            </ToggleFieldGrid>
                        </SettingsSection>

                        <SettingsSection
                            eyebrow="Timing Rules"
                            title="Payment Terms"
                            description="Control due windows, late fee rules, and reminder behavior before and after due dates."
                        >
                            <FormGrid>
                                <InputCard
                                    label="Default Due Days"
                                    hint="Applies to new invoices by default"
                                >
                                    <select
                                        className="settings-input"
                                        value={settings.dueDays}
                                        onChange={(event) =>
                                            updateSetting("dueDays", event.target.value)
                                        }
                                    >
                                        <option value="7">7 Days</option>
                                        <option value="15">15 Days</option>
                                        <option value="30">30 Days</option>
                                    </select>
                                </InputCard>
                                <InputCard
                                    label="Late Fee"
                                    hint="Choose how overdue charges should be calculated"
                                >
                                    <div className="settings-radio-group">
                                        <label className="settings-radio">
                                            <input
                                                type="radio"
                                                name="lateFeeType"
                                                checked={settings.lateFeeType === "fixed"}
                                                onChange={() =>
                                                    updateSetting("lateFeeType", "fixed")
                                                }
                                            />
                                            Fixed amount
                                        </label>
                                        <label className="settings-radio">
                                            <input
                                                type="radio"
                                                name="lateFeeType"
                                                checked={
                                                    settings.lateFeeType === "percentage"
                                                }
                                                onChange={() =>
                                                    updateSetting(
                                                        "lateFeeType",
                                                        "percentage"
                                                    )
                                                }
                                            />
                                            Percentage
                                        </label>
                                        <input
                                            type="number"
                                            className="settings-input"
                                            value={settings.lateFeeValue}
                                            onChange={(event) =>
                                                updateSetting(
                                                    "lateFeeValue",
                                                    event.target.value
                                                )
                                            }
                                        />
                                    </div>
                                </InputCard>
                                <ToggleCard
                                    label="Auto reminder before due date"
                                    description="Notify customers before payment becomes overdue."
                                    checked={settings.reminderBeforeDue}
                                    onChange={(value) =>
                                        updateSetting("reminderBeforeDue", value)
                                    }
                                />
                                <ToggleCard
                                    label="Auto reminder after due date"
                                    description="Trigger follow-up reminders for overdue invoices."
                                    checked={settings.reminderAfterDue}
                                    onChange={(value) =>
                                        updateSetting("reminderAfterDue", value)
                                    }
                                />
                            </FormGrid>
                        </SettingsSection>

                        <SettingsSection
                            eyebrow="Delivery"
                            title="Invoice Delivery"
                            description="Set the default delivery channels and decide whether invoices should go out automatically at creation time."
                        >
                            <ChecklistGrid>
                                <CheckTile
                                    label="Send via Email"
                                    checked={settings.sendByEmail}
                                    onChange={(value) =>
                                        updateSetting("sendByEmail", value)
                                    }
                                />
                                <CheckTile
                                    label="Allow PDF Download"
                                    checked={settings.allowPdfDownload}
                                    onChange={(value) =>
                                        updateSetting("allowPdfDownload", value)
                                    }
                                />
                                <ToggleCard
                                    label="Auto-send invoice on creation"
                                    description="As soon as a clerk creates an invoice, dispatch it automatically."
                                    checked={settings.autoSendOnCreate}
                                    onChange={(value) =>
                                        updateSetting("autoSendOnCreate", value)
                                    }
                                />
                            </ChecklistGrid>
                        </SettingsSection>
                    </>
                );
            case "payment":
                return (
                    <>
                        <SettingsSection
                            eyebrow="Modes"
                            title="Payment Modes"
                            description="Choose which payment methods are available to invoice recipients and internal clerks."
                        >
                            <ToggleFieldGrid>
                                <ToggleChip
                                    label="Cash"
                                    checked={settings.paymentModes.cash}
                                    onChange={(value) =>
                                        updatePaymentMode("cash", value)
                                    }
                                />
                                <ToggleChip
                                    label="Bank Transfer"
                                    checked={settings.paymentModes.bankTransfer}
                                    onChange={(value) =>
                                        updatePaymentMode("bankTransfer", value)
                                    }
                                />
                                <ToggleChip
                                    label="UPI"
                                    checked={settings.paymentModes.upi}
                                    onChange={(value) =>
                                        updatePaymentMode("upi", value)
                                    }
                                />
                                <ToggleChip
                                    label="Card"
                                    checked={settings.paymentModes.card}
                                    onChange={(value) =>
                                        updatePaymentMode("card", value)
                                    }
                                />
                            </ToggleFieldGrid>
                        </SettingsSection>

                        <SettingsSection
                            eyebrow="Accounts"
                            title="Bank Details"
                            description="Set the account information shown on invoices and used for direct bank transfer payments."
                        >
                            <FormGrid>
                                <InputCard label="Account Name">
                                    <input
                                        className="settings-input"
                                        value={settings.accountName}
                                        onChange={(event) =>
                                            updateSetting("accountName", event.target.value)
                                        }
                                    />
                                </InputCard>
                                <InputCard label="Account Number">
                                    <input
                                        className="settings-input"
                                        value={settings.accountNumber}
                                        onChange={(event) =>
                                            updateSetting("accountNumber", event.target.value)
                                        }
                                    />
                                </InputCard>
                                <InputCard label="IFSC Code">
                                    <input
                                        className="settings-input"
                                        value={settings.ifscCode}
                                        onChange={(event) =>
                                            updateSetting("ifscCode", event.target.value)
                                        }
                                    />
                                </InputCard>
                                <InputCard label="Bank Name">
                                    <input
                                        className="settings-input"
                                        value={settings.bankName}
                                        onChange={(event) =>
                                            updateSetting("bankName", event.target.value)
                                        }
                                    />
                                </InputCard>
                            </FormGrid>
                        </SettingsSection>

                        <SettingsSection
                            eyebrow="Digital Payments"
                            title="UPI Settings"
                            description="Provide the preferred UPI address and upload a QR code for fast customer payments."
                        >
                            <FormGrid>
                                <InputCard label="UPI ID">
                                    <input
                                        className="settings-input"
                                        value={settings.upiId}
                                        onChange={(event) =>
                                            updateSetting("upiId", event.target.value)
                                        }
                                    />
                                </InputCard>
                                <UploadCard
                                    label="UPI QR Code"
                                    fileName={settings.qrCodeName}
                                    onSelect={() => qrInputRef.current?.click()}
                                >
                                    <input
                                        ref={qrInputRef}
                                        type="file"
                                        className="d-none"
                                        accept="image/*"
                                        onChange={(event) =>
                                            updateSetting(
                                                "qrCodeName",
                                                event.target.files?.[0]?.name || ""
                                            )
                                        }
                                    />
                                </UploadCard>
                            </FormGrid>
                        </SettingsSection>

                        <SettingsSection
                            eyebrow="Automation"
                            title="Payment Tracking"
                            description="Control how payments are recorded, whether partial payments are supported, and when confirmation is required."
                        >
                            <FormGrid>
                                <InputCard
                                    label="Auto mark as paid"
                                    hint="Define whether payment completion is triggered manually or automatically"
                                >
                                    <select
                                        className="settings-input"
                                        value={settings.autoMarkAsPaid}
                                        onChange={(event) =>
                                            updateSetting(
                                                "autoMarkAsPaid",
                                                event.target.value
                                            )
                                        }
                                    >
                                        <option value="manual">Manual</option>
                                        <option value="auto">Auto</option>
                                    </select>
                                </InputCard>
                                <ToggleCard
                                    label="Partial payment support"
                                    description="Allow multiple smaller payments against the same invoice."
                                    checked={settings.partialPaymentSupport}
                                    onChange={(value) =>
                                        updateSetting("partialPaymentSupport", value)
                                    }
                                />
                                <ToggleCard
                                    label="Payment confirmation required"
                                    description="Require staff confirmation before payment status changes."
                                    checked={settings.paymentConfirmationRequired}
                                    onChange={(value) =>
                                        updateSetting(
                                            "paymentConfirmationRequired",
                                            value
                                        )
                                    }
                                />
                            </FormGrid>
                        </SettingsSection>

                        <SettingsSection
                            eyebrow="Rules"
                            title="Payment Rules"
                            description="Define the payment flexibility allowed in the system and how outstanding balances are calculated."
                        >
                            <ToggleFieldGrid>
                                <ToggleChip
                                    label="Allow advance payments"
                                    checked={settings.allowAdvancePayments}
                                    onChange={(value) =>
                                        updateSetting("allowAdvancePayments", value)
                                    }
                                />
                                <ToggleChip
                                    label="Allow overpayment"
                                    checked={settings.allowOverpayment}
                                    onChange={(value) =>
                                        updateSetting("allowOverpayment", value)
                                    }
                                />
                                <ToggleChip
                                    label="Auto-calculate outstanding balance"
                                    checked={settings.autoCalculateOutstanding}
                                    onChange={(value) =>
                                        updateSetting(
                                            "autoCalculateOutstanding",
                                            value
                                        )
                                    }
                                />
                            </ToggleFieldGrid>
                        </SettingsSection>
                    </>
                );
            case "notifications":
                return (
                    <>
                        <SettingsSection
                            eyebrow="Notifications"
                            title="Reminder Channels"
                            description="Choose which outbound channels should be used for invoice reminders and follow-up messaging."
                        >
                            <FormGrid>
                                <ToggleCard
                                    label="Email reminders"
                                    description="Send billing reminders and delivery updates over email."
                                    checked={settings.emailReminders}
                                    onChange={(value) =>
                                        updateSetting("emailReminders", value)
                                    }
                                />
                                <ToggleCard
                                    label="SMS reminders"
                                    description="Use SMS as a quick reminder channel for upcoming or overdue invoices."
                                    checked={settings.smsReminders}
                                    onChange={(value) =>
                                        updateSetting("smsReminders", value)
                                    }
                                />
                            </FormGrid>
                        </SettingsSection>

                        <SettingsSection
                            eyebrow="Reporting"
                            title="Reports Settings"
                            description="Automate reporting so the admin team has a regular operational view without manual work each month."
                        >
                            <FormGrid>
                                <ToggleCard
                                    label="Auto-generate monthly reports"
                                    description="Create monthly invoice and payment summaries automatically."
                                    checked={settings.autoGenerateMonthlyReports}
                                    onChange={(value) =>
                                        updateSetting(
                                            "autoGenerateMonthlyReports",
                                            value
                                        )
                                    }
                                />
                            </FormGrid>
                        </SettingsSection>
                    </>
                );
            case "roles":
                return (
                    <>
                        <SettingsSection
                            eyebrow="Access Rules"
                            title="Role-Based Access"
                            description="Keep the permission model explicit so staff responsibilities stay clear across invoice and payment workflows."
                        >
                            <div className="settings-role-grid">
                                <RoleCard
                                    title="Supervisor"
                                    subtitle="Monitoring and review access"
                                    value={settings.supervisorAccess}
                                    accent="view"
                                />
                                <RoleCard
                                    title="Clerk"
                                    subtitle="Operational payment handling"
                                    value={settings.clerkAccess}
                                    accent="edit"
                                />
                            </div>
                        </SettingsSection>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="settings-panel">
            <div className="settings-panel__hero">
                <div>
                    <span className="settings-panel__eyebrow">Admin Settings</span>
                    <h1 className="settings-panel__title">
                        {SETTINGS_META[activeTab]?.title || "System Configuration"}
                    </h1>
                    <p className="settings-panel__subtitle">
                        {SETTINGS_META[activeTab]?.description ||
                            "Tune invoice, payment, reminder, and role behavior from one structured control center."}
                    </p>
                </div>
                <div className="settings-panel__status">
                    <span className="settings-panel__status-dot" />
                    Live configuration draft
                </div>
            </div>

            <div className="settings-panel__shell">
                <section className="settings-panel__content">
                    {renderTabContent()}
                </section>
            </div>
        </div>
    );
};

const SettingsSection = ({ eyebrow, title, description, children }) => (
    <section className="settings-section">
        <div className="settings-section__header">
            <span className="settings-section__eyebrow">{eyebrow}</span>
            <h2 className="settings-section__title">{title}</h2>
            <p className="settings-section__description">{description}</p>
        </div>
        {children}
    </section>
);

const FormGrid = ({ children }) => (
    <div className="settings-form-grid">{children}</div>
);

const InputCard = ({ label, hint, children }) => (
    <div className="settings-card">
        <div className="settings-card__header">
            <h3>{label}</h3>
            {hint && <p>{hint}</p>}
        </div>
        {children}
    </div>
);

const ToggleCard = ({ label, description, checked, onChange }) => (
    <div className="settings-card settings-card--toggle">
        <div className="settings-card__header">
            <h3>{label}</h3>
            <p>{description}</p>
        </div>
        <ToggleSwitch checked={checked} onChange={onChange} />
    </div>
);

const UploadCard = ({ label, fileName, onSelect, children }) => (
    <div className="settings-card settings-card--upload">
        <div className="settings-card__header">
            <h3>{label}</h3>
            <p>{fileName || "No file selected yet"}</p>
        </div>
        {children}
        <button type="button" className="settings-upload-button" onClick={onSelect}>
            <i className="bi bi-upload" />
            <span>{fileName ? "Replace file" : "Upload file"}</span>
        </button>
    </div>
);

const ToggleSwitch = ({ checked, onChange }) => (
    <button
        type="button"
        className={checked ? "settings-switch settings-switch--on" : "settings-switch"}
        onClick={() => onChange(!checked)}
    >
        <span className="settings-switch__thumb" />
    </button>
);

const ToggleFieldGrid = ({ children }) => (
    <div className="settings-toggle-grid">{children}</div>
);

const ToggleChip = ({ label, checked, onChange }) => (
    <button
        type="button"
        className={checked ? "settings-chip settings-chip--active" : "settings-chip"}
        onClick={() => onChange(!checked)}
    >
        <span>{label}</span>
        <span className="settings-chip__state">{checked ? "Shown" : "Hidden"}</span>
    </button>
);

const ChecklistGrid = ({ children }) => (
    <div className="settings-check-grid">{children}</div>
);

const CheckTile = ({ label, checked, onChange }) => (
    <label className={checked ? "settings-check settings-check--active" : "settings-check"}>
        <input
            type="checkbox"
            checked={checked}
            onChange={(event) => onChange(event.target.checked)}
        />
        <span>{label}</span>
    </label>
);

const RoleCard = ({ title, subtitle, value, accent }) => (
    <article className={`settings-role-card settings-role-card--${accent}`}>
        <span className="settings-role-card__eyebrow">{title}</span>
        <h3>{value}</h3>
        <p>{subtitle}</p>
    </article>
);

export default AdminSettingsPanel;
