
var productNameInput = document.getElementById("productName")
var productPriceInput = document.getElementById("productPrice")
var productImageInput = document.getElementById("productImage")
var productCategoryInput = document.getElementById("productCategory")
var productDescInput = document.getElementById("productDesc")
var addBtn = document.getElementById('addBtn')
var updateBtn = document.getElementById('updateBtn')
var productContainer = []
if (localStorage.getItem('products') !== null) {
  productContainer = JSON.parse(localStorage.getItem('products'))
}
display()
//////////////////////////////addProduct///////////////////////////////////////////////////
function addProduct() {
  console.log(productImageInput.files[0].name);

  var product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    desc: productDescInput.value,
    category: productCategoryInput.value,
    image: productImageInput.files[0].name
  }
  productContainer.push(product)
  localStorage.setItem('products', JSON.stringify(productContainer))
  display()
  clear()
}
/////////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////clearProduct//////////////////////////////////////////////////

function clear() {
  productNameInput.value = null
  productPriceInput.value = null
  productCategoryInput.value = null
  productDescInput.value = null
   productImageInput.files[0].name= null
}
/////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////deleteProduct//////////////////////////////////////////////////

function deleteProduct(indexDelete) {
  productContainer.splice(indexDelete, 1)
  localStorage.setItem('products', JSON.stringify(productContainer))
  display()
}
/////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////displayProduct//////////////////////////////////////////////////
function display() {
  var cartona = "";
  for (let i = 0; i < productContainer.length; i++) {
    cartona += `<div class="col-lg-3">
          <div class="card p-4 rounded-2 border border-3 border-secondary h-100">
           <div class="product-img  h-100 pb-3">
                  <img src="./images/${productContainer[i].image}" alt=""> 
                    </div>
                      <div class="product-text  h-100 ">
               <h2 class="fs-4">${productContainer[i].name}</h2>

                  <p>${productContainer[i].desc}</p>
                  <h3 class="h5">Price:${productContainer[i].price}</h3>
                  <h3 class="h5">Category:${productContainer[i].category}</h3>
                  <button onclick="deleteProduct(${i})"  class="btn btn-outline-danger w-100 btn-sm my-2"> Delete <i class="fas fa-trash-alt"></i> </button>
                  <button onclick="setUpdateValues(${i})" class="btn btn-outline-warning w-100 btn-sm"> Update <i class="fas fa-pen-alt"></i> </button> 
                  
                        </div>

          </div>

               
              </div>`}
  document.getElementById('rowData').innerHTML = cartona
}
/////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////updateProduct/////////////////////////////////////////////////////////

var update
function setUpdateValues(indexUpdate) {
  update = indexUpdate
  productNameInput.value = productContainer[indexUpdate].name
  productPriceInput.value = productContainer[indexUpdate].price
  productDescInput.value = productContainer[indexUpdate].desc
  productCategoryInput.value = productContainer[indexUpdate].category
  addBtn.classList.add("d-none")
  updateBtn.classList.remove("d-none")
}
function updateProduct() {
  productContainer[update].name = productNameInput.value
  productContainer[update].price = productPriceInput.value
  productContainer[update].desc = productDescInput.value
  productContainer[update].category = productCategoryInput.value

  display()

  addBtn.classList.remove("d-none")
  updateBtn.classList.add("d-none")
  clear()
  localStorage.setItem("products", JSON.stringify(productContainer))
}
/////////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////searchProduct/////////////////////////////////////////////////////////

function searchInput() {
  var searchs=document.getElementById("searchs")
var term=searchs.value
  var cartona='';
  for (let i = 0; i <productContainer.length; i++) {

    if (productContainer[i].name.toLowerCase().includes(term.toLowerCase())){
        cartona += `<div class="col-lg-3">
          <div class="card p-4 rounded-2 border border-3 border-secondary h-100">
           <div class="product-img  h-100 pb-3">
                  <img src="./images/${productContainer[i].image}" alt=""> 
                    </div>
                      <div class="product-text  h-100 ">
               <h2 class="fs-4">${productContainer[i].name}</h2>

                  <p>${productContainer[i].desc}</p>
                  <h3 class="h5">Price:${productContainer[i].price}</h3>
                  <h3 class="h5">Category:${productContainer[i].category}</h3>
                  <button onclick="deleteProduct(${i})"  class="btn btn-outline-danger w-100 btn-sm my-2"> Delete <i class="fas fa-trash-alt"></i> </button>
                  <button onclick="setUpdateValues(${i})" class="btn btn-outline-warning w-100 btn-sm"> Update <i class="fas fa-pen-alt"></i> </button> 
                  
                        </div>

          </div>

               
              </div>`
    }
   

  }
 document.getElementById('rowData').innerHTML=cartona
}
/////////////////////////////////////////////////////////////////////////////////////////////////
