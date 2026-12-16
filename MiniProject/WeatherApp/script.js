function GetWeather(){
    const city= document.getElementById("city").value.trim()

    const location =getGeoLocation(city);


}

async function getGeoLocation(city){
    const API_URL= `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit={limit}&appid={API key}`
}