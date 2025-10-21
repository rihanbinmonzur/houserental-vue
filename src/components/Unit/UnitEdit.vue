<template>
    <div class="container mt-5">
        <h2>UpdateUnit Unit</h2>
        <form @submit.prevent="updateUnit">
        <div class="row">
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="property_id" class="form-label">Property ID</label>
                    <select class="form-control" id="property_id" v-model="unit.property_id" required>
                        <option value="" selected>Select Property</option>
                        <option v-for="property in propertyData" :key="property.id" :value="property.id">
                        {{ property.name }}
                        </option>
                    </select>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="unit_number" class="form-label">Unit Number</label>
                    <input type="text" class="form-control" id="unit_number" v-model="unit.unit_number" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="floor" class="form-label">Floor</label>
                    <input type="number" class="form-control" id="floor" v-model="unit.floor" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="size" class="form-label">Size (sq ft)</label>
                    <input type="number" class="form-control" id="size" v-model="unit.size" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="bedrooms" class="form-label">Bedrooms</label>
                    <input type="number" class="form-control" id="bedrooms" v-model="unit.bedrooms" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="bathrooms" class="form-label">Bathrooms</label>
                    <input type="number" class="form-control" id="bathrooms" v-model="unit.bathrooms" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="rent_amount" class="form-label">Rent Amount</label>
                    <input type="number" class="form-control" id="rent_amount" v-model="unit.rent_amount" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="status" class="form-label">Status</label>
                    <select class="form-select" id="status" v-model="unit.status" required>
                        <option value="available">Available</option>
                        <option value="rented">Rented</option>
                        <option value="maintenance">Maintenance</option>
                    </select>
                </div>
            </div>
            <button type="submit" @click="UpdateUnit" class="btn btn-primary">Add Unit</button>
        </div>
        </form>
    </div>
</template>

<script>
    import DataService from "../../services/DataService";
    export default {
        name: 'UnitEdit',
        data() {
            return {
                propertyData:[],
                unit: {
                    property_id: '',
                    unit_number: '',
                    floor: '',
                    size: '',
                    bedrooms: '',
                    bathrooms: '',
                    rent_amount: '',
                    status: 'available'
                }
            };
        },
        props: {
        msg: String
        },
        methods: {
            loadProperties() {
                DataService.PropartyList()
                .then(res => {
                    this.propertyData = res.data;
                })
                .catch(e => console.error(e));
            },
            getUnit(id) {
                DataService.SingleUnit(id)
                .then(response => {
                    if(response.data) this.unit = response.data;
                    else alert(response.data.error || 'Failed to load unit');
                })
                .catch(e => console.log(e));
            },
            UpdateUnit() {
                alert('UpdateUnit called');
                const id = this.$route.params.id;

                // update
                DataService.UpdateUnit(id, this.unit)
                .then(response => {
                    console.log(response.data);
                    alert('Unit updated successfully!');
                    this.$router.push({ name: 'unit_list' });
                })
                .catch(e => console.log(e));
            }
        },
        mounted() {
            this.loadProperties();
            const id = this.$route.params.id;
            if (id) this.getUnit(id);
        }
    }
</script>
