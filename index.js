function formatname(Firstname, Lastname) {
    return `${Firstname} ${Lastname}`;
}

function getGreating(timeOfDay) {
    if (timeOfDay == 'morning') {
        return 'Good morning';
    }

    if (timeOfDay == 'afternoon') {
        return 'Good afternoon';
    }

    return 'Good evening';
}

function greetUser(Firstname, Lastname, timeOfDay) {
    const name = formatname(Firstname, Lastname);
    const greeting = getGreating(timeOfDay);

    return `${greeting}, ${name}!`;
}

document.getElementById('greeting1').innerText =
    greetUser('John', 'Doe', 'morning');

document.getElementById('greeting2').innerText =
    greetUser('Jane', 'Smith', 'afternoon');

document.getElementById('greeting3').innerText =
    greetUser('Alice', 'Johnson', 'evening');