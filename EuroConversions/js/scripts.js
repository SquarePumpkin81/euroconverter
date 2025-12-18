const numberInput = document.getElementById("number-input");

function storedConversion(event) {
    event.preventDefault();
    let euros = parseFloat(numberInput.value);
    euros = Number(euros);

    if (isNaN(euros)) {
        document.getElementById("converted").textContent = ` Please enter a valid number`;
    } else if (euros) {
        const converted = Math.round(euros * 1.18 * 100) / 100;
        document.getElementById("converted").textContent = `€${euros} = $${converted}`;

        return converted;
    }
}