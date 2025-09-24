        const cityName = document.querySelector(".cityName");
        const apiKey = "1562fce084fd2e66d428737ca0d5fd0b";
        const api = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=`;
        const city = document.querySelector(".city");
        const humidity = document.querySelector(".humdity");
        const windSpeed = document.querySelector(".wind-speed");
        const searchbtn = document.querySelector(".search-btn");
        const temperature = document.querySelector(".temperature");
        const weatherIcon = document.querySelector(".weather-icon");
       
        
        async function weatherData() {
           const location = cityName.value;
           const response = await fetch(api + `${location}&APPID=${apiKey}`)
            const data = await response.json()
            console.log( data);
            
             if (data.cod === "404"){
                alert("city not found");
                return;
            }else{

                // displaying the data
            temperature.innerHTML = data.main.temp  + "°c" ;
            city.innerHTML = data.name.toUpperCase() + ", " + data.sys.country ;
            humidity.innerHTML = data.main.humidity + "%" ;
            windSpeed.innerHTML = data.wind.speed + " km/hr"

            cityName.value = "";
           
           let weather = data.weather;
            console.log(weather[0].main);
            //condition to check the weather icon
             if (weather[0].main === "snow"){
                 weatherIcon.src = "weather-img/snow.png";
            }else if (weather[0].main === "rain"){
                 weatherIcon.src = "weather-img/rain.png";
            }else if (weather[0].main === "Clear"){
                 weatherIcon.src = "weather-img/clear.png";
            }else if (weather[0].main === "Clouds"){
                 weatherIcon.src = "weather-img/clouds.png";
            }else if (weather[0].main === "mist"){
                 weatherIcon.src = "weather-img/mist.png";
            }else if (weather[0].main === "drizzle"){
                 weatherIcon.src = "weather-img/drizzle.png";   
            }else{
                weatherIcon.src = "weather-img/.png";
                }
            }

        }  
        searchbtn.addEventListener("click", weatherData);
        
        cityName.addEventListener("keyup",(event) =>{
            if (event.key === "Enter"){
                weatherData();
            }
        });
      
        
   