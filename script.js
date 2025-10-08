window.addEventListener("load", function ()
{
    let numberofClicks = 0;

    // Get tag references. 
    let clickCounterTag = document.getElementById("clickcounter");
    let clickButtonTag = document.getElementById("clickbutton");

    // Define a function for updating the click counter. 
    let clickButtonUpdate = function()
    {
        numberofClicks++;

        clickCounterTag.innerText = numberofClicks;
    };

    // Call the function every time the button has been clicked. 
    clickButtonTag.addEventListener("click",clickButtonUpdate);
});