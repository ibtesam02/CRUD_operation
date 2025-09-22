
var productNameInp = document.getElementById('productNameInp');
var productPriceInp = document.getElementById('productPriceInp');
var productCategoryInp = document.getElementById('productCategoryInp');
var productDescInp = document.getElementById('productDescInp');
   
var productList;

if(localStorage.getItem('products17-9')!=null){
    productList=JSON.parse(localStorage.getItem('products17-9'));
    displayData(productList);
}else{
    productList=[];
}

function Addproduct(){
    var product={
        productName: productNameInp.value,
        productPrice: productPriceInp.value,
        productCategory: productCategoryInp.value,
        productDesc: productDescInp.value
    }
    console.log(product);
    productList.push(product);
    localStorage.setItem('products17-9',JSON.stringify(productList))

    claerForm();
    console.log(productList)
    displayData(productList)
}
function claerForm(){
     productNameInp.value="";
    productPriceInp.value="";
    productCategoryInp.value="";
   productDescInp.value="";
}
 function displayData(list){
     var catrona=``;
     for (let i = 0; i < list.length; i++) {
         
        catrona+=`<tr>
                <td>${i}</td>
                <td>${list[i]. productName}</td>
                <td>${list[i]. productPrice}</td>
                <td>${list[i]. productCategory}</td>
                <td>${list[i]. productDesc}</td>
                <td><button class="btn btn-outline-warning btn-sm" onclick="updateProduct(${i})">Update</button></td>
                <td><button class="btn btn-outline-danger btn-sm" onclick="deleteProduct(${i})">Delete</button></td>
            </tr>`
     }
     document.getElementById('myTable').innerHTML=catrona;
 }

 function deleteProduct(index){
    productList.splice(index,1);
    localStorage.setItem('products17-9',JSON.stringify(productList))
    displayData(productList);


 }
 function updateProduct(index){
    productNameInp.value=productList[index].productName;
    productPriceInp.value=productList[index].productPrice;
    productCategoryInp.value=productList[index].productCategory;
   productDescInp.value=productList[index].productDesc;
    document.getElementById('update').classList.replace('d-none','d-inline-block');
    document.getElementById('add').classList.add('d-none');

 }
 function search(shearchString) {
    var shearcContainer=[];

    for (var i = 0; i < productList.length; i++) {


        if(productList[i].productName.toLowerCase().includes(shearchString.toLowerCase())){


            console.log(productList[i]);

            shearcContainer.push(productList[i]);

            displayData(shearcContainer);
        }

        displayData(shearcContainer);
    }
    
    
 }
    




