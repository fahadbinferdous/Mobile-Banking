
    document.getElementById('add-money-confirm-btn').addEventListener('click',function(){
        
        // 1-get the bank name and validate
        const bank=getValueFromInput('bank-name')
         if (bank === "") {
        alert("Select a bank");
        return
        
        }
        
        // 1-get the bank number and validate
        const bankAccountNumber=getValueFromInput('bank-account-number-input')
        if(bankAccountNumber.length!=11){alert('Incorrect bank account Number')
            return
        }
        

        // 2-get the add amount, validate, convert to number
        const addAmount=Number(getValueFromInput('add-amount-input'))   
        


        // 3-get the current balance, validate, convert to number
        let availableBalance=Number(document.getElementById('available-balance').innerText)
        
        // 4-calculate new balance
        let balanceAfterTransaction=availableBalance+addAmount
            
        // 5-get the pin and verify
        const pin=getValueFromInput('add-money-pin-input')
            
            // 5.1-true:: show an alert > set balance
            if(pin==='1234') {alert('Added $'+addAmount+' from '+bank+' is successfull')
            document.getElementById('available-balance').innerText=balanceAfterTransaction
            
            // 5.2-get history container
            const history=document.getElementById('history-container')

            // 5.3-create a new div
            const newHistory=document.createElement('div')

            // 5.4-add innerhtml to the new div
            newHistory.innerHTML=
                `<div class="transaction-card p-5 bg-base-300 mb-3">
                    Added $${addAmount} from a/c number ${bankAccountNumber} of ${bank} is successfull in ${new Date()}
                </div>`
            history.append(newHistory)
            }
            // 5.2-false:: show an alert > return
            else {alert('Incorrect pin')
            return}

    })
