// function createBankAccount(accountHolder, mobile, email, balance) {
    
//     let currentBalance = balance;

//     return {
//         deposit(amount) {
//             if (amount > 0) {
//                 currentBalance += amount;  
//                 console.log(`₹${amount} deposited successfully.`);
//             } else {
//                 console.log("Invalid deposit amount.");
//             }
//         },

//         withdraw(amount) {
//             if (amount <= 0) {
//                 console.log("Invalid withdrawal amount.");
//             } else if (amount > currentBalance) {
//                 console.log("Insufficient balance.");
//             } else {
//                 currentBalance -= amount;
//                 console.log(`rs${amount} withdrawn successfully.`);
//             }
//         },

//         checkBalance() {
//             console.log(`Current Balance: rs${currentBalance}`);
//         },

//         checkBankProfile() {
//             console.log("----- Bank Profile -----");
//             console.log("Account Holder:", accountHolder);
//             console.log("Mobile:", mobile);
//             console.log("Email:", email);
//             console.log("Balance: rs" + currentBalance);
//         }
//     };
// }

// // Create Account
// const account = createBankAccount("Arpita Pandey","9876543210","arpita@example.com",10000);

// account.checkBankProfile();

// account.deposit(5000);
// account.checkBalance();

// account.withdraw(3000);
// account.checkBalance();

// account.withdraw(15000); 

// console.log(account.currentBalance);


function createBankAccount(AccountHolder , Mobile , Email , Balance =0 ){
    let balance = Number(Balance);
    function deposit(amount){
        if(amount>0){
            balance+=amount;
            sendMail.call(this, "deposit", amount, balance);
            return `Balance is ${balance}`;
        }
        return "Invaild deposit amount";
    }
    function withdraw(amount){
        if(amount>0 && amount<=balance){
            balance-=amount;
            sendMail.call(this, "withdraw", amount, balance); // for apply add ["withdraw", amount, balance]
            return `Balance is ${balance}`;
        }
        return "Insufficient balance";
    }
    function checkBalance(){
        return `Current Balance is ${balance}`;
    }
    return {
        AccountHolder,
        Mobile,
        Email,
        deposit,
        withdraw,
        checkBalance,
    };
}

function sendMail(transaction, amount, balance) {
    console.log(`

To: ${this.Email}

Hello ${this.AccountHolder},

This is to inform you that an amount of ₹${amount} has been successfully ${transaction}ed.

Available Balance: ₹${balance}

`);
}

const account  = createBankAccount(
    "Jil",
    "9638527411",
    "qwerty@gmail.com",
    10000,
)

console.log(account.checkBalance());
console.log(account.deposit(5000));
console.log(account.withdraw(8500));
console.log(account.checkBalance());



//  13. Secure Bank Account (Factory Function + Closures)
// ∙ Create a Factory Function named createBankAccount().
// ∙ Properties:
// ∙ Account Holder
// ∙ Mobile
// ∙ Email
// ∙ Balance should remain private using closures.
// ∙ Methods:
// ∙ I
// ∙ deposit(amount)
// ∙ withdraw (amount)
// ∙ checkBalance()

//using class
class Bank {
  // Private Properties and Methods
  #percentageInProfit = 1.5;
  #calculatePercentage() {
    console.log(
      `Your income will be calculated by ${this.#percentageInProfit} * ${this.balance}`
    );
  }
  // Private Properties and Methods

  static bankCode = 'CBIN0078';
  static getBankCode() {
    return `Bank Code: ${this.bankCode}`;
  }

  constructor(name, mobile, email, amount = 0) {
    this.__accountHolderName = name;
    this.mobile = mobile;
    this._email = email;
    this.balance = amount;
  }

  set email(email) {
    this._email = email;
  }

  get email() {
    return this._email;
  }

  deposit(amount) {
    this.balance += Number(amount);
    console.log(
      `Amount of Rs. ${amount} is Deposited by ${this._accountHolderName}`
    );

    // console.log(sendDepositEmail.call(this, amount));
  }
  checkBalance() {
    console.log(`Your balance is ${this.balance}`);
  }
  withdraw(amount) {
    if (this.balance <= 0 || this.balance < amount) {
      console.log('Insufficient Balance');
      // console.log(InsufficientFundEmail.call(this, amount));
    } else {
      this.balance -= amount;
      // sendWithdrawEmail.call(this, amount);
    }
  }
  getPercentage() {
    console.log(`The Percetage is ${this.#percentageInProfit}`);
    this.#calculatePercentage();
  }
  checkBankProfile() {
    const { _accountHolderName, mobile, email, balance } = this;
    console.log(`Account Holder = ${_accountHolderName} `);
    console.log(`Mobile no. = ${mobile}`);
    console.log(`Email = ${email}`);
    console.log(`Account Balance = ${Number(balance)}`);
  }
  /***
   *
   * set propertyname(){
   * this._propertyName

}
   */
  set accountHolderName(value) {
    this._accountHolderName = value;
  }
  get accountHolderName() {
    return this._accountHolderName;
  }
}

let obj1 = new Bank('Raj', '5959561000', 'raj45@gmail.com', 522000);
console.log(Bank.getBankCode());