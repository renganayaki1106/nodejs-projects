const divideFn = (num1, num2) => {
    return new Promise( (resolve, reject) => {
       if(num2 === 0) {
        reject("Cannot divide by 0");
       }
       resolve(num1 / num2);
    })
}

async function maninFn() {
    try{
        console.log(divideFn(20,0));

    }catch(err) {
        console.log("divide error", err);
    }
}

maninFn();