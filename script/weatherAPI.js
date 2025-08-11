

function buttonClicked() {
    const inputValue = document.querySelector(".cin").value;
    console.log(inputValue);
    getTheData(
        `https://api.openweathermap.org/data/2.5/weather?q=${inputValue}&appid=4f0a229500c85a882ed83385bc87bd7f&units=metric`
    );
}

function updateGUI(d) {
    main = d.main;

    var targetElement = document.querySelector(".card-wrapper");
    targetElement.innerHTML = `
    <div class="card">
        <p>country name: ${d.name}</p>

        <div class="weather">
            <p>Today is ${d.weather[0].main}</p>
        </div>

        <div class="weather-box">
            <p>average temperature: ${main.temp} °C</p>
            <p>min temp: ${main.temp_min} °C </p>
            <p>max temp: ${main.temp_max} °C </p>
            <p>feels like ${main.feels_like} °C</p>
        </div>


    </div>
    `;
}

function showProblemWithData() {
    alert("wrong country name. enter again");
}

async function getTheData(url) {
    let response = await fetch(url);
    window.theData = {};

    if (response.ok) {
        theData = await response.json();
        updateGUI(theData);
    } else {
        showProblemWithData();
    }
}
