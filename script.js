const div = document.querySelector('#result');
let city = document.querySelector('h1');

let input = document.querySelector('#input');

let btn = document.querySelector('button');

let temp = document.querySelector('#temp');

let state = document.querySelector('#state');

let country = document.querySelector('#country');

let condition = document.querySelector('#condition');

let humidity = document.querySelector('#Humidity');

let feels_like = document.querySelector('#feels_like');

let wind = document.querySelector('#Wind');

let img = document.querySelector('#img');

function getWeather() {
    const cityName = input.value.trim();
    fetch(`https://api.weatherapi.com/v1/current.json?key=${'481501177c1a43eea70121107251007'}&q=${cityName}`) 
        .then((res)=>{
            return res.json();
        })
        .then((data)=> {
            city.innerText=`${data.location.name}`
            temp.innerText=`${data.current.temp_c}°C`
            state.innerText=`${data.location.region},`
            country.innerText=`${data.location.country}`
            condition.innerText=`${data.current.condition.text}`
            humidity.innerText=`${data.current.humidity}%`
            feels_like.innerText=`${data.current.feelslike_c}°C`;
            wind.innerText=`${data.current.wind_kph} km/h`
            img.src = "https:" + data.current.condition.icon;
            document.getElementById('box-1').style.display = 'block';
            document.getElementById('box-2').style.display = 'block';
            document.getElementById('box-3').style.display = 'block';
            //document.body.style.backgroundImage = getBackgroundImage(data.current.condition.text);
        })
}

// function getBackgroundImage(condition) {
//     condition = condition.toLowerCase();

//     if (condition.includes("sunny") || condition.includes("clear")) {
//         return "url('C:\Users\anshu\Downloads\pexels-brett-sayles-912364.webp')";
//     } else if (condition.includes("cloud")) {
//         return "url('C:\Users\anshu\Downloads\pexels-pixabay-414659.webp')";
//     } else if (condition.includes("rain")) {
//         return "url('C:\Code Playground\Project #2\pexels-hikaique-125510.webp')";
//     } else if (condition.includes("snow")) {
//         return "url('C:\Code Playground\Project #2\pexels-fmaderebner-869258.webp')";
//     } else if (condition.includes("mist") || condition.includes("fog")) {
//         return "url('C:\Code Playground\Project #2\pexels-eberhardgross-1367192.jpg')";
//     } else if (condition.includes("thunder")) {
//         return "url('C:\Code Playground\Project #2\pexels-jplenio-1102915.webp')";
//     } 
// }


btn.addEventListener('click',getWeather);
