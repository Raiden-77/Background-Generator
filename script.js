// var css = document.querySelector('h3');
// var color1 = document.querySelector('.color1');
// var color2 = document.querySelector('.color2');
// var body = document.getElementById('gradient');


// color1.addEventListener("input", function(){
//     body.style.background = 'linear-gradient(to right, ' + color1.value + ', ' + color2.value + ')';
// })


// color2.addEventListener("input", function(){
//     body.style.background = 'linear-gradient(to right, ' + color1.value + ', ' + color2.value + ')';
    
// })


// Get references to the color inputs and the body
const color1 = document.querySelector(".color1");
const color2 = document.querySelector(".color2");
const body = document.body;

// Function to update the background gradient
function setGradient() {
    body.style.background = `linear-gradient(to right, ${color1.value}, ${color2.value})`;

    css.textContent = body.style.background + '; ';
}

// Add event listeners to both color inputs
color1.addEventListener("input", setGradient);
color2.addEventListener("input", setGradient);

// Optional: set an initial gradient when page loads
// setGradient();
