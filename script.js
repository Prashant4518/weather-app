const box = document.querySelector('.box');
const search = document.querySelector('.search .search-box button');
const weatherBox = document.querySelector('.description');
const weatherDetail = document.querySelector('.details');
const error404 = document.querySelector('.not-found');


search.addEventListener('click',() => {

    const apikey = `5852befb1f7e452dfb9390aa64c3fb9b`;
    const city = document.querySelector('.search .search-box input').value ;

    if(city == '')
        return;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`).then(response => response.json()).then(json =>{

        if(json.cod == 404){
            weatherBox.classList.remove('active');
            weatherDetail.classList.remove('active');
            error404.classList.add('active');
            return;
        }

        weatherBox.classList.add('active');
        weatherDetail.classList.add('active');
        error404.classList.remove('active');

        const image = document.querySelector('.description img');
        const temp = document.querySelector('.description .temperature');
        const desc = document.querySelector('.description .description');
        const humid = document.querySelector('.details .humidity .info-humidity span');
        const wind = document.querySelector('.details .wind .info-wind span');

        switch(json.weather[0].main){
            case 'Clear':
                image.src = 'images/clear.png';
                break;

            case 'Rain':
                image.src = 'images/rain.png';
                break;

            case 'Snow':
                image.src = 'images/snow.png';
                break;  

            case 'Clouds':
                image.src = 'images/cloud.png';
                break;
            
            case 'Mist':
                image.src = 'images/mist.png';
                break;
            
            case 'Haze':
                image.src = 'images/mist.png';
                break;

            default:
                image.src = 'images/cloud.png'

        }

        temp.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;
        desc.innerHTML = `${json.weather[0].description}`;
        humid.innerHTML = `${json.main.humidity}%`;
        wind.innerHTML = `${parseInt(json.wind.speed)}Km/h`

    })

})