let addOrUpdate = ""; // global

window.onload = function () {
    // click on table row
    document
        .querySelector("#places")
        .addEventListener("click", handleTableClick);

    // buttons
    document.querySelector("#addButton").addEventListener("click", doAdd);
    document.querySelector("#updateButton").addEventListener("click", doUpdate);
    document.querySelector("#deleteButton").addEventListener("click", doDelete);
    document.querySelector("#doneButton").addEventListener("click", doDone);
    document.querySelector("#cancelButton").addEventListener("click", doCancel);

    refreshTable();
    setInputPanelState(false); // hide input panel
    setButtonStates(false); // disable Delete and Update buttons
};

function doAdd() {
    clearInputPanel();
    setInputPanelState(true);
    setIdInputState(true);
    addOrUpdate = "ADD";
}

function doUpdate() {
    setInputPanelState(true);
    setIdInputState(false);
    addOrUpdate = "UPDATE";
}

function doDelete() {
    let elem = document.querySelector(".selected");
    let id = Number(elem.querySelector("td").innerHTML);
    let url = "http://localhost:8000/capitals/" + id;
    let method = "DELETE";

    let xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
        if (xhr.readyState === XMLHttpRequest.DONE) {
            let resp = JSON.parse(xhr.responseText);
            if (xhr.status === 200) {
                if (resp.data) {
                    alert("delete successful");
                }
                refreshTable();
            } else {
                alert(resp.err); // will never see this
            }
        }
    };
    xhr.open(method, url, true);
    xhr.setRequestHeader("Content-Type", "application/json"); // IMPORTANT
    xhr.send();
}

function doDone() {
    let id = Number(document.querySelector("#idInput").value);
    if (id < 10000 || id > 99999) {
        alert("ID must be a five-digit number.");
        return;
    }
    let city = document.querySelector("#cityInput").value;
    let country = document.querySelector("#countryInput").value;
    let population = Number(document.querySelector("#populationInput").value);
    let obj = {
        id: id,
        city: city,
        country: country,
        population: population,
    };

    let method = addOrUpdate === "ADD" ? "POST" : "PUT";
    let url = "http://localhost:8000/capitals";
    if(method === "PUT"){
        url += "/" + id;
    }

    let xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
        if (xhr.readyState === XMLHttpRequest.DONE) {
            let resp = JSON.parse(xhr.responseText);
            if (addOrUpdate === "ADD") {
                console.log("response", resp);
                if (xhr.status === 201) {
                    if (resp.data) {
                        alert("add successful");
                    }
                    refreshTable();
                } else {
                    alert("Cannot add because the ID is already in use.");
                }
            } else {
                if (xhr.status === 200) {
                    if (resp.data) {
                        alert("update successful");
                    }
                    refreshTable();
                } else {
                    alert(resp.err);
                }
            }
        }
    };
    xhr.open(method, url, true);
    xhr.setRequestHeader("Content-Type", "application/json"); // IMPORTANT
    xhr.send(JSON.stringify(obj));
    setInputPanelState(false);
}

function doCancel() {
    setInputPanelState(false);
}

function refreshTable() {
    let url = "http://localhost:8000/capitals"; // this was a file name, like 'capitals.json' in the first JS course
    let method = "GET";
    let xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
        if (xhr.readyState === XMLHttpRequest.DONE) {
            let response = JSON.parse(xhr.responseText);
            if (xhr.status === 200) {
                console.log(response);
                buildTable(response.data);
                setButtonStates(false);
            } else {
                alert(response.err);
            }
        }
    };
    xhr.open(method, url, true);
    xhr.send();
}

function buildTable(data) {
    let elem = document.querySelector("#places");
    let html = "<table>";
    html +=
        "<tr><th>Id</th><th>City</th><th>Country</th><th>Population</th></tr>";
    for (let item of data) {
        html += "<tr>";
        html += `<td>${item.id}</td>`;
        html += `<td>${item.city}</td>`;
        html += `<td>${item.country}</td>`;
        html += `<td>${item.population.toLocaleString()}</td>`;
        html += "</tr>";
    }
    html += "</table>";
    elem.innerHTML = html;
}

function handleTableClick(evt) {
    let elem = evt.target;
    if (elem.nodeName !== "TD") return;
    clearSelections();
    let row = elem.parentElement;
    row.classList.add("selected");
    populateInputPanel();
    setButtonStates(true);
}

function populateInputPanel() {
    let row = document.querySelector(".selected");
    let tds = row.querySelectorAll("td");
    let id = Number(tds[0].innerHTML);
    let city = tds[1].innerHTML;
    let country = tds[2].innerHTML;
    let population = Number(tds[3].innerHTML.replaceAll(",", ""));
    document.querySelector("#idInput").value = id;
    document.querySelector("#cityInput").value = city;
    document.querySelector("#countryInput").value = country;
    document.querySelector("#populationInput").value = population;
}

function clearInputPanel() {
    document.querySelector("#idInput").value = 0;
    document.querySelector("#cityInput").value = "";
    document.querySelector("#countryInput").value = "";
    document.querySelector("#populationInput").value = 0;
}

function clearSelections() {
    let rows = document.querySelectorAll("tr");
    for (let i = 0; i < rows.length; i++) {
        rows[i].classList.remove("selected");
    }
}

function setButtonStates(value) {
    let updateButton = document.querySelector("#updateButton");
    let deleteButton = document.querySelector("#deleteButton");
    if (value) {
        updateButton.removeAttribute("disabled");
        deleteButton.removeAttribute("disabled");
    } else {
        updateButton.setAttribute("disabled", "disabled");
        deleteButton.setAttribute("disabled", "disabled");
    }
}

function setInputPanelState(value) {
    let elem = document.querySelector("#inputPanel");
    if (value) {
        elem.classList.remove("hidden");
    } else {
        elem.classList.add("hidden");
    }
}

function setIdInputState(value) {
    let elem = document.querySelector("#idInput");
    if (value) {
        elem.removeAttribute("disabled");
    } else {
        elem.setAttribute("disabled", "disabled");
    }
}
