// Lab Exercise 1: maxOfTwoNumbers()
function maxOfTwoNumbers(num1, num2)
{
    if(num1 == num2)
    {
        return num1;
    }
    else if(num1 > num2)
    {
        return num1;
    }
    else if(num1 < num2)
    {
        return num2;
    }
    else
    {
        return 'ERROR!1';
    }
}

console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 9));


// Lab Exercise 2: isAdult()
function isAdult(age)
{
    if(age >= 18)
    {
        return 'Adult';
    }
    else
    {
        return 'Minor';
    }
}

console.log('Exercise 2 Result:', isAdult(21));



// Lab Exercise 3: isCharAVowel()
function isCharAVowel(char)
{
    if(char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u')
    {
        return true;
    }
    else
    {
        return false;
    }
}

console.log('Exercise 3 Result:', isCharAVowel("a"));

// Lab Exercise 4: generateEmail()
function generateEmail(name, domain)
{
    return name + '@' + domain;
}

console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));

// Exercise 5: greetUser()

function greetUser(name, timeOfDay)
{
    return 'Good ' + timeOfDay + ', ' + name;
}

console.log('Exercise 5 Result:', greetUser("Sam", "morning"));

// Exercise 6: maxOfThree()
function maxOfThree(num1, num2, num3)
{
    return Math.max(num1, num2, num3);
}

console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));

// Exercise 7: calculateTip()
function calculateTip(billAmount, tipPercentage)
{
    return billAmount * (tipPercentage / 100);
}

console.log('Exercise 7 Result:', calculateTip(50, 20));

// Exercise 8: convertTemperature()
function convertTemperature(temp, scale)
{
    if(scale == 'C')
    {
        return (temp * 9/5) + 32;
    }
    else if(scale == 'F')
    {
        return (temp - 32) * 5/9;
    }
    else
    {
        return 'ERROR!! PLEASE ENTER EITHER C OR F FOR THE SCALE.'
    }
}

console.log('Exercise 8 Result:', convertTemperature(32, "C"));
console.log('Exercise 8 Result:', convertTemperature(32, "F"));

// Exercise 9: basicCalculator()
function basicCalculator(num1, num2, operation)
{
    if(operation == 'subtract')
    {
        return num1 - num2;
    }
    else if(operation == 'add')
    {
        return num1 + num2;
    }
    else if(operation == 'multiply')
    {
        return num1 * num2;
    }
    else if(operation == 'divide')
    {
        return num1 / num2;
    }
    else
    {
        return 'ERROR!! PLEASE ENTER THE RIGHT OPERATION STRING.';
    }
}

console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));

