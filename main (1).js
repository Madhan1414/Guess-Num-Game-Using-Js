let n,n1;
function check()
{
    n = Math.floor(Math.random()*20)+1
    document.getElementById("A").innerHTML =n
    
    n1 = Number(document.getElementById("N").value)

    if(n == n1)
    {
        document.getElementById("show").innerHTML ="Correct Answer"
    }
    else if(n != n1)
    {
        document.getElementById("show").innerHTML ="Wrong Answer"
    }
    else if(n1>20)
    {
        window.alert("wrong integer")
    }
    color();
}
function Again()
{
    n=n
    document.getElementById("A").innerHTML = "?";
    document.getElementById("Bg").style.backgroundColor = "#222222"
    // console.log(n);
}
function color()
{
    if(n == n1)
    {
        document.getElementById("Bg").style.backgroundColor = "green"
    }
    else if(n != n1){
        document.getElementById("Bg").style.backgroundColor = "red"
    }
}
