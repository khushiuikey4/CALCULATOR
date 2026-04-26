let input = document.querySelector(".inp");
input.value = "0";
let ac = document.querySelector(".ac");
let de = document.querySelector(".de");
let rem = document.querySelector(".rem");
let div = document.querySelector(".div");
let seven = document.querySelector(".seven");
let eight = document.querySelector(".eight");
let nine = document.querySelector(".nine");
let multi = document.querySelector(".multi");
let four = document.querySelector(".four");
let five = document.querySelector(".five");
let six = document.querySelector(".six");
let min = document.querySelector(".min");
let one = document.querySelector(".one");
let two = document.querySelector(".two");
let three = document.querySelector(".three");
let add = document.querySelector(".add");
let dZero = document.querySelector(".dZero");
let zero = document.querySelector(".zero");
let res = document.querySelector(".res");
let operators = ['+', '-', '*', '/', '%'];
let arr = [];
let invalid = false;
let isOperator = (c) => {
    for (let val of operators) {
        if (val === c) return true;
    }
    return false;
}

ac.addEventListener("click", () => {
    input.value = "0";
})
de.addEventListener("click", () => {
    if (input.value.length === 1) input.value = "0";
    else input.value = (input.value).slice(0, (input.value).length - 1);
})
rem.addEventListener("click", () => {
    // if (Number(input.value) === 0) return;
    if (invalid) input.value = "0";
    if ((input.value)[input.value.length - 1] == '%') return;
    if (isOperator((input.value)[input.value.length - 1])) {
        input.value = input.value.slice(0, input.value.length - 1);
    }
    input.value += "%";
    invalid = false;
})
div.addEventListener("click", () => {
    // if (Number(input.value) === 0) return;
    if (invalid) input.value = "0";
    if ((input.value)[input.value.length - 1] == '/') return;
    if (isOperator((input.value)[input.value.length - 1])) {
        input.value = input.value.slice(0, input.value.length - 1);
    }
    input.value += "/";
    invalid = false;
})
seven.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "7";
    invalid = false;
})
eight.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "8";
    invalid = false;
})
nine.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "9";
    invalid = false;
})
multi.addEventListener("click", () => {
    // if (Number(input.value) === 0) return;
    if (invalid) input.value = "0";
    if ((input.value)[input.value.length - 1] == '*') return;
    if (isOperator((input.value)[input.value.length - 1])) {
        input.value = input.value.slice(0, input.value.length - 1);
    }
    input.value += "*";
    invalid = false;
})
four.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "4";
    invalid = false;
})
five.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "5";
    invalid = false;
})
six.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "6";
    invalid = false;
})
min.addEventListener("click", () => {
    if (invalid) input.value = "0";
    // if (Number(input.value) === 0) input.value = "";
    if ((input.value)[input.value.length - 1] == '-') return;
    if (isOperator((input.value)[input.value.length - 1])) {
        input.value = input.value.slice(0, input.value.length - 1);
    }
    input.value += "-";
    invalid = false;
})
one.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "1";
    invalid = false;
})
two.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "2";
    invalid = false;
})
three.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "3";
    invalid = false;
})
add.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if ((input.value)[input.value.length - 1] == '+') return;
    if (isOperator((input.value)[input.value.length - 1])) {
        input.value = input.value.slice(0, input.value.length - 1);
    }
    input.value += "+";
    invalid = false;
})
dZero.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "00";
    invalid = false;
})
zero.addEventListener("click", () => {
    if (invalid) input.value = "0";
    if (Number(input.value) === 0) input.value = "";
    input.value += "0";
    invalid = false;
})

let isValid = (str) => {
    if (str == "" || str[0] == '*' || str[0] == '/' || str[0] == '+' || isOperator(str[str.length - 1])) return false;
    for (let i = 1; i < str.length; i++) {
        if (isOperator(str[i]) && isOperator(str[i - 1])) return false;
    }
    return true;
}
let priority = (c) => {
    if (c == '+' || c == '-') return 0;
    return 1;
}
let solve = (a, b, op) => {
    if (op == '+') return a + b;
    else if (op == '-') return a - b;
    else if (op == '*') return a * b;
    else if (op == '/') {
        if (b != 0) return a / b;
        else {
            input.value = "Invalid Input";
            return;
        }
    }
    return a % b;
}
let evaluate = (s) => {
    let ans = 0;
    let val = [];
    let op = [];
    let curr = 0;
    for (let i = 0; i < s.length; i++) {
        if (isOperator(s[i])) {
            val.push(curr);
            curr = 0;
            while (op.length && priority(op[op.length - 1]) >= priority(s[i])) {
                let operator = op[op.length - 1];
                op.pop();
                let b = val[val.length - 1];
                val.pop();
                let a = val[val.length - 1];
                val.pop();
                let n = solve(Number(a), Number(b), operator);
                if (input.value == "Invalid Input") return;
                val.push(n);
            }
            op.push(s[i]);
        } else curr = curr * 10 + Number(s[i]);
    }
    val.push(curr);
    while (op.length) {
        let operator = op[op.length - 1];
        let b = val[val.length - 1];
        val.pop();
        let a = val[val.length - 1];
        val.pop();
        let nAns = solve(a, b, operator);
        if (input.value == "Invalid Input") return;
        val.push(nAns);
        op.pop();
    }
    let finalAns;
    if (val.length) {
        finalAns = Number(val[0]);
    }
    return finalAns;
}
res.addEventListener("click", () => {
    if ((Number(input.value)) !== 0) {
        if (Number(input.value)) return;
        else if (isValid(input.value)) {
            let e = evaluate(input.value);
            if (input.value !== "Invalid Input") input.value = e;;
        } else input.value = "Invalid Input";
    }
    if (input.value === "Invalid Input") invalid = true;
})


