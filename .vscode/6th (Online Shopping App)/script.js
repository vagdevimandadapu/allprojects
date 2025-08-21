const cartsContainer = document.getElementById("carts-container");
const productsContainer = document.getElementById("products-container");
const Products = [    
  { id: 1, product_name: 'Laptop', price: '45000.25' },
  { id: 2, product_name: 'Mouse', price: '1500.80' },
  { id: 3, product_name: 'Monitor', price: '30000.55' },
  { id: 4,  product_name: 'Tablet', price: '22000.99' },
  { id: 5, product_name: 'Speaker', price: '5200.45' }

];


Products.forEach(function(product_item) {
    const {product_name,id,price}=product_item;
    const divElement = document.createElement("div");
    divElement.className = "product-items";
    divElement.innerHTML=`
    <p>${product_name} -Rs ${price}</p>
     <button class="button" onclick = "addtocart(${id})">Add to cart</button>

    `;
    productsContainer.appendChild(divElement);    
});

function addtocart(id){
  console.log("add to cart ",id)
  const product_to_add=Products.find(function(product_item){
    return product_item.id===id;
  });
  console.log(product_to_add);
  
}




