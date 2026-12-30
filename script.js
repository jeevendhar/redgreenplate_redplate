function displayFavouriteRecipes() {
  let favRecipeSection = document.querySelector(".fav-item-section")
  if (favouriteRecipes.length === 0) {
    favRecipeSection.innerHTML = `
      <p id="empty-icon">♥</p>
      <p id="empty-fav-caption">No favorites yet. Tap the heart on any recipe to save it.</p>
    `
  } else {
    favRecipeSection.innerHTML = favouriteRecipes.map((item) => createCard(item)).join(" ")
  }
}
displayFavouriteRecipes()


function dropdownOptions() {
  let cuisineList = [...new Set(allRecipes.map((item) => item.cuisine))]
  cuisineList.map((cuisine) => {
    cuisineDropdown.innerHTML += `
    <option value=${cuisine}>${cuisine}</option>
    `
  })
  let mealsList = [...new Set(allRecipes.map((item) => item.mealType[0]))]
  mealsList.map((meals) => {
    mealsDropdown.innerHTML += `
    <option value=${meals}>${meals}</option>
    `
  })
  let levelsList = [...new Set(allRecipes.map(item => item.difficulty))]
  levelsList.map((levels) => {
    levelsDropdown.innerHTML += `
    <option value=${levels}>${levels}</option>
    `
  })
  ratingsDropdown.innerHTML += `
  <option value="5">5⭐</option>
  <option value="4.5">4.5+⭐</option>
  <option value="4">4+⭐</option>
  `
}

function filterRecipes() {
  let searchValue = searchField.value.toLowerCase()
  let cuisineValue = cuisineDropdown.value
  let mealValue = mealsDropdown.value
  let levelValue = levelsDropdown.value
  let ratingsValue = ratingsDropdown.value
  let matchingRecipes = allRecipes.filter((item) => {
    let searchMatch = item.name.toLowerCase().includes(searchValue)
    let cuisineMatch = cuisineValue === "NA" || item.cuisine === cuisineValue
    let mealMatch = mealValue === "NA" || item.mealType[0] === mealValue
    let levelMatch = levelValue === "NA" || item.difficulty === levelValue
    let ratingsMatch = ratingsValue === "NA" || item.rating >= Number(ratingsValue)
    return searchMatch && cuisineMatch && mealMatch && levelMatch && ratingsMatch
  })
  if (matchingRecipes.length === 0) {
    recipeSection.innerHTML = "<h2>NO RECIPES FOUND</h2>"
  } else {
    recipeSection.innerHTML = ""
    matchingRecipes.forEach((item) => {
      recipeSection.innerHTML += createCard(item)
    })
  }
}

searchField.addEventListener("input", filterRecipes)
cuisineDropdown.addEventListener("change", filterRecipes)
mealsDropdown.addEventListener("change", filterRecipes)
levelsDropdown.addEventListener("change", filterRecipes)
ratingsDropdown.addEventListener("change", filterRecipes)

extractingRecipeData()