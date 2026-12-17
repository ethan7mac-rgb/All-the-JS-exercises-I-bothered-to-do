const priceFormatter = new Intl.NumberFormat("en-US");

function Monitor({ monitor, isInCart, onAddToCart }) {
    return (
        <tr>
            <td>{monitor.id}</td>
            <td>{monitor.description}</td>
            <td>{monitor.resolution}</td>
            <td>{monitor.size}</td>
            <td>{monitor.refreshRate}</td>
            <td>{monitor.ips ? "Yes" : "No"}</td>
            <td>{priceFormatter.format(monitor.price)}</td>
            <td>
                <button
                    type="button"
                    className="btn btn-outline-primary text-nowrap"
                    onClick={() => onAddToCart(monitor)}
                    disabled={isInCart}
                >
                    {isInCart ? "Added" : "Add to Cart"}
                </button>
            </td>
        </tr>
    );
}

export default Monitor;
