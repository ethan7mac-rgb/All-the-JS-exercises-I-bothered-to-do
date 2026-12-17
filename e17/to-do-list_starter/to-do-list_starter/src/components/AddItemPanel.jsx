export function AddItemPanel({
    inputFieldText,
    inputChangeHandler,
    buttonClickHandler,
}) {
    return (
        <div className="mt-5 p-3 border">
            <label htmlFor="task" className="form-label">
                Enter a task
            </label>
            <input
                type="text"
                className="form-control"
                id="task"
                value={inputFieldText}
                onChange={(evt) => inputChangeHandler(evt.target.value)}
            ></input>
            <button
                type="button"
                className="btn btn-primary mt-3"
                onClick={buttonClickHandler}
            >
                OK
            </button>
        </div>
    );
}
