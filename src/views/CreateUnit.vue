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
        <v-select placeholder="Select City" label="name" :options="cities.data.listCitys.items" v-model="selectedCity" class="w-1/3"></v-select>
        <v-select placeholder="Select Building" label="name" :options="buildings.data.listBuildings.items" v-model="selectedBuilding" class="w-1/3"></v-select>
        <v-select placeholder="Select Community" label="name" :options="communities.data.listCommunitys.items" v-model="selectedCommunity" class="w-1/3"></v-select>
        <v-select placeholder="Select Privacy" :options="['Private', 'Public', 'Hidden']" class="w-1/3" v-model="selectedPrivacy"></v-select>
        <input type="file" multiple id="uploadUnitImages">
        <input type="file" multiple id="uploadUnitVideos">
        <vs-button @click="createUnit">Create</vs-button>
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
    import { API, graphqlOperation, Storage } from 'aws-amplify'
    import vSelect from 'vue-select'
    import moment from 'moment'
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
                uuid: "",
                selectedPrivacy: "",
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
                this.createNewUnit.createdDate = moment().format("YYYY.M.DD")
                this.createNewUnit.privacy = this.selectedPrivacy
                this.createNewUnit.owner = this.$store.state.userObject.id;
                this.storagePutUnitImage();
                this.storagePutUnitVideo();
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
            },
            uuidv4() {
                this.uuid = ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
                (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
            },
            storagePutUnitImage(){
                const selectedFile = document.getElementById('uploadUnitImages').files;
                let uuidImageName = this.uuid;
                let unitImagesArray = [];
                selectedFile.forEach(function(item) {
                    unitImagesArray.push(uuidImageName+item.name);
                    Storage.put(uuidImageName + item.name, item, {
                       contentType: item.type
                    })
                        .then (result => console.log(result))
                      .catch(err => console.log(err));
                })
                console.log(unitImagesArray);
                this.createNewUnit.images = unitImagesArray;
            },
            storagePutUnitVideo(){
                const selectedVideo = document.getElementById('uploadUnitVideos').files;
                let uuidVideoName = this.uuid;
                let unitVideosArray = [];
                selectedVideo.forEach(function(item) {
                    unitVideosArray.push(uuidVideoName + item.name);
                    Storage.put(uuidVideoName + item.name, item, {
                        contentType: item.type
                    })
                    .then (result => console.log(result))
                    .catch(err => console.log(err));
                    })
                console.log(unitVideosArray)
                this.createNewUnit.videos = unitVideosArray;

            }
        },
        mounted() {
            this.listCities();
            this.listCommunities();
            this.listBuildings();
            this.uuidv4();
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
