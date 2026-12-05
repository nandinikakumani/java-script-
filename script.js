function verifyAccount(callback) {
    callback("1. Account number verified");
}

function verifyCustomer(callback) {
    callback("2. Customer details verified");
}

function checkBalance(callback) {
    callback("3. Account balance checked"`1 );
}

function transferMoney(callback) {
    callback("4. Money transferred successfully!");
}


verifyAccount((res1) => {
    console.log(res1);

    verifyCustomer((res2) => {
        console.log(res2);

        checkBalance((res3) => {
            console.log(res3);

            transferMoney((res4) => {
                console.log(res4);
            });
        });
    });
});
