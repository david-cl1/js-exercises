function showClubName (){
    console.log( 'Chess club')
}
function getClubName() {
    return('Chess club')
}

let printClubName= showClubName()
let returnClubName= getClubName()

console.log(printClubName)
console.log(returnClubName)

clubIsOpen = true
function createClubMessage() {
    function meetingDay () {
        return ("Tuesday")
    }
    function clubOpen () {
        if (clubIsOpen === true)
            return (`${returnClubName} meeting is on ${meetingDay()}`)
        else
            return (`${returnClubName} is closed`)
    }
    console.log (clubOpen())
}
createClubMessage()