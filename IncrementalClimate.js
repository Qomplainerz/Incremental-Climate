/* =========================
    Sections
    ========================= */

const gameState =
{
    trees: 0,
    secondsElapsed: 0,
    temperatureDelta: 1.5,
    co2EmissionsPerSecond: 10,
    co2AbsorbtionPerTree: 0.02,
    totalCo2Absorbed: 0
};

/* =========================
    DOM References
    ========================= */

const plantTreeButton = document.getElementById("plant-tree-button");
const treeCountElement = document.getElementById("tree-count");
const temperatureDeltaElement = document.getElementById("temperature-delta");
const climateStateElement = document.getElementById("climate-state");
const co2EmissionsElement = document.getElementById("co2-emissions");
const co2AbsorbtionElement = document.getElementById("co2-absorbtion");
const co2BalanceElement = document.getElementById("co2-balance");
const secondsElapsedElement = document.getElementById("seconds-elapsed");
const totalCo2AbsorbedElement = document.getElementById("total-co2-absorbed");

/* =========================
    Event Handlers
    ========================= */

plantTreeButton.addEventListener("click", function()
{
    gameState.trees +=1;
    updateEnvironment();
    updateUI();
});

/* =========================
    Core Logic
    ========================= */

function calculateCo2Absorbtion()
{
    return gameState.trees * gameState.co2AbsorbtionPerTree;
}

function calculateNetCo2Balance()
{
    return gameState.co2EmissionsPerSecond - calculateCo2Absorbtion();
}

function updateTemperature(netCo2)
{
    /*
        Vereinfachtes Modell:
        - positiver CO2-Überschuss erhöht Temperatur
        - negativer Überschuss senkt Temperatur
        - Faktor stark vereinfacht
    */

    const temperatureChangeFactor = 0.0005;

    gameState.temperatureDelta += netCo2 * temperatureChangeFactor;

    if (gameState.temperatureDelta < 0)
    {
        gameState.temperatureDelta = 0;
    }
}

function updateClimateState()
{
    climateStateElement.classList.remove(
        "climate-warming",
        "climate-stable",
        "climate-cooling"
    );

    if (gameState.temperatureDelta > 1.5)
    {
        climateStateElement.textContent = "Climate is warming";
        climateStateElement.classList.add("climate-warming");
    }
    else if (gameState.temperatureDelta > 1.2)
    {
        climateStateElement.textContent = "Climate is relatively stable";
        climateStateElement.classList.add("climate-stable");
    }
    else
    {
        climateStateElement.textContent = "Climate is cooling";
        climateStateElement.classList.add("climate-cooling");
    }
}

/* =========================
    Update Functions
    ========================= */

function updateEnvironment()
{
    const absorbtion = calculateCo2Absorbtion();
    const netCo2 = calculateNetCo2Balance();

    gameState.totalCo2Absorbed += absorbtion;

    updateTemperature(netCo2);
    updateClimateState();
}

function updateUI() 
{
    treeCountElement.textContent = gameState.trees;
    temperatureDeltaElement.textContent =
        (gameState.temperatureDelta >= 0 ? "+" : "") +
        gameState.temperatureDelta.toFixed(2);
    co2EmissionsElement.textContent =
        gameState.co2EmissionsPerSecond.toFixed(2);
    co2AbsorbtionElement.textContent =
        calculateCo2Absorbtion().toFixed(2);
    co2BalanceElement.textContent =
        calculateNetCo2Balance().toFixed(2);
    secondsElapsedElement.textContent =
        gameState.secondsElapsed;
    totalCo2AbsorbedElement.textContent =
        gameState.totalCo2Absorbed.toFixed(2);
}

/* =========================
    Game Loop
    ========================= */

setInterval(function ()
{
    gameState.secondsElapsed += 1;
    updateEnvironment();
    updateUI();
}, 1000);

/* =========================
    Initial Render
    ========================= */

updateUI();
updateClimateState();
