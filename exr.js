let balance = 1000;

function checkBalance(amount) {
    return new Promise((resolve, reject) => {
        console.log("Checking balance...");
        setTimeout(() => {
            if (balance >= amount) {
                resolve("Sufficient funds.");
            } else {
                reject("Insufficient funds.");
            }
        }, 1000);
    });
}
function deductAmount(amount) {
    return new Promise((resolve, reject) => {
        console.log("Deducting amount...");
        setTimeout(() => {
            if (balance >= amount) {
                balance -= amount;
                resolve(`Amount deducted. New balance: ${balance}`);
            } else {
                reject("Failed to deduct amount due to insufficient funds.");
            }
        }, 1000);
    })
}
function confirmTransaction() {
    return new Promise((resolve) => {
        console.log("Confirming transaction...");
        setTimeout(() => {
            resolve("Transaction completed.");
        }, 1000);
    });
}
async function transferMoney(amount) {
    try {
        const step1 = await checkBalance(amount);
        console.log(step1);
        const step2 = await deductAmount(amount);
        console.log(step2);
        const step3 = await confirmTransaction();
        console.log(step3);
    } catch (error) {
        console.error("Transaction failed:", error);
    }
}
transferMoney(500);