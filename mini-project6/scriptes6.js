class Greek {
  constructor(name, email, phone, type) {
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.type = type;
  }
}

class Display {
  add(greek) {
    let tableBody;
    tableBody = document.getElementById("tableBody");
    let uilist = `<tr>
    <td>${greek.name}</td>
    <td>${greek.email}</td>
    <td>${greek.phone}</td>
    <td>${greek.type}</td>
    </tr>
    `;
    tableBody.innerHTML += uilist;
  }

  clear() {
    let greekForm = document.getElementById("registerform");
    greekForm.reset();
  }

  validate(greek) {
    if (
      greek.name.length < 2 ||
      greek.email.length < 5 ||
      greek.phone.length < 10
    ) {
      return false;
    } else {
      return true;
    }
  }

  show(type, displayMessage) {
    let message = document.getElementById("showmessage");
    message.innerHTML = `<div class="alert alert-${type}" role="alert">
     ${displayMessage}
    </div>`;
    setTimeout(function(){
        message.innerHTML='';
    },3000)
    }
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


// search functionality
// search functionality
let searchForm = document.querySelector('form[role="search"]');
searchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let searchInput = searchForm.querySelector('input[type="search"]').value.toLowerCase();
    let tableRows = document.querySelectorAll('#tableBody tr');

    tableRows.forEach(row => {
        let rowText = row.innerText.toLowerCase();
        if (rowText.includes(searchInput)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
});