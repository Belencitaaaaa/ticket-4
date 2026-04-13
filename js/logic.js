function getData() {
    let weight = Number(document.getElementById("weight").value);
    let country = document.getElementById("destination").value.toLowerCase();
    let priority = document.getElementById("priority").checked;

    let cost = 0;

    if (weight <= 0 || country === "") {
        document.getElementById("result").textContent = "Invalid ";
        return;
    }

    if (country === "el salvador") {
        cost = weight * 2;
    } else {
        cost = weight * 5;
    }

    if (priority) {
        cost += 10;
    }

    document.getElementById("result").textContent =
        "Shipping cost: $" + cost;
}