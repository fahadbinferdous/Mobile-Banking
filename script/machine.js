// machine id > input value

function getValueFromInput(id){
    const input=document.getElementById(id);
    const value=input.value;
    return value
}

// machine id > get relevant form on click a button

function showOnlyForm(id){
    // 1- set onclick attribute with this function manually in html buttons 
    // 2- hide all the form
    document.getElementById('add-money-form').classList.add('hidden')
    document.getElementById('cashout-form').classList.add('hidden')
    document.getElementById('history').classList.add('hidden')

    // 3- show only the form
    document.getElementById(id).classList.remove('hidden')
}