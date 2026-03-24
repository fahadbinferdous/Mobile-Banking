document.getElementById('cashout-confirm-btn').addEventListener('click',function(){
    
    // 1-get the agent number and validate
    const agentNumber=getValueFromInput('agent-number-input')
    if(agentNumber.length!=11){alert('Incorrect agent Number')
        return
    }

    // 2-get the cashout amount, validate, convert to number
    const cashoutAmount=getValueFromInput('cashout-amount') 
    

    // 3-get the current balance, validate, convert to number
    let availableBalance=Number(document.getElementById('available-balance').innerText)
    

    // 4-calculate new balance  
    if(cashoutAmount>availableBalance){alert('No available balace')
    return
    }
    let balanceAfterTransaction=availableBalance-cashoutAmount
    
    // 5-get the pin and verify
    const pin=getValueFromInput('cashout-pin-input')
        
        // 5.1-true:: show an alert > set balance
        if(pin==='1234') {alert('Cashout $'+cashoutAmount+' to '+agentNumber+' is successfull in '+new Date())
        document.getElementById('available-balance').innerText=balanceAfterTransaction}
        
        // 5.2-false:: show an alert > return
        else alert('Incorrect pin')

})








// document.getElementById('cashout-confirm-btn').addEventListener('click',function(){
    
//     // 1-get the agent number and validate
//     const agentNumber=document.getElementById('agent-number-input').value
//     if(agentNumber.length!=11){alert('Incorrect agent Number')
//         return
//     }

//     // 2-get the cashout amount, validate, convert to number
//     const cashoutAmount=Number(document.getElementById('cashout-amount').value)   
    


//     // 3-get the current balance, validate, convert to number
//     let availableBalance=Number(document.getElementById('available-balance').innerText)
    

//     // 4-calculate new balance
    
//     if(cashoutAmount>availableBalance){alert('No available balace')
//     return
//     }
//     let balanceAfterTransaction=availableBalance-cashoutAmount
//     // 5-get the pin and verify
//     const pin=document.getElementById('cashout-pin-input').value
        
//         // 5.1-true:: show an alert > set balance
//         if(pin==='1234') {alert('Cashout $'+cashoutAmount+' to '+agentNumber+' is successfull')
//         document.getElementById('available-balance').innerText=balanceAfterTransaction}
        
//         // 5.2-false:: show an alert > return
//         else alert('Incorrect pin')

// })
