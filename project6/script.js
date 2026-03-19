let productsList = [];
let checkVarStatus = null;

//truy xuất phần tử
let productForm = document.getElementById("productForm");
let productName = document.getElementById("productName");
let productCategory = document.getElementById("productCategory");
let productPrice = document.getElementById("productPrice");
let productQuantity = document.getElementById("productQuantity");
let productDescription = document.getElementById("productDescription");

let tbody = document.getElementById("productTableBody");

let totalProductEl = document.getElementById("totalProducts");
let totalValueEl = document.getElementById("totalValue");
let totalQuantityEl = document.getElementById("totalQuantity");

let submitBtn = document.getElementById("submitBtn");
let formTitle = document.getElementById("formTitle");

let searchInput = document.getElementById("searchInput");
let filterCategory = document.getElementById("filterCategory");
let clearAllBtn = document.getElementById("clearAllBtn");


// gán sự kiện
productForm.addEventListener("submit",createProduct)
searchInput.addEventListener("input", renderData);
filterCategory.addEventListener("change", renderData);
clearAllBtn.addEventListener("click", clearAllProducts);

//lấy dữ liệu từ localstorage
function getData(){
    let getProduct = localStorage.getItem("productsList");
    if(getProduct){
        productsList = JSON.parse(getProduct);
        renderData();
    }else{
        productsList = [];
    }
}

//gọi hàm
getData();

// tạo sản phẩm
function createProduct(event){
    event.preventDefault();

    if(checkVarStatus !== null){
        let findObject = productsList.find((item) => item.id === checkVarStatus);
        findObject.productName = productName.value.trim();
        findObject.productCategory = productCategory.value;
        findObject.productPrice = Number(productPrice.value);
        findObject.productQuantity = Number(productQuantity.value);
        findObject.productDescription = productDescription.value;
        checkVarStatus = null;
        submitBtn.textContent = "➕ Thêm Sản Phẩm";
        formTitle.textContent = "Thêm Sản Phẩm";

        localStorage.setItem("productsList",JSON.stringify(productsList));
        productForm.reset();
        renderData();
        return;
    }

    let newProduct = {
        id: Date.now(),
        productName: productName.value.trim(),
        productCategory: productCategory.value,
        productPrice: Number(productPrice.value),
        productQuantity: Number(productQuantity.value),
        productDescription: productDescription.value
    }
    productsList.push(newProduct);
    localStorage.setItem("productsList",JSON.stringify(productsList));
    productForm.reset();
    renderData();
}

//hiển thị sản phẩm kèm tìm kiếm , lọc
     
    function renderData() {
        tbody.innerHTML = "";

        let keyword = searchInput.value.toLowerCase();
        let categoryFilter = filterCategory.value;

        let filteredList = productsList.filter((product) => {
            let matchKeyword =
                product.productName.toLowerCase().includes(keyword) ||
                product.productDescription.toLowerCase().includes(keyword);

            let matchCategory =
                categoryFilter === "" || product.productCategory === categoryFilter;

            return matchKeyword && matchCategory;
        });

        if (filteredList.length === 0) {
            document.getElementById("emptyState").classList.add("show");
        } else {
            document.getElementById("emptyState").classList.remove("show");
        }

        filteredList.forEach((product, index) => {
            let createTr = document.createElement("tr");

            createTr.innerHTML = `
            <td>${product.id}</td>
            <td>${product.productName}</td>
            <td>${product.productCategory}</td>
            <td>${product.productPrice.toLocaleString("vi-VN")}đ</td>
            <td>${product.productQuantity}</td>
            <td>${product.productDescription}</td>
            <td>
                <div class="action-buttons">
                    <button onclick="updateProduct(${product.id})">✏️ Sửa</button>
                    <button onclick="deleteProduct(${productsList.indexOf(product)})">🗑️ Xóa</button>
                </div>
            </td>
            `;

            tbody.appendChild(createTr);
        });

        stats();
    }

    //xóa
    function deleteProduct(index){
        let confirmDelete = confirm("bạn có chắc muốn xóa sản phẩm này không?");
        if(confirmDelete){
            productsList.splice(index,1);
            localStorage.setItem("productsList",JSON.stringify(productsList));
            renderData();
        }
    }

    //xóa tất cả
    function clearAllProducts() {
        let confirmDelete = confirm("Bạn có chắc muốn xóa TẤT CẢ sản phẩm không?");

        if (confirmDelete) {
            productsList = [];
            localStorage.removeItem("productsList");
            checkVarStatus = null;
            productForm.reset();
            renderData();
        }
    }

    //update
    function updateProduct(id){
        let findObject = productsList.find((item) => item.id === id);

        if(findObject){
            checkVarStatus = id;

            productName.value = findObject.productName;
            productCategory.value = findObject.productCategory;
            productPrice.value = findObject.productPrice;
            productQuantity.value = findObject.productQuantity;
            productDescription.value = findObject.productDescription;

            submitBtn.textContent = "💾 Cập Nhật";
            formTitle.textContent = "Cập Nhật Sản Phẩm";
        }

        productName.focus();
    }

    //lưu trữ với localstorage
    function getData() {
        try {
            let getProduct = localStorage.getItem("productsList");

            if (getProduct) {
                productsList = JSON.parse(getProduct);

                if (!Array.isArray(productsList)) {
                    productsList = [];
                }
            } else {
                productsList = [];
            }
        } catch (error) {
            console.error("Lỗi đọc localStorage:", error);
            productsList = [];
        }

        renderData();
    }

    //thống kê số liệu
    function stats(){
        totalProductEl.textContent = productsList.length;
        
        totalValueEl.textContent = productsList.reduce((total,item) => total + Number(item.productPrice) * Number(item.productQuantity),0).toLocaleString("vi-VN") + "đ";

        totalQuantityEl.textContent = productsList.reduce((total,item) => total + item.productQuantity,0);
    }
