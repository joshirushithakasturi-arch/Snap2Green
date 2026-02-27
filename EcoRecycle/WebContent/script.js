/* ================= LOGIN SYSTEM ================= */

let currentUser = localStorage.getItem("currentUser");

function signup(){
    let username = document.getElementById("signupUser").value;
    let password = document.getElementById("signupPass").value;

    if(!username || !password){
        alert("Fill all fields!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if(users[username]){
        alert("User already exists!");
        return;
    }

    users[username] = {
        password: password,
        wallet: 0,
        products: [],
        orders: []
    };

    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup Successful! Please login.");
}

function login(){
    let username = document.getElementById("loginUser").value;
    let password = document.getElementById("loginPass").value;

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if(users[username] && users[username].password === password){
        localStorage.setItem("currentUser", username);
        alert("Login Successful!");
        window.location.href="index.html";
    }else{
        alert("Invalid Credentials!");
    }
}

function logout(){
    localStorage.removeItem("currentUser");
    window.location.href="login.html";
}

function checkLogin(){
    if(!localStorage.getItem("currentUser")){
        window.location.href="login.html";
    }
}

/* ================= USER DATA ================= */

function getUserData(){
    let users = JSON.parse(localStorage.getItem("users")) || {};
    return users[currentUser];
}

function saveUserData(data){
    let users = JSON.parse(localStorage.getItem("users")) || {};
    users[currentUser] = data;
    localStorage.setItem("users", JSON.stringify(users));
}

/* ================= WALLET ================= */

function updateWalletDisplay(){
    let user = getUserData();
    let walletBox = document.getElementById("walletAmount");
    if(walletBox) walletBox.innerText = user.wallet;
}

/* ================= SCAN ================= */

function scanWaste() {

    let fileInput = document.getElementById("wasteImage");
    let result = document.getElementById("result");

    if (fileInput.files.length === 0) {
        result.innerHTML = "⚠ Please upload an image first.";
        return;
    }

    let fileName = fileInput.files[0].name.toLowerCase();

    // Plastic Detection
    if (fileName.includes("plastic")) {

        result.innerHTML = `
        ♻ <b>Plastic Detected!</b><br><br>
        <b>Recycling Process:</b><br>
        1️⃣ Collect and clean the plastic material.<br>
        2️⃣ Separate by plastic type (PET, HDPE, etc.).<br>
        3️⃣ Shred into small pieces.<br>
        4️⃣ Melt and reshape into new products.<br>
        5️⃣ Manufacture recycled plastic items.<br><br>
        🌍 Plastic can be reused to make bottles, containers, bags and furniture.
        `;

    }
    else {

        result.innerHTML = `
        🌱 <b>Not recyclable.</b><br>
        Use composting or safe disposal method.
        `;
    }
}

/* ================= UPLOAD ================= */

function uploadRecycled(){

    let name = document.getElementById("itemName").value.toLowerCase();
    let image = document.getElementById("itemImage").files[0];

    if(!name || !image){
        alert("Fill all details!");
        return;
    }

    let points=0;

    if(name.includes("plastic")) points=50;
    else if(name.includes("metal")) points=80;
    else if(name.includes("paper")) points=30;
    else if(name.includes("glass")) points=60;
    else points=20;

    let user = getUserData();
    user.wallet += points;

    let reader = new FileReader();
    reader.onload=function(e){
        user.products.push({
            name:name,
            price:points,
            image:e.target.result
        });
        saveUserData(user);
    }
    reader.readAsDataURL(image);

    saveUserData(user);

    alert("Uploaded! You earned "+points+" points.");
    updateWalletDisplay();
}

/* ================= SHOP ================= */

function loadShop(){
    let container=document.getElementById("shopContainer");
    if(!container) return;

    container.innerHTML="";
    let user=getUserData();

    user.products.forEach((item,index)=>{
        container.innerHTML+=`
        <div class="shop-item">
            <img src="${item.image}" width="150"><br><br>
            <h3>${item.name}</h3>
            <p>${item.price} Points</p>
            <button onclick="buyItem(${index})">Buy</button>
        </div>
        `;
    });
}

function buyItem(index){
    let user=getUserData();

    if(user.wallet >= user.products[index].price){
        user.wallet -= user.products[index].price;
        user.orders.push(user.products[index]);
        saveUserData(user);
        alert("Purchase Successful!");
        loadShop();
        updateWalletDisplay();
    }else{
        alert("Not enough points!");
    }
}

/* ================= ORDERS ================= */

        let appData = {
            currentUser: '',
            points: 50,
            wasteScans: 0,
            recycleScans: 0,
            totalOrders: 0,
            allUsers: [
                {name: 'EcoMaster', points: 1250, wasteScans: 65, recycleScans: 22, orders: 8},
                {name: 'GreenGenius', points: 980, wasteScans: 52, recycleScans: 15, orders: 6},
                {name: 'TrashTitan', points: 850, wasteScans: 48, recycleScans: 18, orders: 5}
            ],
            shopItems: [
                {name: '✏️ Recycled Plastic Pen', price: 25, image: '✏️', owned: false},
                {name: '🪴 Glass Bottle Vase', price: 75, image: '🪴', owned: false},
                {name: '🔑 Metal Keychain', price: 40, image: '🔑', owned: false},
                {name: '📓 Paper Notebook', price: 60, image: '📓', owned: false},
                {name: '👜 Eco Tote Bag', price: 120, image: '👜', owned: false},
                {name: '💡 Upcycled Lamp', price: 200, image: '💡', owned: false}
            ],
            orders: [
                {id: 'ORD001', item: 'Plastic Pen', status: 'Delivered', date: 'Feb 25', tracking: 'DTDC-123456', courier: 'DTDC'},
                {id: 'ORD002', item: 'Glass Vase', status: 'Out for Delivery', date: 'Feb 27', tracking: 'INPOST-789', courier: 'India Post'}
            ]
        };

        const WASTE_REUSE = {
            plastic: {name: '🍼 Plastic Bottle', reusable: true, points: 15, reuseMethod: 'Refillable bottle, planters, crafts'},
            paper: {name: '📄 Paper/Cardboard', reusable: true, points: 12, reuseMethod: 'Notebooks, packaging, crafts'},
            metal: {name: '🥫 Metal Can', reusable: true, points: 18, reuseMethod: 'Planters, storage containers, art'},
            glass: {name: '🍾 Glass Bottle', reusable: true, points: 20, reuseMethod: 'Vases, candle holders, jars'},
            organic: {name: '🥬 Organic Waste', reusable: false, points: 8, reuseMethod: 'Compost only - not reusable'},
            'e-waste': {name: '🔋 Electronic Waste', reusable: false, points: 25, reuseMethod: 'Specialized e-waste recycling'}
        };

        // Login Functions
        function showLogin() { document.getElementById('loginModal').style.display = 'block'; }
        function hideLogin() { document.getElementById('loginModal').style.display = 'none'; }

        function startApp() {
            appData.currentUser = document.getElementById('usernameInput').value.trim() || 'EcoHero';
            appData.allUsers.push({name: appData.currentUser, points: appData.points, wasteScans: 0, recycleScans: 0, orders: 0});
            hideLogin();
            document.getElementById('loginPage').classList.add('hidden');
            document.getElementById('appPages').classList.remove('hidden');
            document.getElementById('nav').classList.remove('hidden');
            showPage('scan');
            updateAll();
        }

// SHOP SYSTEM

if (document.getElementById("walletDisplay")) {
    document.getElementById("walletDisplay").innerText =
        "Your Wallet Points: " + (localStorage.getItem("points") || 0);
}

function buyProduct(productName, price) {

    let wallet = parseInt(localStorage.getItem("points") || 0);

    if (wallet < price) {
        alert("Not enough points!");
        return;
    }

    let phone = prompt("Enter your Phone Number:");
    let address = prompt("Enter your Address:");

    if (!phone || !address) {
        alert("Details required!");
        return;
    }

    wallet -= price;
    localStorage.setItem("points", wallet);

    // Save order
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push({
        product: productName,
        price: price,
        phone: phone,
        address: address,
        status: "Order Sent to Recycle Owner"
    });

    localStorage.setItem("orders", JSON.stringify(orders));

    alert("Order placed successfully!");

    location.reload();
}