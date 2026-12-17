import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useState } from "react";
import { ToDoList } from "./components/ToDoList";
import { AddItemPanel } from "./components/AddItemPanel";

function App() {
    // each item will be {description(text), complete(t/f)}
    let [items, setItems] = useState([
        { id: 1, description: "dummy item 1", complete: false },
        { id: 2, description: "dummy item 2", complete: false },
        { id: 3, description: "dummy item 3", complete: false },
    ]);
    let [inputField, setInputField] = useState("");

    function toggleItem(itemToToggle) {
        setItems((currentItems) =>
            currentItems.map((item) =>
                item.id === itemToToggle.id
                    ? { ...item, complete: !item.complete }
                    : item,
            ),
        );
    }

    function deleteItem(itemToDelete) {
        setItems((currentItems) =>
            currentItems.filter((item) => item.id !== itemToDelete.id),
        );
    }

    function handleInputChange(value) {
        setInputField(value);
    }

    function addItem() {
        const description = inputField.trim();
        if (description === "") {
            return;
        }

        setItems((currentItems) => {
            const nextId =
                currentItems.reduce(
                    (highestId, item) => Math.max(highestId, item.id),
                    0,
                ) + 1;
            return [...currentItems, { id: nextId, description, complete: false }];
        });
        setInputField("");
    }

    return (
        <div className="container">
            <h1 className="display-3 mb-5">To Do List (Groceries)</h1>
            <ToDoList
                items={items}
                toggleItemHandler={toggleItem}
                deleteItemHandler={deleteItem}
            />
            <AddItemPanel
                inputFieldText={inputField}
                inputChangeHandler={handleInputChange}
                buttonClickHandler={addItem}
            />
        </div>
    );
}

export default App;
