
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "admin@example.com" && password === "123456") {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("role", "admin");
      window.location.href = "admin.html";
    } else if (email === "user@example.com" && password === "123456") {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("role", "user");
      window.location.href = "home.html";
    } else {
      document.getElementById("error").textContent = "Email hoặc mật khẩu không đúng!";
    }
  });
}


function logout() {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("role");
  window.location.href = "login.html";
}


if (window.location.pathname.includes("admin.html")) {
  if (localStorage.getItem("loggedIn") !== "true" || localStorage.getItem("role") !== "admin") {
    window.location.href = "login.html";
  }

  
  const getUsers = () => JSON.parse(localStorage.getItem("users") || "[]");
  const setUsers = (users) => localStorage.setItem("users", JSON.stringify(users));

  function renderUsers() {
    const users = getUsers();
    const tbody = document.querySelector("#userTable tbody");
    tbody.innerHTML = "";

    users.forEach((user, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td><input type="text" value="${user.name}" onchange="updateUser(${index}, 'name', this.value)"></td>
        <td><input type="email" value="${user.email}" onchange="updateUser(${index}, 'email', this.value)"></td>
        <td><input type="text" value="${user.role}" onchange="updateUser(${index}, 'role', this.value)"></td>
        <td><button onclick="deleteUser(${index})">Xóa</button></td>
      `;
      tbody.appendChild(row);
    });
  }

  document.getElementById("addUserForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("newEmail").value.trim();
    const role = document.getElementById("role").value.trim();
    const users = getUsers();
    users.push({ name, email, role });
    setUsers(users);
    this.reset();
    renderUsers();
  });

  window.deleteUser = function (index) {
    const users = getUsers();
    users.splice(index, 1);
    setUsers(users);
    renderUsers();
  };

  window.updateUser = function (index, field, value) {
    const users = getUsers();
    users[index][field] = value;
    setUsers(users);
  };

  
  const getProducts = () => JSON.parse(localStorage.getItem("products") || "[]");
  const setProducts = (products) => localStorage.setItem("products", JSON.stringify(products));

  function renderProducts() {
    const products = getProducts();
    const tbody = document.querySelector("#productTable tbody");
    tbody.innerHTML = "";

    products.forEach((p, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td><input type="text" value="${p.name}" onchange="updateProduct(${index}, 'name', this.value)"></td>
        <td><input type="number" value="${p.price}" onchange="updateProduct(${index}, 'price', this.value)"></td>
        <td><input type="text" value="${p.desc}" onchange="updateProduct(${index}, 'desc', this.value)"></td>
        <td><input type="text" value="${p.img}" onchange="updateProduct(${index}, 'img', this.value)"></td>
        <td><button onclick="deleteProduct(${index})">Xóa</button></td>
      `;
      tbody.appendChild(row);
    });
  }

  document.getElementById("addProductForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("productName").value.trim();
    const price = document.getElementById("productPrice").value.trim();
    const desc = document.getElementById("productDesc").value.trim();
    const img = document.getElementById("productImg").value.trim();

    const products = getProducts();
    products.push({ name, price, desc, img });
    setProducts(products);
    this.reset();
    renderProducts();
  });

  window.deleteProduct = function (index) {
    const products = getProducts();
    products.splice(index, 1);
    setProducts(products);
    renderProducts();
  };

  window.updateProduct = function (index, field, value) {
    const products = getProducts();
    products[index][field] = value;
    setProducts(products);
  };

  renderUsers();
  renderProducts();
}


if (window.location.pathname.includes("home.html")) {
  if (localStorage.getItem("loggedIn") !== "true" || localStorage.getItem("role") !== "user") {
    window.location.href = "login.html";
  }

  const products = JSON.parse(localStorage.getItem("products") || "[]");
  const container = document.getElementById("productList");
  if (products.length === 0) {
    container.innerHTML = "<p>Chưa có sản phẩm nào.</p>";
  } else {
    container.innerHTML = products
      .map(
        (p) => `
        <div class="card">
          <img src="${p.img}" alt="${p.name}">
          <h4>${p.name}</h4>
          <p>Giá: ${p.price} VND</p>
          <p>${p.desc}</p>
        </div>
      `
      )
      .join("");
  }
}
