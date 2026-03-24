document.getElementById('login-btn').addEventListener('click',function(){
    // get the mobile no input
    const mobileNoInput=document.getElementById('mobile-No-Input')
    const mobileNo=mobileNoInput.value
    console.log(mobileNo)
    // get the pin input
    const pinInput=document.getElementById('pin-input')
    const pin=pinInput.value
    console.log(pin)
    // match the mobile no and pin input
    if(mobileNo=='01234567890' && pin=='1234')
        {
            alert('Login Successfully')
            window.location.assign('home.html')
        }
    else
        {alert
            ('Login Failed')
        }
    return
    // if matched alert login successfully
    // if not matched alert
})



