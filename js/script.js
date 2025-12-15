//Variables and Element Selection

const apiKey = "77b9d5f8799080d685a770cabf156f32";
const ACCESS_KEY_UNSPLASH_API = "scHOnvOjQ9JjRC-omaw-i5KjdePPf5Pp--AlY2iXlxY";


const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search");


const cityElement = document.querySelector("#city")
const tempElement = document.querySelector("#temperature span")
const descElement = document.querySelector("#description")
const weatherIconElement = document.querySelector("#weather-icon")
const countryElement = document.querySelector("#country")
const humidityElement = document.querySelector("#humidity span")
const windElement = document.querySelector("#wind span")
const weatherCointainer = document.querySelector('#weather-data');

//Calling API's

async function getPictures(query) {
  const res = await fetch(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=5&orientation=landscape`,
    {
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY_UNSPLASH_API}`
      }
    }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text); // mostra "Rate Limit Exceeded"
  }

  const data = await res.json();
  return data.results;
}

const getWeatherData = async(city) => {
  const apiWeatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=en`

  const res = await fetch(apiWeatherURL)
  const data = await res.json()
  console.log(data)
  return data;
}

const getFlagsData = async (countryFlag) => {
  const res = await fetch(`https://api.api-ninjas.com/v1/countryflag?country=${countryFlag}`, {
    headers: {
      'X-Api-Key': 'r76dsFLgBII3WtwUJmzInw==0lTDAd5SvKLE4Fyf'
    }
  });

  const data = await res.json();
  return data
};

//Showing the Results on page/DOM

function setBodyBackground(url) {
  document.body.style.backgroundImage = `url("${url}")`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.minHeight = "100vh";
}

const showWeatherData = async (city) => {

  const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
  countryElement.hidden = true;
  weatherIconElement.hidden = true;
  weatherCointainer.classList.add("hidden")
  const data = await getWeatherData(city);
  const countryCode = data.sys.country;
  const flagData = await getFlagsData(countryCode);
  const pictureData = await getPictures(data.name);
  const chosenPictures = pictureData[Math.floor(Math.random() * pictureData.length)];
  setBodyBackground(chosenPictures.urls.regular)
  const flagUrl = flagData.rectangle_image_url;
  cityElement.innerText = data.name;
  tempElement.innerText = parseInt(data.main.temp);
  descElement.innerText = capitalize(data.weather[0].description);
  weatherIconElement.setAttribute("src", `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`);
  countryElement.setAttribute("src", flagUrl);
  humidityElement.innerText = `${data.main.humidity}%`;
  windElement.innerText = `${parseInt(data.wind.speed)} km/h`;
  weatherIconElement.hidden = false;
  countryElement.hidden = false;
  weatherCointainer.classList.remove("hidden");
}


//Events

searchBtn.addEventListener("click", (e) =>{
  e.preventDefault();
  const city = cityInput.value;
  showWeatherData(city)
  
})