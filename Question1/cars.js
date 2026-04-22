// This defines an array/declares an array
const carMakes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

//We declare it so we can use it again
let currentCar;

//Used to load the page and display a new car
(function () {
  const makeList = document.getElementById("make-list");
  const guessBtn = document.getElementById("guess-btn");
  const carName = document.getElementById("car-name");
  const carType = document.getElementById("car-type");
  const carImg = document.getElementById("car-img");

  const cars = [
    {
      name: "Mustang",
      type: "Coupe",
      make: "Ford",
      img: "images/download (12).jpg",
    },
    {
      name: "C-class",
      type: "Sedan",
      make: "Benz",
      img: "images/images (2).jpg",
    },
    {
      name: "A4",
      type: "Sedan",
      make: "Audi",
      img: "images/download (11).jpg",
    },
    {
      name: "Corolla",
      type: "Sedan",
      make: "Toyota",
      img: "images/download (13).jpg",
    },
    {
      name: "Golf",
      type: "Hatchback",
      make: "VW",
      img: "images/images (2).jpg",
    },
    {
      name: "3 Series",
      type: "Sedan",
      make: "BMW",
      img: "images/download (10).jpg",
    },
  ];

  // This is for choosing/selecting amongst the different options
  carMakes.forEach(function (make) {
    const opt = document.createElement("option");
    opt.value = make;
    opt.textContent = make;
    makeList.appendChild(opt);
  });
  //Functions for dissplaying a new car
  function displayNewCar() {
    const randomIndex = Math.floor(Math.random() * cars.length);
    currentCar = cars[randomIndex];

    carName.textContent = currentCar.name;
    carType.textContent = currentCar.type;
    carImg.src = currentCar.img;
    //Removes hidden class to display the image
    carImg.classList.remove("hidden");

    guessBtn.disabled = false;
  }

  displayNewCar();

  guessBtn.addEventListener("click", function () {
    // guessBtn.ClassList.add("disabled")
    guessBtn.disabled = true;

    const userGuess = makeList.value;
    if (!userGuess) return;

    const correctSpan = document.getElementById("correct");
    const totalSpan = document.getElementById("total");

    totalSpan.textContent = Number(totalSpan.textContent) + 1;

    if (userGuess === currentCar.make) {
      correctSpan.textContent = Number(correctSpan.textContent) + 1;
      //totalSpan.textContent = Number(totalSpan.textContent) + 1;
    }

    displayNewCar();
  });
})();
