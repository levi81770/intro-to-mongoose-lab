const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI)
const Customer = require('./models/customers');
const prompt = require('prompt-sync')();

console.log('Welcome to the CRM');

function showMenu() {
    console.log(`
        What would you like to do?

            1. Create a new customer
            2. View all customers
            3. Update a customer
            4. Delete a customer
            5. Exit
        `
    );

}

const createCustomer = async () => {
    const name = prompt('What is the customer name? ');
    const age = prompt('What is the customer age? ');

    try {
        const newCustomer = await Customer.create({ name, age });
        console.log(`You created a new customer:
                     ${newCustomer}`);
    } catch (error) {
        console.log(error.message);
    }
}

const viewCustomers = async () => {
    try {
        const customers = await Customer.find();
        console.log('all customers: ');
        
        customers.forEach(customer => {
            console.log(`id: ${customer.id} -- Name: ${customer.name}, Age: ${customer.age}`);
        });
    } catch (error) {
        console.log(error.message);
    }
}

const updateCustomer = async () => {
    console.log('Below is a list of customers: ');
    await viewCustomers();
    const customerByIdToUpdae = prompt('Copy and paste the id of the customer you would like to update here: ');

    const newName = prompt('What is the customer new name? ');
    const newAge = prompt('What is the customer new age? ');

    try {
        const updatedCustomer = await Customer.findByIdAndUpdate(customerByIdToUpdae, { name: newName, age: newAge }, { returnDocument: 'after' });
        console.log(`You updated the customer to:
                     ${updatedCustomer}`);
    } catch (error) {
        console.log(error.message);
    }
}

const deleteCustomer = async () => {
    console.log('Below is a list of customers: ');
    await viewCustomers();
    const customerByIdToDelete = prompt('Copy and paste the id of the customer you would like to delete here: ');

    try {
        await Customer.findByIdAndDelete(customerByIdToDelete);
        console.log(`You deleted the customer with the id of ${customerByIdToDelete}`);
    } catch (error) {
        console.log(error.message);
    }
}


const runMenu = async () => {
    let shouldContinue = true;
    while (shouldContinue) {
        showMenu();
        const userChoice = prompt('Number of action to run:');
        switch (userChoice) {
            case '1': {
                await createCustomer();
                break;
            }
            case '2': {
                await viewCustomers();
                break;
            }
            case '3': {
                await updateCustomer();
                break;
            }
            case '4': {
                await deleteCustomer();
                break;
            }
            case '5': {
                shouldContinue = false;
                console.log('exiting...');
                await mongoose.connection.close();
                break;
            }
            default: {
                console.log('Invalid option, please try again.');
            }
        }
    }
}
runMenu();



