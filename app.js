const apiKey="bfe98c0dca06062400b122afc4317976";
const enetrplace=document.querySelector("#place");
const btn=document.querySelector("#submit");
const weatherData=document.querySelector(".weather-data");
const imgIcon=document.querySelector(".icon");

btn.addEventListener("click",()=>{
    // console.log(enetrplace.value)
    const cityname=enetrplace.value;

    getWeatherInfo(cityname);
});

async function getWeatherInfo(cityname){
    try{
           const response= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${apiKey}&units=metric`);
           if(!response.ok){
            throw new Error("api is down currently");
           }
         const data= await response.json();
          //console.log(data);
         const temprature=Math.floor(data.main.temp);
         const description= data.weather[0].description;
         const icon=data.weather[0].icon;
         const details=[
            `Feels like: ${Math.floor(data.main.feels_like)}°C`,
            `Humidity: ${data.main.humidity}%`,
            `wind speed: ${data.wind.speed}m/s`
         ]
         
         weatherData.querySelector(".temp").textContent = `${temprature}°C`;
         weatherData.querySelector(".desc").textContent = `${description}`
         imgIcon.innerHTML=`<img src="https://openweathermap.org/img/wn/${icon}.png" alt="">`
         weatherData.querySelector(".details").innerHTML = details.map((detail)=>{
           return  `<div>${detail}</div>`
         }).join(" ");
}catch(err){
      weatherData.querySelector(".temp").textContent =""
       imgIcon.innerHTML=""
        weatherData.querySelector(".desc").textContent ="An Error occur";
}
    }

    //"First, we select all input and display elements using querySelector. Then we add a click event on the button, which calls the function. Inside the function, we fetch data from the API using async/await. After getting the response, we check if it is valid using response.ok. Then we convert the response into JSON format and store it in a variable. From that data, we extract temperature, description, and icon. We then display this data on the UI using textContent and innerHTML. If any error occurs, it is handled in the catch block."
   