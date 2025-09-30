let range = document.getElementById('range');
let result = document.getElementById('result');
range.addEventListener('keydown', (e) => {
    e.preventDefault;
    fibonacci(e.key);

});

function fibonacci(key) {
    if (key == 'Enter') {
        let rangeVal = range.value;
        if (rangeVal == "") {
            result.innerText = "Enter Valid Number.";
            result.style.color = "red";
        }
        else {
            let a = 0;
            let b = 1;
            result.innerText = `Result: ${a + " , " + b} `;
            for (let i = 0; i < rangeVal; i++) {
                let neww = a + b;
                a = b;
                b = neww;
                result.innerText += `, ${+" " + b + " "}  `;
            }

            result.style.color = "black";
            range.value = "";
        }
    }
}