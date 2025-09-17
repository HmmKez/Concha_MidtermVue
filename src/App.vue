<template>
  <div>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-warning px-3">
      <h5 class="text text-white">Combined Resource Search </h5>
      <div class="navbar-nav">
       <router-link to="/" class="nav-link">Home</router-link>
       <router-link to="/about" class="nav-link">About</router-link>
       
      </div>
    </nav>

    <!-- Page content -->
     <div class="container mt-4">
      <router-view />
     </div>
    
  </div>
</template>

