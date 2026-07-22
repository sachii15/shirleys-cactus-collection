function orderPlant(plantName){

let phone = "94772542623";

let message = 
"Hello Shirley's Cactus Collection 🌵%0A%0AI would like to order: " 
+ plantName 
+ "%0A%0ACan you please share availability?";


let url = 
"https://wa.me/" + phone + "?text=" + message;


window.open(url, "_blank");

}



console.log("🌵 Welcome to Shirley's Cactus Collection");