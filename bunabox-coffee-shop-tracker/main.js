// BunaBox Coffee Shop Daily Report

const shop = {
    name: "BunaBox",
    location: "Addis Ababa",
    owner: "Hana"
};

const orders = [
    { id: "001", customer: "Abel", item: "Coffee", quantity: 2, price: 80, status: "Paid" },
    { id: "002", customer: "Sara", item: "Tea", quantity: 1, price: 40, status: "Paid" },
    { id: "003", customer: "Dawit", item: "Sandwich", quantity: 2, price: 120, status: "Pending" },
    { id: "004", customer: "Liya", item: "Macchiato", quantity: 1, price: 100, status: "Paid" },
    { id: "005", customer: "Mahi", item: "Juice", quantity: 1, price: 90, status: "Paid" },
    { id: "006", customer: "Nahom", item: "Cake", quantity: 2, price: 70, status: "Pending" }
];

// Calculate order totals
const calculatedOrders = orders.map(order => ({
    ...order,
    total: order.quantity * order.price
}));

// Order statistics
const totalOrders = orders.length;

const paidOrders = calculatedOrders.filter(order => order.status === "Paid");
const pendingOrders = calculatedOrders.filter(order => order.status === "Pending");

const paidCount = paidOrders.length;
const pendingCount = pendingOrders.length;

// Financial calculations
const revenue = paidOrders.reduce((sum, order) => sum + order.total, 0);

const outstanding = pendingOrders.reduce((sum, order) => sum + order.total, 0);

const totalValue = calculatedOrders.reduce((sum, order) => sum + order.total, 0);

const average = totalValue / totalOrders;

// Most expensive order
const mostExpensive = calculatedOrders.reduce((highest, order) =>
    order.total > highest.total ? order : highest
);

// Unique items
const uniqueItems = [...new Set(orders.map(order => order.item))];

// Customer search
const customer = calculatedOrders.find(order => order.customer === "Liya");

// Currency formatter
const money = amount => amount.toFixed(2) + " ETB";


// ==========================================
// DISPLAY DAILY REPORT
// ==========================================

console.log("============================================");
console.log("       BUNABOX COFFEE SHOP DAILY REPORT");
console.log("============================================");

console.log(`Shop: ${shop.name}`);
console.log(`Location: ${shop.location}`);
console.log(`Owner: ${shop.owner}`);

console.log("\nCUSTOMER ORDERS");
console.log("--------------------------------------------");

console.log("Order   Customer   Item        Qty   Total   Status");
console.log("--------------------------------------------");

calculatedOrders.forEach(order => {
    console.log(
        `#${order.id.padEnd(6)} ${order.customer.padEnd(10)} ${order.item.padEnd(12)} ${String(order.quantity).padEnd(5)} ${String(order.total).padEnd(7)} ${order.status}`
    );
});

console.log("--------------------------------------------");

console.log("\nORDER SUMMARY");
console.log("--------------------------------------------");

console.log(`Total Orders: ${totalOrders}`);
console.log(`Paid Orders: ${paidCount}`);
console.log(`Pending Orders: ${pendingCount}`);

console.log("\nFINANCIAL SUMMARY");
console.log("--------------------------------------------");

console.log(`Revenue Collected: ${money(revenue)}`);
console.log(`Outstanding Amount: ${money(outstanding)}`);
console.log(`Total Order Value: ${money(totalValue)}`);
console.log(`Average Order Value: ${money(average)}`);

console.log("\nMOST EXPENSIVE ORDER");
console.log("--------------------------------------------");

console.log(`Customer: ${mostExpensive.customer}`);
console.log(`Item: ${mostExpensive.item}`);
console.log(`Order Total: ${money(mostExpensive.total)}`);
console.log(`Payment Status: ${mostExpensive.status}`);

console.log("\nUNIQUE ITEMS ORDERED");
console.log("--------------------------------------------");

console.log(uniqueItems.join(", "));

console.log("\nCUSTOMER SEARCH");
console.log("--------------------------------------------");

console.log("Searching for: Liya");

if (customer) {
    console.log(`Customer: ${customer.customer}`);
    console.log(`Item: ${customer.item}`);
    console.log(`Quantity: ${customer.quantity}`);
    console.log(`Payment Status: ${customer.status}`);
} else {
    console.log("Customer not found.");
}

console.log("\n============================================");
console.log("             END OF REPORT");
console.log("============================================");