// client/src/components/admin/AdminNav.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assesets/logo.png';

const AdminNav = () => {
    const { logout, impersonatingUser, exitImpersonation } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleExitImpersonation = async () => {
        const success = await exitImpersonation();
        if (success) {
            navigate('/admin'); // Go back to admin dashboard
        }
    };

    return (
        <div style={navContainerStyle}>
            <div style={brandSectionStyle}>
                <img src={logo} alt="Moni Accessories Logo" style={brandLogoStyle} />
                <h3 style={brandTitleStyle}>Moni Accessories Admin</h3>
            </div>

            <ul style={navListStyle}>
                <li style={navItemStyle}>
                    <Link to="/admin" style={navLinkStyle}>
                        <i className="fas fa-tachometer-alt" style={navIconStyle}></i> Dashboard
                    </Link>
                </li>
                <li style={navItemStyle}>
                    <Link to="/admin/products" style={navLinkStyle}>
                        <i className="fas fa-box-open" style={navIconStyle}></i> Products
                    </Link>
                </li>
                <li style={navItemStyle}>
                    <Link to="/admin/customers" style={navLinkStyle}>
                        <i className="fas fa-users" style={navIconStyle}></i> Customers
                    </Link>
                </li>
                <li style={navItemStyle}>
                    <Link to="/admin/orders" style={navLinkStyle}>
                        <i className="fas fa-shopping-basket" style={navIconStyle}></i> Orders
                    </Link>
                </li>
                <li style={navItemStyle}>
                    <Link to="/admin/settings" style={navLinkStyle}>
                        <i className="fas fa-cog" style={navIconStyle}></i> Settings
                    </Link>
                </li>
            </ul>

            <div style={rightSectionStyle}>
                {impersonatingUser && (
                    <div style={impersonationAlertStyle}>
                        <p style={impersonationTextStyle}>
                            <i className="fas fa-user-secret" style={impersonationIconStyle}></i> Impersonating:
                            <strong style={{ marginLeft: '5px' }}>{impersonatingUser.firstName} {impersonatingUser.lastName}</strong>
                        </p>
                        <button onClick={handleExitImpersonation} style={exitImpersonationButtonStyle}>
                            Exit
                        </button>
                    </div>
                )}
                <button onClick={handleLogout} style={logoutButtonStyle}>
                    <i className="fas fa-sign-out-alt" style={navIconStyle}></i> Logout
                </button>
            </div>
        </div>
    );
};

// --- Updated Inline Styles for a Top-Aligned Navigation Bar (Admin) ---

const navContainerStyle = {
    height: '65px',
    width: '100%',
    backgroundColor: '#ffffff', // Clean white background
    color: '#333',
    padding: '0 25px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontFamily: 'Inter, Arial, sans-serif',
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 1000,
};

const brandSectionStyle = {
    display: 'flex',
    alignItems: 'center',
};

const brandLogoStyle = {
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    marginRight: '10px',
    border: '2px solid #6A1B4D', // Deep magenta accent
};

const brandTitleStyle = {
    fontSize: '1.4em',
    fontWeight: '700',
    color: '#6A1B4D', // Deep magenta
    letterSpacing: '0.5px',
    margin: 0,
};

const navListStyle = {
    listStyle: 'none',
    padding: 0,
    margin: '0 auto', // Center the navigation links
    display: 'flex',
    alignItems: 'center',
    gap: '25px',
};

const navItemStyle = {
    // No specific style needed, link styles handle it
};

const navLinkStyle = {
    color: '#555',
    textDecoration: 'none',
    fontSize: '0.95em',
    fontWeight: '500',
    padding: '10px 0', // Padding for hover effect
    transition: 'color 0.3s ease, border-bottom 0.3s ease',
    borderBottom: '2px solid transparent',
    ':hover': {
        color: '#6A1B4D', // Deep magenta on hover
        borderBottom: '2px solid #6A1B4D',
    },
};

const navIconStyle = {
    marginRight: '8px',
    fontSize: '0.9em',
};

const rightSectionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
};

const logoutButtonStyle = {
    background: 'none',
    border: 'none',
    color: '#C0392B', // Dark red for logout
    cursor: 'pointer',
    fontSize: '0.95em',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'color 0.3s ease',
    ':hover': {
        color: '#E74C3C',
    },
};

const impersonationAlertStyle = {
    padding: '8px 15px',
    backgroundColor: '#F7DC6F', // Muted yellow
    color: '#2c3e50',
    borderRadius: '5px',
    fontSize: '0.85em',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 2px 6px rgba(247, 220, 111, 0.4)',
};

const impersonationTextStyle = {
    margin: 0,
    lineHeight: '1.2',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
};

const impersonationIconStyle = {
    fontSize: '1em',
};

const exitImpersonationButtonStyle = {
    background: '#C0392B',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '3px',
    cursor: 'pointer',
    fontSize: '0.8em',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease',
};

export default AdminNav;