function fnc(value)
{
    document.getElementById("display").value+=value;
}

function calc(){
    let display=document.getElementById("display");
    display.value=eval(display.value);
}

function clearDisplay(){
    document.getElementById("display").value="";
}