function Greek(name, email, phone, type) {
    this.name = name
    this.email = email
    this.phone = phone
    this.type = type
}

// add the method to valiidate the prototype
Display.prototype.validate = function (greek) {
   
    if (greek.name.length < 2 || greek.email.length < 5 || greek.phone.length < 10) {
        return false
    }
    else {
        return true
    }
}


// clear form
Display.prototype.clear = function () {
    let greekForm = document.getElementById('registerform');
    greekForm.reset();
}


Display.prototype.add = function (greek) {
    tableBody = document.getElementById("tableBody");
    let uilist = `<tr>
    <td>${greek.name}</td>
    <td>${greek.email}</td>
    <td>${greek.phone}</td>
    <td>${greek.type}</td>
    </tr>
    `
    tableBody.innerHTML += uilist
}


Display.prototype.show=function(type,displayMessage){
    let message=document.getElementById("showmessage");
    message.innerHTML=`<div class="alert alert-${type}" role="alert">
 ${displayMessage}
</div>`

setTimeout(function(){
    message.innerHTML='';
},3000)
}


// main function
let greekForm = document.getElementById('registerform');
greekForm.addEventListener('submit', greekFormSubmit)


function greekFormSubmit(e) {
    console.log("form is getting submitted")
    let name = document.getElementById('name').value
    let email = document.getElementById('email').value
    let phone = document.getElementById('phone').value
    let male = document.getElementById('male')
    let female = document.getElementById('female')

    let gender=male.checked?male.value:female.checked?female.value:'';
    
    e.preventDefault()

    let data = new Greek(name, email, phone, gender);
    console.log(data)
    let display = new Display();

    if (display.validate(data)) {
        display.add(data);
        display.clear();
        display.show('success', "Registration is Success")

    }
    else {
        display.show('danger', "Registration is failed please fill out the form properly...")
        display.clear();
    }


}


function Display() {

}