//Encapsulation: private fields and getters/setters
class BankAccount {
    #balance = 0; //PRIVATE
    constructor(initial = 0){
        this.#balance = initial;
    }
    deposit(amount) {
        if (amount <= 0) throw new Error ('Amount must be positive');
        this.#balance += amount;
    }
    withdraw(amount){
        if (amount > this.#balance) throw new Error('insufficient funds')
            this.#balance -= amount;
    }
    getBalance(){
        return this.#balance
    }
}
const acc = new BankAccount(100);
acc.deposit(50);
console.log(acc.getBalance());// 150