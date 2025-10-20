<template>

    <div class="container-fluid">
        <div class="row">
            <!-- Sidebar -->
            <nav class="col-md-3 col-lg-2 d-md-block sidebar p-0" v-if="uid">
                <div class="position-sticky pt-3">
                    <!-- Brand -->
                    <div class="text-center p-4">
                        <h4 class="text-white">
                            <i class="fas fa-home"></i>
                            HouseRental Admin
                        </h4>
                    </div>

                    <!-- Navigation -->
                    <ul class="nav flex-column">
                        <li class="nav-item">
                          <router-link v-if="uid" :to="'/dashboard/'" class="nav-link active">
                            <i class="fas fa-tachometer-alt"></i> Dashboard
                          </router-link>

                        </li>
                        <li class="nav-item">
                          <router-link v-if="uid" :to="'/unit_list/'" class="nav-link">
                            <i class="fas fa-home"></i> All Unit
                          </router-link>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#">
                                <i class="fas fa-users"></i>
                                All Users
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#">
                                <i class="fas fa-flag"></i>
                                Reported Listings
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#">
                                <i class="fas fa-user-clock"></i>
                                Pending Approvals
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#">
                                <i class="fas fa-ban"></i>
                                Banned Users
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
            
          <main class="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <!-- Top Navbar -->
            <nav class="navbar navbar-expand-lg navbar-light bg-white mt-3 rounded shadow-sm">
              <div class="container-fluid">
                <button class="navbar-toggler" type="button">
                  <span class="navbar-toggler-icon"></span>
                </button>

                <div class="navbar-nav ms-auto"  v-if="uid">
                  <div class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown">
                      <img src="" class="rounded-circle me-2" width="32" height="32">
                      <span>Super Admin</span>
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end">
                      <li><a class="dropdown-item" href="#"><i class="fas fa-user me-2"></i>Profile</a></li>
                      <li><a class="dropdown-item" href="#"><i class="fas fa-cog me-2"></i>Settings</a></li>
                      <li> <hr class="dropdown-divider" /></li>
                      <li>
                        <a class="dropdown-item text-danger" href="#" @click="logout" ><i class="fas fa-sign-out-alt me-2"></i>Logout</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </nav>

            <!-- Main Content -->
            <router-view />
           

          </main>

        </div>
    </div>

    
</template>

<script>

export default {
  name: 'App',
  data() {
    return {
      uid:sessionStorage.getItem('uid')
    };
  },
  methods: {
    logout() {
      this.uid="";
      sessionStorage.setItem('uid', '');
      window.location.href='/';
    }
  }
}
</script>

