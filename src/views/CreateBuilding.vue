<template>
  <div>
    <h1>Create New Building</h1>
    <div class="flex">
      <div class="w-1/2 inputs">
        <vs-input label-placeholder="Building Name" v-model="newBuilding.name" class="w-1/3"></vs-input>
        <vs-input label-placeholder="City" v-model="newBuilding.buildingCityId" class="w-1/3"></vs-input>
        <v-select label="name" :options="cities.data.listCitys.items" v-model="selected" class="w-1/3"></v-select>
        <vs-input label-placeholder="Address" v-model="newBuilding.addres" class="w-1/3"></vs-input>
        <vs-input label-placeholder="State" v-model="newBuilding.state" class="w-1/3"></vs-input>
        <vs-input label-placeholder="ZIP" v-model="newBuilding.zip" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Architect" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Year Built" v-model="newBuilding.yearBuilt" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Floors" v-model="newBuilding.floors" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Units count" v-model="newBuilding.totalUnits" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Total Square Footage" class="w-1/3"></vs-input>
        <v-select multiple label="name" :options="amenities.data.listAmenitys.items" class="w-1/3"></v-select>
        <vs-button @click="createBuilding()" v-model="selectedAmenities">Create</vs-button>
      </div>
      <div class="w-1/2 preview">
        {{cities}}
        <hr>
        {{buildings}}
      </div>
    </div>
  </div>
</template>

<script>
    import { createBuilding } from "../graphql/mutations";
    import { listCitys, listAmenitys, listBuildings } from "../graphql/queries";
    import { API, graphqlOperation } from 'aws-amplify'
    import vSelect from 'vue-select'
    export default {
        data() {
            return {
                newBuilding: {

                },
                createNewBuilding: {},
                cities: {},
                amenities: {},
                selected: "",
                selectedAmenities: [],
                buildings: {},
                createdBuilding: {},
            }
        },
        components: {
            vSelect,
        },
        methods: {
            async createBuilding(){
                  this.createNewBuilding = this.newBuilding;
                  this.createNewBuilding.buildingCityId = this.selected.id;
                  this.createNewBuilding.building
                  this.createdBuilding = await API.graphql(graphqlOperation(createBuilding, {input: this.createNewBuilding}));
                  console.log(this.createdBuilding);
            },
            async listCities(){
                this.cities = await API.graphql(graphqlOperation(listCitys));
            },
            async listAmenities(){
                this.amenities = await API.graphql(graphqlOperation(listAmenitys));
                console.log(this.amenities);
            },
            async listBuildings(){
                this.buildings = await API.graphql(graphqlOperation(listBuildings));
                console.log(this.buildings);
            }
        },
        mounted() {
            this.listCities();
            this.listAmenities();
            this.listBuildings();
        }
    }
</script>

<style>
  .inputs .vs-input{
    margin-top: 25px;
    margin-bottom: 25px;
  }
  .v-select{
    margin-top: 25px;
    margin-bottom: 25px;
  }
</style>
