<template>
  <div>
    <h1>Create New Building</h1>
    <div class="flex">
      <div class="w-1/2 inputs">
        <vs-input label-placeholder="Building Name" v-model="newBuilding.name" class="w-1/3"></vs-input>
        <vs-input label-placeholder="City" v-model="newBuilding.buildingCityId" class="w-1/3"></vs-input>
        <v-select placeholder="Select City" label="name" :options="cities.data.listCitys.items" v-model="selected" class="w-1/3"></v-select>
        <vs-input label-placeholder="Address" v-model="newBuilding.addres" class="w-1/3"></vs-input>
        <vs-input label-placeholder="State" v-model="newBuilding.state" class="w-1/3"></vs-input>
        <vs-input label-placeholder="ZIP" v-model="newBuilding.zip" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Architect" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Year Built" v-model="newBuilding.yearBuilt" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Floors" v-model="newBuilding.floors" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Units count" v-model="newBuilding.totalUnits" class="w-1/3"></vs-input>
        <vs-input label-placeholder="Total Square Footage" class="w-1/3"></vs-input>
        <v-select placeholder="Select Amenities" multiple label="name" :options="amenities.data.listAmenitys.items" class="w-1/3"></v-select>
        <v-select placeholder="Select Privacy" :options="['Private', 'Public', 'Hidden']" class="w-1/3" v-model="selectedPrivacy"></v-select>
        <v-select placeholder="Select Building Status" :options="['New Construction', 'Pre-Construction', '']" class="w-1/3" v-model="selectedPrivacy"></v-select>
        <input type="file" multiple id="uploadBuildingImages">
        <input type="file" multiple id="uploadBuildingVideos">
        <vs-button @click="createBuilding()" v-model="selectedAmenities">Create</vs-button>
      </div>
      <div class="w-1/2 preview">
        {{cities}}
        <hr>
        {{buildings}}
        <hr>
        {{moment}}
        <hr>
        {{from_now}}
      </div>
    </div>
  </div>
</template>

<script>
    import { createBuilding } from "../graphql/mutations";
    import { listCitys, listAmenitys, listBuildings } from "../graphql/queries";
    import {API, graphqlOperation, Storage} from "aws-amplify";
    import vSelect from 'vue-select'
    import moment from 'moment';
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
                old_moment: [2020, 5, 29],
                moment: "",
                from_now: "",
                uuid: "",
                selectedPrivacy: "",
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
                  this.createNewBuilding.createdDate = moment().format("YYYY.M.DD")
                  this.storagePutBuildingImage();
                  this.storagePutBuildingVideo();
                  this.createNewBuilding.privacy = this.selectedPrivacy;
                  this.createNewBuilding.owner = this.$store.state.userObject.id;
                  this.createdBuilding = await API.graphql(graphqlOperation(createBuilding, {input: this.createNewBuilding}));

                  console.log(this.createdBuilding);
            },
            moment1(){
                this.moment = moment().format("YYYY.M.DD");
                this.moment = this.moment.split('.').map(Number)
                console.log(moment(this.old_moment))
                console.log(moment(this.moment))
                this.from_now = moment(this.old_moment).diff(moment(this.moment))
                this.from_now = Math.round(-this.from_now / 86400000);
                if (this.from_now == 0) {
                    this.from_now = "Today"
                }
                else {
                    this.from_now == 1 ? this.from_now = this.from_now + " day ago" : this.from_now = this.from_now + " days ago"
                }
            },
            storagePutBuildingImage(){
                const selectedFile = document.getElementById('uploadBuildingImages').files;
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
                this.createNewBuilding.images = unitImagesArray;
            },
            storagePutBuildingVideo(){
                const selectedVideo = document.getElementById('uploadBuildingVideos').files;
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
                this.createNewBuilding.videos = unitVideosArray;

            },
            uuidv4() {
                this.uuid = ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
                    (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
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
            this.uuidv4();
            this.moment1();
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
