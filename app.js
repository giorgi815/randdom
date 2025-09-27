fetch(`https://restaurant.stepprojects.ge/api/Products/GetAll`).then(resp => resp.json()).then(resp => console.log(resp))


console.log(fetch)