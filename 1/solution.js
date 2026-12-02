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
    const currentRow = idsArray[i]

    if (currentRow.length === 0)
    break;

    const matchedRow = countedRows.find(row => row.value === currentRow) 

    if (matchedRow) {
        matchedRow.count++
    } else {
        countedRows.push({value: currentRow, count: 1})
    }
  }
  
  const mostCommonIds = [...countedRows].sort((a, b) => b.count - a.count);
  const leastCommonIds = [...countedRows].sort((a, b) => a.count - b.count);
  multiplyIds(mostCommonIds.splice(0, 3))
  multiplyIds(leastCommonIds.splice(0, 3))
}

const multiplyIds = (ids) => {
    let result = 1
    ids.map(row => result *= row.value)
    console.log(result);
}
