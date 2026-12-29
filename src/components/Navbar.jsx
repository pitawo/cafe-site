import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useShop();
    const location = useLocation();

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <img src={logo} alt="" width="36" height="36" />
                <span>カフェサイト</span>
            </Link>

            <div className="navbar-right">
                <div className="navbar-links">
                    <Link to="/" className="navbar-home">ホーム</Link>
                    <Link to="/menu">メニュー</Link>
                </div>

                <div className="navbar-actions">
                    <Link to="/cart" aria-label={`カート${cartCount > 0 ? `（${cartCount}点）` : ''}`} style={{ position: 'relative' }}>
                        <ShoppingBag size={24} aria-hidden="true" />
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: -8,
                                right: -8,
                                backgroundColor: 'var(--color-brand-accent)',
                                color: 'white',
                                fontSize: '0.75rem',
                                borderRadius: '50%',
                                width: '18px',
                                height: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="navbar-user">
                            <span className="navbar-name"><User size={24} aria-hidden="true" />{user.name}</span>
                            <button onClick={logout} className="btn btn-outline navbar-btn">
                                ログアウト
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            state={{ from: location.pathname }}
                            className="btn btn-primary navbar-btn"
                        >
                            サインイン
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
