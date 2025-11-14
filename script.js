
document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("button");

 
    button.addEventListener("click", function() {
        const name = document.getElementById("name").value;
        const age = document.getElementById("age").value; 
        const color = document.getElementById("color").value

        
        document.getElementById("result").textContent = "Hello, " + name + " you are " + age + " years old " + "your favorite color is  " + color + " hahaha okei ka hah!";
    });
});