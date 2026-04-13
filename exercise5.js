let createProfile = (name, age, country, favFood, isStudent) => {
    
    if (isStudent) {
        return `${name} is ${age} years old from ${country}. They love ${favFood} and are currently a student.`;
    } else {
        return `${name} is ${age} years old from ${country}. They love ${favFood} and are not a student.`;
    }
}

let profile1 = createProfile("David", 25, "Kenya", "Nyama Choma", true)

let profile2 = createProfile("Sarah", 30, "Nairobi", "Pilau", false)

console.log(profile1)
console.log(profile2)