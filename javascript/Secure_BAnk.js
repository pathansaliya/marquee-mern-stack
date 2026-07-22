function createBankAccount(accountHolder, mobile, email, balance) {

    function deposit(amount) {
        balance += amount;
        console.log(`Money deposited`);
        console.log(`Current balance: ${balance}`);
    }

    function withdraw(amount) {
        balance -= amount;
        console.log(`Amount after withdrawal: ${balance}`);
    }

    function checkBalance() {
        console.log(`Current balance: ${balance}`);
    }

    function checkBankProfile() {
        console.log(`Account Holder: ${accountHolder}`);
        console.log(`Mobile: ${mobile}`);
        console.log(`Email: ${email}`);
    }

    return {
        deposit,
        withdraw,
        checkBalance,
        checkBankProfile
    };
}

const account = createBankAccount(
    "Saliya",
    89230342,
    "abc@gmail.com",
    0
);

account.deposit(5000);
account.withdraw(2000);
account.checkBalance();
account.checkBankProfile();