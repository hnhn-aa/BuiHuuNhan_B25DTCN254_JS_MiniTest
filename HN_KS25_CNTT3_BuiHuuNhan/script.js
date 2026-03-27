let products = [
    {id: 1, name: "LapTop Dell XPS 13", price: 28500000, quality: 12},
    {id: 2, name: "Chuột Logitech MX Master", price: 1850000, quality: 34},
    {id: 3, name: "Bàn phím Keychron K2", price: 2200000, quality: 7},
    {id: 4, name: "Áo thun Basic Uniqlo", price: 390000, quality: 0},
    {id: 5, name: "Cà phê rang xay 500g", price: 185000, quality: 58},
];

let saveData = () =>{
    localStorage.setItem("listProduct", JSON.stringify(products));
}

let getData = () => {
    products =  JSON.parse(localStorage.getItem("listProduct")) || products;
}

let tbodyElement = document.getElementById("tbody");
let nameElement = document.getElementById("iName");
let priceElement = document.getElementById("iPrice");
let stockElement = document.getElementById("iStock");
let buttonSubmitElement = document.getElementById("btnSubmit");
let buttonResetElement = document.getElementById("btnReset");
let buttonUpdateElement = document.getElementById("btnUpdate");
let confirmDeleteElement = document.getElementById("overlay");
let searchProductElement = document.getElementById("searchInput");
let totalProductElement = document.getElementById("footer");
let totalBadgeElement = document.getElementById("totalBadge");

let editId = null;

getData();
saveData();

let checkName = (newName) => {
    return products.some(product => 
        product.name.toLowerCase().trim() === newName.toLowerCase().trim()
    );
}

let renderData = () => {
    tbodyElement.innerHTML = "";
    products.forEach((product,index) => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${index+1}</td>
            <td class="td-name">${product.name}</td>
            <td class="td-price">${product.price}</td>
            <td class="center" style="font-weight: 700">${product.quality}</td>
            <td>
                <div class="td-actions">
                <button class="btn btn-sm btn-edit" onclick = updateProduct(${product.id})>✏ Sửa</button>
                <button class="btn btn-sm btn-del" onclick = deleteProduct(${product.id})>✕ Xóa</button>
                </div>
            </td>
        `;
        tbodyElement.appendChild(tr);
    });

    totalProductElement.innerHTML = "";
    let div = document.createElement("div");
    div.innerHTML = `
         Hiển thị <strong>${products.length}</strong> trong <strong>${products.length}</strong> sản phẩm
    `;
    totalProductElement.appendChild(div);

    totalBadgeElement.innerHTML = `${products.length} sản phẩm`;

}

renderData();

let addNewProduct = () => {
    buttonSubmitElement.addEventListener("click",() => {
        let newName = nameElement.value;
        let newPrice = priceElement.value;
        let newStock = stockElement.value;
        if(newName == ""){
            alert("Vui lòng nhập tên sản phẩm.");
            return;
        }else if(checkName(newName)){
            alert("Tên sản phẩm đã tồn tại.");
            return;
        }else if(newPrice == ""){
            alert("Giá không được để trống.");
            return;
        }else if(newPrice <= 0 ){
            alert("Giá phải là số dương lớn hơn 0.");
            return;
        }else if(newStock == ""){
            alert("Vui lòng chọn số lượng tồn kho.");
            return;
        }else if(newStock < 0 ){
            alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
            return;
        }else{
            let newProduct = {
                id: Date.now(),
                name: newName,
                price: newPrice,
                quality: newStock,
            }
            products.push(newProduct);
            saveData();
            renderData();
            nameElement.value = "";
            priceElement.value = "";
            stockElement.value = "";
        }
    });
}
addNewProduct();

let updateProduct = (id) => {
    let listProduct = products.find((product) => {
        return product.id === id;
    });
    editId = listProduct.id;  

    if(editId){
        nameElement.value = listProduct.name;
        priceElement.value = listProduct.price;
        stockElement.value = listProduct.quality;

        buttonSubmitElement.style.display = "none";
        buttonUpdateElement.style.display = "inline-block";
        buttonResetElement.textContent = "Hủy";
    }

    buttonUpdateElement.onclick = () => {
        let product = products.find(pro => pro.id == editId);
        let newName = nameElement.value;
        let newPrice = priceElement.value;
        let newStock = stockElement.value;
        if(newName == ""){
            alert("Vui lòng nhập tên sản phẩm.");
            return;
        }else if(checkName(newName)){
            alert("Tên sản phẩm đã tồn tại.");
            return;
        }else if(newPrice == ""){
            alert("Giá không được để trống.");
            return;
        }else if(newPrice <= 0 ){
            alert("Giá phải là số dương lớn hơn 0.");
            return;
        }else if(newStock == ""){
            alert("Vui lòng chọn số lượng tồn kho.");
            return;
        }else if(newStock < 0 ){
            alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
            return;
        }else{
            product.name = nameElement.value;
            product.price = priceElement.value;
            product.quality = stockElement.value;
            
            saveData();
            renderData();
            
            nameElement.value = "";
            priceElement.value = "";
            stockElement.value = "";
            
            buttonSubmitElement.style.display = "inline-block";
            buttonUpdateElement.style.display = "none";
        }
    };

    buttonResetElement.onclick = () => {
        nameElement.value = "";
        priceElement.value = "";
        stockElement.value = "";

        editId = null;

        buttonSubmitElement.style.display = "inline-block";
        buttonUpdateElement.style.display = "none";
        buttonResetElement.textContent = "Làm mới";
    };
}

// let deleteProduct = (id) => {
//     confirmDeleteElement.innerHTML = "";
//     let div = document.createElement("div");
//     div.innerHTML = `
//         <div class="modal-ico">🗑️</div>
//         <h3>Xác nhận xóa</h3>
//         <p id="modalMsg">Bạn có chắc muốn xóa sản phẩm này?</p>
//         <div class="modal-btns">
//           <button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
//           <button class="btn btn-del" id="btnConfirm">Xóa</button>
//         </div>
//     `;
//     products = products.filter((product) => {
//         return product.id !== id;
//     });
// }

let deleteProduct = (id) => {
    if(confirm("Bạn có chắc chắn muốn xóa không?")){
        products = products.filter((product) => {
            return product.id !== id;
        });
        saveData();
        renderData();
    }
}

let searchProduct = () => {
    let searchName = searchProductElement.value.toLowerCase().trim();

    let data = JSON.parse(localStorage.getItem("listProduct")) || products;

    if(searchName.length == 0){
        products = data;
    }else{
        products = data.filter(product =>
            product.name.toLowerCase().includes(searchName));
    }
    renderData();
}
searchProductElement.addEventListener("input",searchProduct);

let sortSelectElement = document.getElementById("sortSelect");

sortSelectElement.addEventListener("change", () => {

    let value = sortSelectElement.value;

    let data = JSON.parse(localStorage.getItem("listProduct")) || [];

    if (value === "price_asc") {

        products = data.sort((a, b) => a.price - b.price);

    } else if (value === "price_desc") {

        products = data.sort((a, b) => b.price - a.price);

    } else if (value === "name_asc") {

        products = data.sort((a, b) => a.name - b.name);

    } else if (value === "name_desc") {

        products = data.sort((a, b) => b - a);

    } else {

        products = data;

    }

    renderData();

});