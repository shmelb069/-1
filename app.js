// app.js

document.addEventListener("DOMContentLoaded", () => {
  const authForm = document.querySelector("#auth-form");
  const registerForm = document.querySelector("#register-form");
  const catalogContainer = document.querySelector("#catalog");
  const productContainer = document.querySelector("#product-detail");
  const headerNav = document.querySelector("header nav");

  // === Обновляем хедер в зависимости от статуса пользователя ===
  updateHeader();

  // === Авторизация ===
  if (authForm) {
    authForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = authForm.querySelector("#email").value.trim();
      const password = authForm.querySelector("#password").value.trim();

      if (!validateEmail(email) || password.length < 4) {
        alert("Введите корректный email и пароль (мин. 4 символа)");
        return;
      }

      try {
        UserService.login(email, password);
        alert("Добро пожаловать!");
        window.location.href = "index.html";
      } catch (err) {
        alert(err.message);
      }
    });
  }

  // === Регистрация ===
  if (registerForm) {
    registerForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = registerForm.querySelector("#reg-name").value.trim();
      const email = registerForm.querySelector("#reg-email").value.trim();
      const password = registerForm.querySelector("#reg-password").value.trim();

      if (name.length < 2 || !validateEmail(email) || password.length < 4) {
        alert("Проверьте правильность введённых данных!");
        return;
      }

      try {
        UserService.register(name, email, password);
        alert("Регистрация успешна!");
        window.location.href = "index.html";
      } catch (err) {
        alert(err.message);
      }
    });
  }

  // === Главная страница (каталог) ===
  if (catalogContainer) {
    const products = ProductService.getAll();
    catalogContainer.innerHTML = products.map(p => `
      <div class="product" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price.toLocaleString()} ₽</p>
        <a class="btn" href="product.html?id=${p.id}">Подробнее</a>
      </div>
    `).join("");
  }

  // === Страница товара ===
  if (productContainer) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const product = ProductService.getById(id);

    if (product) {
      productContainer.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <h2>${product.name}</h2>
          <p>${product.desc}</p>
          <div class="price">${product.price.toLocaleString()} ₽</div>
          <button class="btn">Добавить в корзину</button>
        </div>
      `;
    } else {
      productContainer.innerHTML = `<p>Товар не найден</p>`;
    }
  }

  // === Обработчик выхода ===
  document.addEventListener("click", e => {
    if (e.target.id === "logout-btn") {
      UserService.logout();
      alert("Вы вышли из аккаунта");
      window.location.href = "index.html";
    }
  });
});

// --- Проверка email ---
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// --- Обновление хедера ---
function updateHeader() {
  const headerNav = document.querySelector("header nav");
  const user = UserService.getCurrentUser();

  if (!headerNav) return;

  if (user) {
    headerNav.innerHTML = `
      <span class="welcome">Привет, ${user.name}!</span>
      <button id="logout-btn" class="logout-btn">Выйти</button>
    `;
  } else {
    headerNav.innerHTML = `
      <a href="index.html">Каталог</a>
      <a href="auth.html">Войти</a>
    `;
  }
}
