
const converterForm = document.getElementById("converterForm");
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const message = document.getElementById("message");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");

// Absolute zero limits for each unit.
const absoluteZeroLimits = {
    C: -273.15,
    F: -459.67,
    K: 0
};

// Unit names.
const unitNames = {
    C: "Celsius",
    F: "Fahrenheit",
    K: "Kelvin"
};

// Clear previous conversion results.
function clearResults() {
    celsiusResult.textContent = "—";
    fahrenheitResult.textContent = "—";
    kelvinResult.textContent = "—";
}

// Display a user-friendly message.
function showMessage(text, type = "error") {
    message.textContent = text;

    message.className = type === "success"
        ? "message success"
        : "message";
}

// Format numbers up to two decimal places.
function formatTemperature(value) {
    const roundedValue = Number(value.toFixed(2));

    // Avoid displaying negative zero.
    return (
        Object.is(roundedValue, -0) ? 0 : roundedValue
    ).toFixed(2);
}

// Convert the selected temperature into Celsius.
function convertToCelsius(value, unit) {
    if (unit === "C") {
        return value;
    }

    if (unit === "F") {
        return (value - 32) * 5 / 9;
    }

    if (unit === "K") {
        return value - 273.15;
    }
}

// Convert Celsius into Fahrenheit and Kelvin.
function convertFromCelsius(celsius) {
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    return {
        celsius,
        fahrenheit,
        kelvin
    };
}

// Handle form submission.
converterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const rawValue = temperatureInput.value.trim();
    const selectedUnit = unitSelect.value;

    // Reset previous results and messages.
    clearResults();
    showMessage("");

    // Check empty input.
    if (rawValue === "") {
        showMessage("Please enter a temperature.");
        temperatureInput.focus();
        return;
    }

    const temperature = Number(rawValue);

    // Check invalid or non-finite numbers.
    if (!Number.isFinite(temperature)) {
        showMessage("Please enter a valid numeric temperature.");
        temperatureInput.focus();
        return;
    }

    // Get absolute zero limit for selected unit.
    const limit = absoluteZeroLimits[selectedUnit];

    // Format absolute zero label correctly.
    const limitLabel = selectedUnit === "K"
        ? "0 K"
        : `${limit}°${selectedUnit}`;

    // Validate absolute zero.
    if (temperature < limit) {
        showMessage(
            `Temperature cannot be below absolute zero (${limitLabel}).`
        );

        temperatureInput.focus();
        return;
    }

    // Convert input temperature to Celsius.
    const celsius = convertToCelsius(
        temperature,
        selectedUnit
    );

    // Calculate all three temperature units.
    const results = convertFromCelsius(celsius);

    // Display Celsius result.
    celsiusResult.textContent =
        `${formatTemperature(results.celsius)} °C`;

    // Display Fahrenheit result.
    fahrenheitResult.textContent =
        `${formatTemperature(results.fahrenheit)} °F`;

    // Display Kelvin result.
    kelvinResult.textContent =
        `${formatTemperature(results.kelvin)} K`;

    // Display success message.
    showMessage(
        `Successfully converted from ${unitNames[selectedUnit]}.`,
        "success"
    );
});
