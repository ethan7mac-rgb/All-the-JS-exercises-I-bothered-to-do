export function ToDoList({ items, toggleItemHandler, deleteItemHandler }) {
    let tags = items.map((item) => {
        return (
            <div className="row display-5" key={item.id}>
                <div className="col-1">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        checked={item.complete}
                        onChange={() => toggleItemHandler(item)}
                    />
                </div>
                <div className="col-10">
                    {item.complete ? <s>{item.description}</s> : item.description}
                </div>
                <div className="col-1">
                    <button
                        type="button"
                        className="btn p-0 border-0 bg-transparent"
                        aria-label={`Delete ${item.description}`}
                        onClick={() => deleteItemHandler(item)}
                    >
                        <i className="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        );
    });

    return <>{tags}</>;
}
