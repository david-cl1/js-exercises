let name="David"
let age =20
let city="Nairobi"
let favoriteProgrammingLanguage="Rust"

function createLearnerSummary () {
    function studentName () {
        return (name)
    }
    function studentAge () {
        if (age>=18) {
            return ("adult learner")
        }
        else {
            return("young learner")
        }
    }
    function favCity () {
        return (city)
    }
    function favLanguage () {
        return (favoriteProgrammingLanguage)
    }
    console.log (`${studentName()} is an ${studentAge()} from ${favCity()} who loves ${favLanguage()}`)
}

createLearnerSummary ()