let travelerName = "Denis"
let destination = "Bujumbura"
let month = "July"
let hasPassport = true

let createTravelPlan = function(travelerName, destination, month, hasPassport) {
    if (hasPassport === true) {
        return `${travelerName} is planning to visit ${destination} in ${month}. The trip is possible!`;
    } else {
        return `Sorry, ${travelerName} cannot travel to ${destination} yet because they don't have a passport.`;
    }
}
createTravelPlan()

let finalPlan = createTravelPlan(travelerName, destination, month, hasPassport);

console.log(finalPlan);