function ShoppingCart({ count, onClick }) {
    return (
        <button
            type="button"
            className="btn btn-info btn-lg mb-2"
            onClick={onClick}
        >
            Shopping Cart
            <span className="badge text-bg-dark ms-2" aria-label={`${count} items in cart`}>
                {count}
            </span>
        </button>
    );
}

export default ShoppingCart;
