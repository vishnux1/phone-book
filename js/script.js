const apiUrl = "https://jsonplaceholder.typicode.com/users";
let contacts = [];

// Fetch all contacts
async function fetchContacts() {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Failed to fetch data");

        contacts = await response.json();
        displayContacts(contacts);
    } catch (error) {
        alert("Error fetching contacts");
        console.error(error);
    }
}

// Display contacts
function displayContacts(data) {
    const list = document.getElementById("contactList");
    list.innerHTML = "";

    data.forEach(contact => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${contact.name} - ${contact.phone}
            <span>
                <button onclick="updateContact(${contact.id})">Edit</button>
                <button onclick="deleteContact(${contact.id})">Delete</button>
            </span>
        `;
        list.appendChild(li);
    });
}

// Add contact
async function addContact() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;

    if (!name || !phone) {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, phone })
        });

        const newContact = await response.json();
        contacts.push(newContact);
        displayContacts(contacts);

        document.getElementById("name").value = "";
        document.getElementById("phone").value = "";
    } catch (error) {
        alert("Error adding contact");
    }
}

// Update contact
function updateContact(id) {
    const newName = prompt("Enter new name:");
    const newPhone = prompt("Enter new phone:");

    if (!newName || !newPhone) return;

    contacts = contacts.map(contact =>
        contact.id === id ? { ...contact, name: newName, phone: newPhone } : contact
    );

    displayContacts(contacts);
}

// Delete contact
function deleteContact(id) {
    contacts = contacts.filter(contact => contact.id !== id);
    displayContacts(contacts);
}

// Search contact
function searchContact() {
    const searchValue = document.getElementById("search").value.toLowerCase();

    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchValue) ||
        contact.phone.includes(searchValue)
    );

    displayContacts(filtered);
}

// Load data on page load
fetchContacts();
