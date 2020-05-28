<template>
  <div>
    <h1>Create New Unit</h1>
    <div class="flex">
      <div class="w-1/2 inputs">
        <vs-input label-placeholder="Unit Nickname" v-model="newUnit.nickname" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Unit Address" v-model="newUnit.address" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Unit State" v-model="newUnit.state" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Unit ZIP" v-model="newUnit.zip" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Unit Price" v-model="newUnit.price" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Unit Beds Count" v-model="newUnit.bed" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Unit Baths Count" v-model="newUnit.bath" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Unit Square Footage" v-model="newUnit.squareFootage" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Unit Description" v-model="newUnit.description" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Unit Developer Incentive" v-model="newUnit.devIncentive" class="w-1/3"></vs-input>
        <v-select label="name" :options="cities.data.listCitys.items" v-model="selectedCity" class="w-1/3"></v-select>
        <v-select label="name" :options="buildings.data.listBuildings.items" v-model="selectedBuilding" class="w-1/3"></v-select>
        <v-select label="name" :options="communities.data.listCommunitys.items" v-model="selectedCommunity" class="w-1/3"></v-select>
        <vs-button @click="createUnit()">Create</vs-button>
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
    import { createUnit } from "../graphql/mutations";
    import { listCitys, listAmenitys, listBuildings, listCommunitys } from "../graphql/queries";
    import { API, graphqlOperation } from 'aws-amplify'
    import vSelect from 'vue-select'
    export default {
        data() {
            return {
                newUnit: {
                    unitCityId: "",
                    unitBuildingNameId: "",
                    unitCommunityId: "",
                },
                createNewUnit: {},
                cities: {},
                amenities: {},
                buildings: {},
                communities: {},
                selectedCity: {},
                selectedBuilding: {},
                selectedCommunity: {},
                createdUnit: {},
            }
        },
        components: {
            vSelect,
        },
        methods: {
            async createUnit(){
                this.createNewUnit = this.newUnit;
                this.createNewUnit.unitCityId = this.selectedCity.id;
                this.createNewUnit.unitBuildingNameId = this.selectedBuilding.id;
                this.createNewUnit.unitCommunityId = this.selectedCommunity.id;
                this.createdUnit = await API.graphql(graphqlOperation(createUnit, {input: this.createNewUnit}));
                console.log(this.createdUnit);
            },
            async listCities(){
                this.cities = await API.graphql(graphqlOperation(listCitys));
            },
            async listCommunities(){
                this.communities = await API.graphql(graphqlOperation(listCommunitys));
                console.log(this.communities);
            },
            async listBuildings(){
                this.buildings = await API.graphql(graphqlOperation(listBuildings));
                console.log(this.buildings);
            }
        },
        mounted() {
            this.listCities();
            this.listCommunities();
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
