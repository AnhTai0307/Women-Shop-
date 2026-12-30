const checkNumber = () => {
    let num = document.getElementById("number").value;

    if (num % 2 === 0) {
        document.getElementById("result").innerText="even";
    }
    else{
        document.getElementById("result").innerText="odd";
    }

}