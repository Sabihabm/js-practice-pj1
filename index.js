


function clickOff(){
    document.getElementById("offButton").style.backgroundColor =  "#646262";
    document.getElementById("onButton").style.backgroundColor = "#06762a";
    document.getElementById("bulbimage").src ="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";
    document.getElementById("catimage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";
    document.getElementById("switchtext").textContent = "Switched Off";
}



function clickOn(){
    document.getElementById("onButton").style.backgroundColor = "#646262";
    document.getElementById('offButton').style.backgroundColor = "#e41010";
    document.getElementById("bulbimage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png";
    document.getElementById("catimage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-img.png";
    document.getElementById("switchtext").textContent = "Switched On";
}

