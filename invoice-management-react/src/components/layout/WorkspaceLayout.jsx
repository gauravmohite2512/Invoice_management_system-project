import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { ROLE_LABELS } from "../../utils/roleConfig";
import "./WorkspaceLayout.css";

const WorkspaceLayout = (props) => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.clear();
        setTimeout(() => {
            navigate("/login");
        }, 100);
    };

    return (
        <div className="workspace-shell">
            <aside className="workspace-shell__sidebar">
                <div className="workspace-shell__brand">
                    <span className="workspace-shell__eyebrow">
                        {props.eyebrow}
                    </span>
                    <h1 className="workspace-shell__title">
                        Invoice Management
                    </h1>
                    <p className="workspace-shell__subtitle">
                        {props.subtitle}
                    </p>
                </div>

                <nav className="workspace-shell__nav">
                    {props.sections.map((section) => (
                        <div
                            key={section.label}
                            className={`workspace-shell__section workspace-shell__section--${section.variant || "default"}`}
                        >
                            <span className="workspace-shell__section-label">
                                {section.label}
                            </span>
                            {section.items.map((item) => (
                                <NavLink
                                    key={item.to}
                                    className="workspace-shell__link"
                                    to={item.to}
                                >
                                    <span className="workspace-shell__icon">
                                        <i className={item.icon} />
                                    </span>
                                    <span>{item.label}</span>
                                </NavLink>
                            ))}
                        </div>
                    ))}
                </nav>

                <div className="workspace-shell__footer">
                    <button
                        className="workspace-shell__logout"
                        onClick={logout}
                    >
                        Log Out
                    </button>
                </div>
            </aside>

            <main className="workspace-shell__content">
                <div className="workspace-shell__topbar">
                    <div>
                        <h2 className="workspace-shell__heading">
                            {props.heading}
                        </h2>
                        <p className="workspace-shell__toptext">
                            {props.topText}
                        </p>
                    </div>
                    <div className="workspace-shell__badge">
                        <i className={`bi ${props.badgeIcon}`} />
                        <span>{ROLE_LABELS[props.role]}</span>
                    </div>
                </div>

                <div className="workspace-shell__panel">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default WorkspaceLayout;
