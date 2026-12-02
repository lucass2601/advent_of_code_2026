const fs = require("fs")

const INPUT_FILE = "./input.txt"

fs.readFile(INPUT_FILE, 'utf-8', (err, data) => {
    if (err) {
        console.log(err)
        return
    }
    evaluateIdsCount(data)
})

const evaluateIdsCount = (nums) => {
    const idsArray = nums.split("\n")
    const countedRows = []    

  for (let i = 0; i < idsArray.length; i++) {
    const matchedRow = countedRows.find(row => row.value === idsArray[i]) 

    if (matchedRow) {
        matchedRow.count++
    } else {
        countedRows.push({value: idsArray[i], count: 0})
    }
  }
  
  const idsByFrequency = countedRows.sort((a, b) => b.count - a.count);
  multiplyMostCommonIds(idsByFrequency.splice(0, 3))
}

const multiplyMostCommonIds = (mostCommonIds) => {
    let result = 1
    mostCommonIds.map(x => result *= x.value)
    console.log(result);
}
