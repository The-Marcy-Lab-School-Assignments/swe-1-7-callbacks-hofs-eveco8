// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
return arr.forEach((item, index) => {
  console.log(`Value: ${item}, index: ${index}.`) 
})

  // for (let i = 0; i < arr.length; i++) {
  //   let valuesInArr = arr[i]
  //   let index = i
  //   console.log(`Value: ${valuesInArr}, index: ${index}.`)
  // }
};

const makePeopleHappy = (arrOfObj) => {
  return arrOfObj.forEach((person) => person.isHappy = true)

  // for (let i = 0; i < arrOfObj.length; i++) {
  //   arrOfObj[i].isHappy = true
  // }
};

const getEvenNumbers = (arrOfNum) => {
  return arrOfNum.filter((num) => num % 2 === 0)

  // newArr = []
  // for (i = 0; i < arrOfNum.length; i++) {
  //   if (arrOfNum[i] % 2 === 0) {
  // //     newArr.push(arrOfNum[i])
  // //   }
  // }
  // return newArr
};

const doubleEveryNumber = (arrOfNum) => {
    return arrOfNum.map((num) => num * 2)
  // newArr = []
  // for (i = 0; i < arrOfNum.length; i++) {
  //   let doubledNum = arrOfNum[i] * 2
  //   newArr.push(doubledNum)
  // }
  // return newArr
};

const convertToBooleans = (arrOfValues) => {
  // return arrOfValues.map((value) => {
  //   if(value) {
  //     return true
  //   } else {
  //     return false
  //   }
  return arrOfValues.map(values => Boolean(values));

  // newArr = []
  // for (i = 0; i < arrOfValues.length; i++) {
  //   if (arrOfValues[i]) {
  //     newArr.push(true)
  //   } else {
  //     newArr.push(false)
  //   }
  // }
  // return newArr
};

// Create your own Higher Order Functions:
const myForEach = (array, callback) => {
  for (i = 0; i < array.length; i++) {
    callback(array[i])
  }
};

const myMap = (array, transform) => {
  newArr = []
  for (i = 0; i < array.length; i++) {
    let value = transform(array[i])
    newArr.push(value)
  }
  return newArr
};

const myFilter = (array, test) => {
  newArr = []
  for (i = 0; i < array.length; i++) {
    let value = test(array[i])
    if (value) {
      newArr.push(array[i])
    }
  }
  return newArr
};

const myFind = (array, test) => {
  for (i = 0; i < array.length; i++) {
    let value = test(array[i])
    if (value) {
      return array[i]
    }
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
