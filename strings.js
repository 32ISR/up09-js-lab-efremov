sentence = "  javascript — это просто!  "
capital = sentence.trim()
console.log(capital[0].toUpperCase() + capital.slice(1))

lastName = "Иванов"
Name = "Иван"
group = "ИСР-32"
avg = 4.75
console.log(`Студент ${lastName} ${Name}, группа ${group}, средний балл: ${avg}`)

date = "2025-03-15".split("-")
console.log(`${date[2]}.${date[1]}.${date[0]}`)

text = "Node.js разработчик"
console.log(text.startsWith("Node"))   
console.log(text.endsWith("разработчик"))

account = 42
console.log(String(account).padStart(8, "0"))