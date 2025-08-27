let currentUserData = [];
document.querySelector('#myForm').addEventListener('submit', (event) => {
    event.preventDefault();
    
    const amountInput = document.querySelector('#amount');
    const count = Number(amountInput.value);

    if (count <= 0 || count > 1000) {
        alert("Please Enter a Number Between 0 to 1000");
        return;
    }
    
    const submitBtn = document.querySelector('#myForm [type="submit"]');
    const originalBtnText = submitBtn.value;
    submitBtn.value = 'Loading...';
    submitBtn.disabled = true;

    const userResults = document.querySelector('#userResults');
    userResults.innerHTML = '';

    fetch(`https://randomuser.me/api/?results=${count}`)
        .then((response) => response.json())
        .then((data) => {
            currentUserData = data.results; 

            displayUsers(currentUserData);

        })
        .catch((error) => {
            alert("Something went wrong", error);
        })
        .finally(() => {
            submitBtn.value = originalBtnText;
            submitBtn.disabled = false;
        });
});

function displayUsers(users){
    const nameFormat = document.querySelector('#name').value;
    let output = '';

    for (const user of users){
        let displayedName = ''
        if (nameFormat === 'fname'){
            displayedName = user.name.first
        }
        else{
                displayedName = user.name.last
        }

        output += `<div class="row text-center">
        <div class="col">${displayedName}</div>
        <div class="col">${user.gender}</div>
        <div class="col">${user.location.country}</div>
        <div class="col">${user.email}</div>
        </div>`;
    }

    const userResults = document.querySelector('#userResults')
    userResults.innerHTML = output;

document.querySelector('#name').addEventListener('change', () => {
    if (currentUserData.length > 0) {
        displayUsers(currentUserData);
    }
})}