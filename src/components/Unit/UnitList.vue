<template>
      
    <div class="container mt-5">
      <h3><strong>All Units</strong></h3>
      <router-link to="/add_unit" class="btn btn-primary mb-3">Add New Unit</router-link>
      <div class="row">
        <div class="col-12">
          <table class="table">
            <tr>
              <th>#SL</th>
              <th>Property</th>
              <th>Unit Number</th>
              <th>Floor</th>
              <th>Size (sq ft)</th>
              <th>Bedrooms</th>
              <th>Bathrooms</th>
              <th>Rent Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
            <tr v-for="unit in unitData" :key="unit.id">
              <td>{{ unit.id }}</td>
              <td>{{ unit.property.name }}</td>
              <td>{{ unit.unit_number }}</td>
              <td>{{ unit.floor }}</td>
              <td>{{ unit.size }}</td>
              <td>{{ unit.bedrooms }}</td>
              <td>{{ unit.bathrooms }}</td>
              <td>{{ unit.rent_amount }}</td>
              <td>{{ unit.status }}</td>
              <td>
                <router-link :to="'/edit_unit/'+unit.id" class="btn btn-sm btn-primary me-2 text-dark">Edit</router-link>
                <button @click="deleteUnit(unit.id)" class="btn btn-sm btn-danger text-dark">Delete</button>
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
    name: 'UnitList',
    data() {
      return {
        unitData:[],
      };
    },
    props: {
      msg: String
    },methods: {
      getData() {
        DataService.UnitList()
          .then(response => {
            if(response.data)
              this.unitData= response.data;
            else
              alert(response.data.error)
          })
          .catch(e => {
            console.log(e);
        });
      },
      deleteUnit(id) {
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

