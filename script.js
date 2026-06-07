// 1

const user = {
    hobby: "dancing",
    premium: true
}

user.mood = "happy"
user.hobby = "skydiving"
user.premium = false

for(const key of Object.keys(user)){
    console.log(`1. ${key} : ${user[key]}`)
}


// 2

const count = {
    fruit: "apple",
    number: 12,
    day: "tuesday",
    weather: "sunny"
}

function countProps(obj){
    let result = 0            // длинее
    for(const i in obj){      // через фор ин
        result += 1           // 
    }                         //
    return result             //

    return Object.values(obj).length // через значения

    return Object.keys(obj).length // через ключи
}

console.log("2.", countProps(count))


// 3

const employeesObj = {
    anna: 3,
    josh: 7,
    max: 5,
    kate: 2
}

function findBestEmployee(employees){
    let best = ""
    let taskMax = 0
    for(const i of Object.keys(employees)){
        if (employees[i] > taskMax){
            best = i
            taskMax = employees[i]
        }
    }
    return best
}

console.log("3.", findBestEmployee(employeesObj))


// 4

const employeesSal = {
    anna: 3000,
    josh: 7000,
    max: 5000,
    kate: 2000
}

function countTotalSalary(employees){
    let total = 0
    for(const sal of Object.values(employees)){
        total += sal
    }
    return total
}

console.log("4.", countTotalSalary(employeesSal))


// 5

const objArr = [
    {
        name: "anna",
        city: "kyiv"
    },
    {
        name: "pavlo",
        city: "dnipro"
    },
    {
        name: "mila",
        city: "kharkiv"
    }
]

function getAllPropValues(arr, prop){
    let result = []
    for(const obj of arr){
        result.push(obj[prop]) //[prop] = ["anna"]
    } 
    return result
}

console.log("5.", getAllPropValues(objArr, "name"))
console.log("5.", getAllPropValues(objArr, "city"))


// 6

const product = [
    {
        name: "apple",
        price: 30, 
        quantity: 5
    },
    {
        name: "mango",
        price: 50, 
        quantity: 2
    },
    {
        name: "banana",
        price: 20, 
        quantity: 3
    }
]

function calculateTotalPrice(allProdcuts, productName){
    let total = 0
    for(const obj of allProdcuts){
        if(obj.name === productName){
            total = obj.price * obj.quantity
        }
    }
    return total
}

console.log("6.", calculateTotalPrice(product, "apple"))
console.log("6.", calculateTotalPrice(product, "mango"))
console.log("6.", calculateTotalPrice(product, "banana"))