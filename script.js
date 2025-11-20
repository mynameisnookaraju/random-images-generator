let button = document.querySelector("button");
let main = document.querySelector("main");
let arr = [
  "./images/image1.jpg",
  "./images/image2.jpg",
  "./images/image3.jpg",
  "./images/image4.jpg",
  "./images/image5.jpg",
  "./images/image6.jpg",
  "./images/image7.jpg",
  "./images/image8.jpg",
];





button.addEventListener("click", () => {
  let image = document.createElement("div");
  let randomImages = Math.floor( Math.random() * arr.length);

  let x = Math.random() *90;
  let y = Math.random() *90;
  let rotate = Math.random() * 360;
  let scale = Math.random() * 3;



  image.style.width = ("6rem");
  image.style.height = ("10rem");
  image.style.backgroundImage = `url(${arr[randomImages]})`;
  image.style.backgroundSize = "cover";
  image.style.backgroundPosition = "center";
  image.style.position = "absolute";
  image.style.left = x + "%";
  image.style.top =  y + "%";
  image.style.scale = scale 
  

   main.appendChild(image);
  
 
});
