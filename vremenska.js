const apiKey = "52e02b767db07349808cd38d7dbf398a";
const citySelect = document.getElementById('citySelect');

citySelect.addEventListener('change', () => {
    const city = citySelect.value;
    if (city === "") return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=hr`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if(data.cod === 200) {
               
                document.getElementById('cityName').innerText = data.name;
                document.getElementById('temp').innerText = Math.round(data.main.temp) + "°C";
                document.getElementById('description').innerText = data.weather[0].description;
                
              
                const iconCode = data.weather[0].icon;
                const iconElement = document.getElementById('weatherIcon');
                iconElement.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
                iconElement.style.display = "block";

                
                promijeniPozadinu(data.weather[0].main);
            }
        })
        .catch(err => console.error("Greška:", err));
});

function promijeniPozadinu(stanje) {
    let s = stanje.toLowerCase();
    let body = document.body;

    if (s.includes("cloud")) {
        body.style.backgroundImage = "url('oblacno.jpg')";
    } else if (s.includes("clear")) {
        body.style.backgroundImage = "url('suncano.jpg')";
    } else if (s.includes("rain") || s.includes("drizzle")) {
        body.style.backgroundImage = "url('kisovito.jpg')";
    } else if (s.includes("mist") || s.includes("fog")) {
        body.style.backgroundImage = "url('maglovito.jpg')";
    } else if (s.includes("wind") || s.includes("storm")) {
        body.style.backgroundImage = "url('vjetrovito.jpg')";
    }
}