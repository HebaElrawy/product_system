var products = ["Product1", "Product2", "Product3", "Product4", "Product5"];
var productPrices = [10, 15, 7, 12, 9 ];


//show all products 

function showProducts() {
    console.clear();
products.forEach(function(product, index) {
   console.log((index + 1) + "=> " + product + " - Price: $" + productPrices[index]);
});
}showProducts() 

//add new products
function addProduct() {
var newProduct = prompt("Enter the name of the new product:");
var newPrice = +prompt("Enter the price of the new product:");
products.push(newProduct);
productPrices.push(newPrice);
showProducts()
}


//edit products
function editProduct() {
 var productIndex = +prompt("Enter the index of the product to edit:");
var newProductName = prompt("Enter the new name of the product:");
var newProductPrice = +prompt("Enter the new price of the product:");
products.splice(productIndex - 1, 1, newProductName);
productPrices.splice(productIndex - 1, 1, newProductPrice);
showProducts()
}


//delete products
function deleteProduct() {
 var productIndex = +prompt("Enter product number to delete:");
products.splice(productIndex - 1, 1);
productPrices.splice(productIndex - 1, 1);
showProducts()

}


//reset products

function resetProducts() {
       products.length = 0;
    productPrices.length = 0;

    showProducts()
}