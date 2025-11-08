<template>
      
    <div class="container mt-5">
      <h3><strong>All Tenant</strong></h3>
      <router-link to="/add_tenant" class="btn btn-primary mb-3">Add New tenant</router-link>
      <div class="row">
        <div class="col-12">
          <table class="table">
            <tr>
              <th>Unit</th>
              <th>name</th>
              <th>email</th>
              <th>phone</th>
              <th>nid</th>
              <th>Status</th>
              <th>profile_photo</th>
              <th>Rent Due</th>
              <th>Action</th>
           
            </tr>
            <tr v-for="d in TenantData" :key="d.id">
              <td>{{ d.unit?.unit_number }}</td>
              <td>{{ d.name }}</td>
              <td>{{ d.email }}</td>
              <td>{{ d.phone }}</td>
              <td>{{ d.nid }}</td>
              <td>{{ d.employment_status }}</td>
             <td><img :src="d.profile_photo" alt="Profile Photo" width="50" height="50"/></td>
              <td>{{ d.total_due }}</td>
              <td>
                <router-link :to="'/edit_tenant/'+d.id" class="btn btn-sm btn-primary me-2">Edit</router-link>
                <button @click="deleteUnit(unit.id)" class="btn btn-sm btn-danger">Delete</button>
              </td>
            </tr>
          </table>
        </div>
      </div>
    </div>
    
</template>

<script>
  import DataService from "../../services/DataService";
  export default {
    name: 'TenantList',
    data() {
      return {
        TenantData:[],
      };
    },
    props: {
      msg: String
    },methods: {
      getData() {
        DataService.TenantList()
          .then(response => {
            if(response.data)
              this.TenantData= response.data;
            else
              alert(response.data.error)
          })
          .catch(e => {
            console.log(e);
        });
      },
      deleteTenant(id) {
        DataService.DeleteUnit(id)
          .then(response => {
            console.log(response.data);
            alert('Unit deleted successfully!');
            this.getData(); // Refresh the list
          })
          .catch(e => {
            console.log(e);
        });
      }
    }, mounted() {
      this.getData();
    }
  }
</script>

