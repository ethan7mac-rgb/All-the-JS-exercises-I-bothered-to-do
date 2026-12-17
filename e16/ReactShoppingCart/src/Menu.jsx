import Monitor from "./Monitor.jsx";

function Menu({ monitors, cartIds, onAddToCart }) {
    return (
        <div className="table-responsive">
            <table className="table">
                <caption className="visually-hidden">Available monitors</caption>
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Description</th>
                        <th scope="col">Resolution</th>
                        <th scope="col">Size</th>
                        <th scope="col">Refresh Rate</th>
                        <th scope="col">IPS</th>
                        <th scope="col">Price</th>
                        <th scope="col"><span className="visually-hidden">Actions</span></th>
                    </tr>
                </thead>
                <tbody>
                    {monitors.map((monitor) => (
                        <Monitor
                            key={monitor.id}
                            monitor={monitor}
                            isInCart={cartIds.has(monitor.id)}
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Menu;
