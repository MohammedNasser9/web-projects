
const balanceEl = document.getElementById('balance-amount');
const incomeEl = document.getElementById('income-amount');
const expenseEl = document.getElementById('expense-amount');

const transactionItemsEl = document.getElementById('items');
const formEl = document.getElementById('form-container');

const descriptionEl = document.getElementById('description')
const amountEl = document.getElementById('amount')


// get the transactions from storage if exist


let transactions = new Map();
if (localStorage.transactions) {
  try {
    transactions = new Map(JSON.parse(localStorage.transactions));
    updateTransactionsList();
  } catch {
    transactions = new Map();
  }
}


// Create a Transaction When submit the form
formEl.addEventListener('submit',addTransaction)

function addTransaction(e){
    e.preventDefault();
    
    
    let description = descriptionEl.value.trim();
    let amount = +amountEl.value.trim();
    
    if (!description || isNaN(amount) || amount === 0) return;
    
    transactions.set(Date.now(),{
        description,
        amount
    })
    
    updateTransactionsList();
    
    formEl.reset();

    storeTransactions();
}

function updateTransactionsList(){
    transactionItemsEl.innerHTML = '';

    const reversedTrans = new Map([...transactions].reverse())

    reversedTrans.forEach( (transaction,id) => {

        const itemEl = document.createElement('div');
        itemEl.id = id;
        itemEl.classList.add('item',`${transaction.amount > 0 ? 'positive' : 'negative'}`);

        let netAmount = transaction.amount.toString().startsWith('-')? -transaction.amount:transaction.amount

        itemEl.innerHTML = `
               <p class="item-text">${transaction.description}</p>
               <div class="item-amount">${formatMoney(netAmount)}</div>
               <button class="delete-btn" onclick = 'deleteItem(this,${id})'>&times;</button>
        `
        
        transactionItemsEl.append(itemEl)

    })

    updateSummary()
}

function updateSummary(){
    let trans = [...transactions.values()];
    let balance = trans.reduce((acc,transaction) => {
        return acc+= transaction.amount;
    } ,0)
    
    let income = trans.filter( tran => tran.amount>0).reduce((acc,positiveTran) => {
        return acc += positiveTran.amount
    },0)

    let expense = trans.filter( tran => !(tran.amount>0)).reduce((acc,negativeTran) => {
        return acc += -negativeTran.amount
    },0)

   
    balanceEl.textContent = formatMoney(balance)
    incomeEl.textContent = formatMoney(income)
    expenseEl.textContent = formatMoney(expense)

}

function formatMoney(num){
    return new Intl.NumberFormat('en-US',{
        style:'currency',
        currency:'USD'
    }).format(num)

}

function deleteItem(deleteBtn,id){
    deleteBtn.parentElement.remove();
    transactions.delete(+id);

    updateTransactionsList();

    storeTransactions();
}

function storeTransactions(){
    localStorage.transactions = JSON.stringify([...transactions])
}


