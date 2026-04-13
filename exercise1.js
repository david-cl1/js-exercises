let studentName= "Dennis"
let age =20
let country ="kenya"
let paidFees= true

function checkEligibility () {
    if (age>18 && paidFees ===true)
        return "The student is eligible to join the course"
    else
        return 'The student is not eligible'
}
