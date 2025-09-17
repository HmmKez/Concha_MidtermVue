<template>
    <div class="d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow-lg p-4" style="width: 28rem;">
        <h1 class="text text-black text-center">Pokemon Training</h1>
        <form @submit.prevent="startTraining">
            <div>
                <label for="trainerName">Trainer Name:</label>
                <input 
                v-model="trainerName" 
                id="trainerName" 
                type="text" 
                required />
            </div>
            <div>
                <label for="pokemonName">Pokémon Name:</label>
                <input 
                v-model="pokemonName" 
                id="pokemonName" 
                type="text" 
                required />
            </div>
            <button class="btn btn-success mt-3 shadow-md" type="submit">Start Training</button>
        </form>
        <div v-if="loading">Loading...</div>
        <div v-if="error" class="error">{{ error }}</div>

        <div v-if="pokemonName && trainerName" class="text text-black text-center mt-3">
            <h5>Trainer: {{ trainerName }} </h5>
            <h5>Pokemon: {{ pokemonName }} </h5>
            </div>
        </div>

        <div class="card shadow-lg justify-content-center align-items-center p-4 mt-3" style="width: 28rem;">
            <h5 class="text text-black text-center">Instructions:</h5>
            <ul>
                <li>Enter your trainer name.</li>
                <li>Enter the name of a Pokémon you want to train (e.g., Pikachu).</li>
                <li>Click "Start Training" to see the result.</li>
            </ul>
            
            </div>
        </div>
</template>



<script setup>
import { ref } from "vue";

const pokemonName = ref("");
const trainerName = ref("");
const loading = ref(false);
const error = ref("");

const startTraining = async () => {
    loading.value = true;
    error.value = "";
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.value.toLowerCase()}`);
        if (!response.ok) {
            throw new Error("Pokémon not found");
        }
        const data = await response.json();
        alert(`Trainer ${trainerName.value} is training Pokémon ${data.name}`);
    } catch (err) {
        error.value = err.message
    } finally {
        loading.value = false
    }
};
</script>