const customersList = document.querySelector(".customers-list"),
  foodsSelect = document.querySelector("#foodsSelect"),
  ordersList = document.querySelector(".orders-list"),
  clientId = document.querySelector(".clientId"),
  usernameInput = document.querySelector("#usernameInput"),
  telephoneInput = document.querySelector("#telephoneInput"),
  foodsForm = document.querySelector("#foodsForm"),
  foodsCount = document.querySelector("#foodsCount");


const renderUsers = () => {
  customersList.innerHTML = "";

  for (const element of users) {
    customersList.innerHTML += `
      <li>
        <span>${element.userId}</span>
        <span>${element.name}</span>
        <span>${element.cotact}</span>
      </li>
    `;
  }
};



const renderFoods = () => {
  foodsSelect.innerHTML = "";

  for (const element of foods) {
    foodsSelect.innerHTML += `
      <option value="${element.foodId}">
        ${element.foodName}
      </option>
    `;
  }
};




const renderUser = () => {
  customersList.innerHTML = "";

  for (const user of users) {
    const [li, span, a] = createElement("li", "span", "a");
    li.classList.add("customer-item")
    span.classList.add("customer-name")
    a.classList.add("customer-phone")
    a.setAttribute("href", `tel:${user.contact}`)
    span.textContent = user.userName
    a.textContent = user.contact
  }
}


const renderFoodc = () => {
  for (const food of foods) {
    const [option] = createElement("option")
    option.value = food.foodId
    option.textContent = food.foodName
    foodsSelect.append(option)
  }
}

const renderOrders = (userId) => {
  for (const order of orders) {
    if (!(order.userId == userId)) continue
    const food = foods.find(el => el.foodId == order.foodId)
    const [li, img, div, span1, span2] = createElement("li", "img", "div", "span", "span")
    li.classList.add("order-item")
    span1.classList.add("order-name")
    span2.classList.add("order-count")

    span1.textContent = food.foodName
    span2.textContent = order.count
    img.setAttribute("src", `./img/${food.foodImg}`)

    div.append(span1, span2)
    li.append(img, div)
    ordersList.append(li)
  }
}



renderUsers();
renderFoodc();
renderOrders();
