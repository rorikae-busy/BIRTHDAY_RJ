// Password click button
document.addEventListener("DOMContentLoaded", function() {

    let pin = "";
    const correctPin = "1322";
    let attempts = 0;

    const circles = document.querySelectorAll(".circle");
    const hintText = document.getElementById("hint");
    //const warningText = document.getElementById("warning");
    const accessText = document.getElementById("access");

    function press(num) {
        if(pin.length < 4){
            pin += num;
            updateDisplay();
        }

        if(pin.length === 4){
            checkPin();
        }
    }

    function updateDisplay(){
        circles.forEach((circle, index) => {
            if(index < pin.length){
                circle.classList.add("filled");
            } else {
                circle.classList.remove("filled");
            }
        });
    }

    function checkPin(){
        setTimeout(() => {
            if(pin === correctPin){
                accessText.textContent = "Access Granted";
                window.location.href = "home.html";
            } else {
                attempts++;
                if(attempts === 1){
                    accessText.textContent = "Wrong. Try Again! :(";
                    hintText.textContent = "Hint: you and me <3";
                }
                clearPin();
            }
        }, 200);
    }

    function clearPin(){
        pin = "";
        updateDisplay();
    }
    function deletePin(){
        pin = pin.slice(0,-1);
        updateDisplay();
    }

    // expose functions globally so HTML onclick can access them
    window.press = press;
    window.clearPin = clearPin;
    window.deletePin = deletePin;

});