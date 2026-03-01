const dogButton = document.getElementById("dog-button");
const dogContainer = document.getElementById("dog-container");
const catButton = document.getElementById("cat-button");
const catContainer = document.getElementById("cat-container");
const weatherButton = document.getElementById("weather-button");
const weatherContainer = document.getElementById("weather-container");
const CSButton = document.getElementById("cs-button");
const CSContainer = document.getElementById("cs-container");
const wikiButton = document.getElementById("wiki-button");
const wikiContainer = document.getElementById("wiki-container");
const nonsenseButton = document.getElementById("nonsense-button");
const nonsenseContainer = document.getElementById("nonsense-container");
const catfactButton = document.getElementById("catfact-button");
const catfactContainer = document.getElementById("catfact-container");
const noiseButton = document.getElementById("noise-button");
const noiseContainer = document.getElementById("noise-container");


async function getDogImage() {
    // Fetch data from the Dog API
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await response.json();

    //Clear previous image (if any)
    dogContainer.innerHTML = "";

    //Create an image element inside the dogContainer and display it
    const img = document.createElement("img");
    img.src = data.message;
    console.log(data.message);

    //Append the image to the container
    dogContainer.appendChild(img);
}

async function getCatImage() {
    const response = await fetch("https://api.thecatapi.com/v1/images/search");
    const data = await response.json();

    catContainer.innerHTML = "";

    const img = document.createElement("img");
    img.src = data[0].url;

    catContainer.appendChild(img);
}

async function getWeather() {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=39.73&longitude=-104.99&current=temperature_2m&timezone=America%2FDenver");
    const data = await response.json();

    let tempc = data.current.temperature_2m;
    let tempf = (tempc * 9 / 5 + 32).toFixed(1);

    weatherContainer.innerHTML = "";

    //const tempDisplay = document.createElement("div");
    //tempDisplay.classList.add("temp-display");
    
    //tempDisplay.innerText = `Current temperature in Denver is ${tempf}°F and ${tempc}°C.`

    const tempDisplay = document.createElement('h1');
    tempDisplay.textContent = `Current temperature in Denver is ${tempf}°F and ${tempc}°C.`;

    weatherContainer.appendChild(tempDisplay);

}

async function getCS() {
    let url = "http://colormind.io/api/";
    let data = {
        model : "default"
    }

    // Using this method as described on the api's website.
    // I'm aware its outdated but I couldn't figure out how to retool it.
    let http = new XMLHttpRequest();

    http.onreadystatechange = function() {
        if(http.readyState == 4 && http.status == 200) {
            let palette = JSON.parse(http.responseText).result;
            CSContainer.innerHTML = "";

            palette.forEach(color => {
                const red = color[0], green = color[1], blue = color[2];
                const rgbColorString = `rgb(${red} ${green} ${blue})`;
                const box = document.createElement("div");
                box.classList.add("box")
                box.style.backgroundColor = rgbColorString;
                CSContainer.append(box);
            });
        }
    }

    http.open("POST", url, true);
    http.send(JSON.stringify(data));

    console.log(http)
    console.log(data)
}

function goToExternalLink(link) {
    window.location.href = link;
}

async function getWiki() {
    const response = await fetch("https://en.wikipedia.org/api/rest_v1/page/random/summary");
    const data = await response.json();
    
    // Create article content
    wikiContainer.innerHTML = "";
    const article = document.createElement("div");
    article.classList.add("article")
    const header = document.createElement('h1')
    header.textContent = data.title;
    const img = document.createElement("img");
    img.src = data.thumbnail.source;

    // Create button that goes to article
    const newButton = document.createElement('button');
    newButton.textContent = 'Go to article';
    newButton.classList.add('external-link-button');
    newButton.addEventListener('click', goToExternalLink);
    newButton.addEventListener('click', () => goToExternalLink(data.content_urls.desktop.page));
    wikiContainer.appendChild(newButton);

    // Add article preview content to webpage
    article.appendChild(header)
    article.appendChild(img)
    article.appendChild(newButton)

    wikiContainer.appendChild(article);
}

async function getNonsense(){
    fetch('http://metaphorpsum.com/paragraphs/1/1')
    .then(response => {
        return response.text();
    })
    .then(commitMessage => {
        nonsenseContainer.innerHTML = "";
        const nonsense = document.createElement('h1');
        nonsense.textContent = commitMessage;
        
        nonsenseContainer.appendChild(nonsense);
    });
}

async function getCatfact(){
    const response = await fetch("https://meowfacts.herokuapp.com/");
    const data = await response.json();

    catfactContainer.innerHTML = "";
    const catfact = document.createElement('h1');
    catfact.textContent = data.data[0];

    catfactContainer.appendChild(catfact);
}

async function getNoise(){
    let r = document.getElementById("redInput").value;
    let b = document.getElementById("blueInput").value;
    let g = document.getElementById("greenInput").value;

    url = `https://php-noise.com/noise.php?r=${r}&g=${g}&b=${b}&tiles=50&tileSize=7&borderWidth=0&mode=around&json`

    const response = await fetch(url);
    const imageBlob = await response.blob();
    
    const imageUrl = URL.createObjectURL(imageBlob);
    const img = document.createElement("img");
    img.src = imageUrl;

    //Append the image to the container
    noiseContainer.innerHTML = "";
    noiseContainer.appendChild(img);
}

dogButton.addEventListener("click", getDogImage);
catButton.addEventListener("click", getCatImage);
weatherButton.addEventListener("click", getWeather);
CSButton.addEventListener("click", getCS);
wikiButton.addEventListener("click", getWiki);
nonsenseButton.addEventListener("click", getNonsense);
catfactButton.addEventListener("click", getCatfact);
noiseButton.addEventListener("click", getNoise);