// For Local Storage
let recipes = JSON.parse(localStorage.getItem('recipes')) || [];

// DOM
function addRecipe() {
    const name = document.getElementById('recipeName').value;
    const cuisine = document.getElementById('cuisine').value;
    const ingredients = document.getElementById('ingredients').value;
    const instructions = document.getElementById('instructions').value;
    if (!name || !cuisine || !ingredients || !instructions) return alert('Please fill all fields!');
    const recipe = { id: Date.now(), name, cuisine, ingredients, instructions };
    recipes.push(recipe);
    localStorage.setItem('recipes', JSON.stringify(recipes));
    clearInputs();
    populateCuisineFilter();
    renderRecipes();
}

// Clear Inputs
function clearInputs() {
    document.getElementById('recipeName').value = '';
    document.getElementById('cuisine').value = '';
    document.getElementById('ingredients').value = '';
    document.getElementById('instructions').value = '';
}

// Delete Recipe
function deleteRecipe(id) {
    recipes = recipes.filter(r => r.id !== id);
    localStorage.setItem('recipes', JSON.stringify(recipes));
    renderRecipes();
}

// Edit Recipe
function editRecipe(id) {
    const r = recipes.find(rec => rec.id === id);
    document.getElementById('recipeName').value = r.name;
    document.getElementById('cuisine').value = r.cuisine;
    document.getElementById('ingredients').value = r.ingredients;
    document.getElementById('instructions').value = r.instructions;
    deleteRecipe(id);
}

// Cuisine Filter
function populateCuisineFilter() {
    const select = document.getElementById('filterCuisine');
    const cuisines = [...new Set(recipes.map(r => r.cuisine))];
    select.innerHTML = '<option value="">All Cuisines</option>';
    cuisines.forEach(c => select.innerHTML += `<option value='${c}'>${c}</option>`);
}

// Render Recipe
function renderRecipes() {
    const search = document.getElementById('search').value.toLowerCase();
    const filterCuisine = document.getElementById('filterCuisine').value;
    const container = document.getElementById('recipesContainer');
    container.innerHTML = '';
    recipes
        .filter(r => (r.name.toLowerCase().includes(search) || r.cuisine.toLowerCase().includes(search)) && (filterCuisine ? r.cuisine === filterCuisine : true))
        .forEach(r => {
            container.innerHTML += `
        <div class='bg-white p-4 rounded shadow'>
          <h2 class='font-bold text-xl'>${r.name}</h2>
          <p class='text-sm text-gray-500'>Cuisine: ${r.cuisine}</p>
          <p class='mt-2'><strong>Ingredients:</strong> ${r.ingredients}</p>
          <p><strong>Instructions:</strong> ${r.instructions}</p>
          <div class='mt-2'>
            <button onclick='editRecipe(${r.id})' class='text-blue-500 mr-2'>Edit</button>
            <button onclick='deleteRecipe(${r.id})' class='text-red-500'>Delete</button>
          </div>
        </div>`;
        });
}
populateCuisineFilter();
renderRecipes();