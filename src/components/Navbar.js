import { Link } from 'react-router-dom';

function Navbar(){
    return(
        <nav style={{display: 'flex', gap: '20px', padding: '10px', background: '#ccc'}}>
            <h2>CleanKart</h2>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>
        </nav>
    );
}

export default Navbar;