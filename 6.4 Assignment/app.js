// object and object method
const car = {
    make: "ford",
    year: "1987",
    name: "mustang",
    color: "grey",
    addons: ["power moonroof/sunroof", "19 inch wheels", "leather seats"],
    fullyFuntional: true,
    sayFunctional: function(){
      console.log(this.fullyFuntional);
        }
};

car.sayFunctional();
console.log(car.year)

// arrays and array methods

const homes = ["1 BR", "2 BR", "3 BR", "Studio"];

document.querySelector('#array').innerHTML = homes;

homes.sort().reverse();

for(let home of homes){
    console.log(home);
}

document.querySelector('#arrayFunct').innerHTML = homes;