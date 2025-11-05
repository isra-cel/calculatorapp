function calculate(answer)
{
    let firstnumber = document.getElementById("firstnumber").value
    let secondnumber = document.getElementById("secondnumber").value
    let result = document.getElementById("result")

    parseFloat(firstnumber)
    parseFloat(secondnumber)


    if (answer === "add")
    {
       let numberA = parseFloat(firstnumber)
       let numberB = parseFloat(secondnumber)
       let number = numberA + numberB
       result.textContent=number
    }

    if (answer === "subtract")
    {
        let number = firstnumber - secondnumber
        result.textContent=number
    }

    if (answer === "multiply")
    {
        let number = firstnumber * secondnumber
        result.textContent=number
    }

    if (answer === "divide")
    {
        let number = firstnumber / secondnumber
        result.textContent=number
    }

}