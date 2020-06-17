<template>
  <div>
    <div class="flex">
      <div class="w-full flex flex-wrap inputs justify-around">
        <h1 v-if="this.$route.params.mode != 'edit'" class="w-full text-center">Create New Building</h1>
        <h1 v-else class="w-full text-center">Update Building</h1>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input label-placeholder="Building Name" name="Building Name" v-model="newBuilding.name" class="w-full"></vs-input>

        </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input label-placeholder="City" name="City" v-model="newBuilding.city" class="w-full"></vs-input>

      </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input label-placeholder="Address" name="Address" v-model="newBuilding.addres" class="w-full"></vs-input>

    </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input label-placeholder="State" name="State" v-model="newBuilding.state" class="w-full"></vs-input>

  </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input label-placeholder="ZIP" name="ZIP" v-model="newBuilding.zip" class="w-full"></vs-input>

  </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input label-placeholder="Architect" name="Architect" class="w-full" v-model="newBuilding.architect"></vs-input>

  </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input v-validate="'numeric'" label-placeholder="Year Built" name="Year Built" v-model="newBuilding.yearBuilt" class="w-full"></vs-input>
        <span v-show="errors.has('Year Built')" class="text-danger text-sm">{{ errors.first('Year Built') }}</span>
  </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input v-validate="'numeric'" label-placeholder="Floors" name="Floors" v-model="newBuilding.floors" class="w-full"></vs-input>
          <span v-show="errors.has('Floors')" class="text-danger text-sm">{{ errors.first('Floors') }}</span>
  </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input v-validate="'numeric'" label-placeholder="Units Count" name="Units Count" v-model="newBuilding.totalUnits" class="w-full"></vs-input>
          <span v-show="errors.has('Total Units')" class="text-danger text-sm">{{ errors.first('Total Units') }}</span>
  </div>
        <div class="input-wrapper md:w-2/5 w-full">
          <vs-input :key="loaded" v-money="money" label-placeholder="Condo Dues Per SF" name="Condo Dues" v-model.lazy="dues" class="w-full"></vs-input>
        </div>
       <!-- <v-select placeholder="Select Amenities" multiple label="name" :options="amenities.data.listAmenitys.items" class="w-full"></v-select> -->
        <div class="input-wrapper md:w-2/5 w-full">
  <v-select placeholder="Select Privacy" :options="['Private', 'Public', 'Hidden']" class="w-full" v-model="selectedPrivacy"></v-select>

  </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <v-select placeholder="Select Building Status" :options="['New Construction', 'Pre-Construction', 'Resale', 'Bulk', 'Single-Unit']" class="w-full" v-model="newBuilding.status"></v-select>

        </div>
        <div class="input-wrapper md:w-2/5 w-full">
          <v-select multiple placeholder="Select Views" :options="this.views" class="w-full" v-model="selectedViews"></v-select>
        </div>
        <div class="input-wrapper md:w-2/5 w-full">
          <v-select multiple placeholder="Select Amenities" :options="this.amenities" class="w-full" v-model="selectedAmenities"></v-select>
        </div>
        <vs-textarea label="Building Description" v-model="newBuilding.description" class="w-full sm:w-11/12"></vs-textarea>
        <div v-if="this.$route.params.mode != 'edit'" class="w-full upload md:w-1/3 flex flex-col justify-end"><h4>Upload Building Images</h4><input type="file" multiple id="uploadBuildingImages"></div>
        <div v-if="this.$route.params.mode != 'edit'" class="w-full upload md:w-1/3 flex flex-col justify-end"><h4>Upload Building Videos</h4><input type="file" multiple id="uploadBuildingVideos"></div>
        <div v-if="this.$route.params.mode != 'edit'" class="w-full upload md:w-1/3 flex flex-col justify-end"><h4>Upload Building Floor Plans PDF</h4><input type="file" id="uploadBuildingBrochure"></div>
        <div class="input-wrapper w-full flex items-center justify-center">
          <vs-checkbox v-model="rentalAllowed">Rental Approved?</vs-checkbox>
        </div>
        <vs-button v-if="this.$route.params.mode != 'edit'" :disabled="!validateForm" @click="createBuilding()" class="sm:w-1/4 mt-8">Create</vs-button>
        <vs-button v-else :disabled="!validateForm" @click="createBuilding()" class="sm:w-1/4 mt-8">Update</vs-button>
      </div>
    </div>
  </div>
</template>

<script>
    import { createBuilding, updateUnit, updateBuilding } from "../graphql/mutations";
    import {listCitys, listAmenitys, listViews, listBuildings, getBuilding, getUnit} from "../graphql/queries";
    import {API, graphqlOperation, Storage} from "aws-amplify";
    import vSelect from 'vue-select'
    import moment from 'moment';
    import {VMoney} from 'v-money'
    export default {
        data() {
            return {
                newBuilding: {

                },
                createNewBuilding: {},
                cities: {},
                selected: "",
                selectedAmenities: [],
                selectedViews: [],
                buildings: {},
                createdBuilding: {},
                old_moment: [2020, 5, 29],
                moment: "",
                from_now: "",
                uuid: "",
                selectedPrivacy: "",
                amenitites: [],
                views: [],
                rentalAllowed: false,
                dues: 0,
                money: {
                    decimal: '.',
                    thousands: ',',
                    precision: 2,
                    masked: false
                },
                loaded: false,
            }
        },
        components: {
            vSelect,
        },
        directives: {money: VMoney},
        props: {
            dealMode: Boolean
        },
        methods: {
            async createBuilding(){
                if(this.$route.params.mode != 'edit'){
                this.createNewBuilding = this.newBuilding;
                  this.createNewBuilding.buildingCityId = this.selected.id;
                  this.createNewBuilding.building
                  this.createNewBuilding.createdDate = moment().format("YYYY.M.DD")
                  this.createNewBuilding.views = this.selectedAmenities;
                  this.createNewBuilding.amenities = this.selectedViews;
                  this.storagePutBuildingImage();
                  this.storagePutBuildingVideo();
                  this.storagePutBuildingBrochure();
                  let transform = this.dues;
                  transform = transform.replace(/,/g, '');
                  transform = parseFloat(transform)
                  this.createNewBuilding.condoDues = transform;
                  this.createNewBuilding.privacy = this.selectedPrivacy;
                  this.createNewBuilding.rentalApproval = this.rentalAllowed;
                  this.createNewBuilding.owner = this.$store.state.userObject.id;
                  this.createdBuilding = await API.graphql(graphqlOperation(createBuilding, {input: this.createNewBuilding}));
                  let passToParent = {};
                  passToParent.id = this.createdBuilding.data.createBuilding.id;
                  passToParent.name = this.createdBuilding.data.createBuilding.name;
                  passToParent.units = {};
                  passToParent.units.items = [];
                  this.$emit('buildingCreated', passToParent);
                 if(this.dealMode != true){this.$router.push('../../devtools/4');}
                } else {
                    let buildingInput = this.newBuilding;
                    delete buildingInput.accessRequets;
                    delete buildingInput.units;
                    delete buildingInput.createdDate;
                    delete buildingInput.deal;
                    delete buildingInput.images;
                    delete buildingInput.owner;
                    delete buildingInput.videos;
                    delete buildingInput.community;
                    delete buildingInput.developer;
                    delete buildingInput.floorPlans;
                    console.log(buildingInput);
                    let transform = this.dues;
                    transform = transform.replace(/,/g, '');
                    transform = parseFloat(transform)
                    buildingInput.condoDues = transform;
                    buildingInput.amenities = this.selectedAmenities;
                    buildingInput.views = this.selectedViews;
                    buildingInput.privacy = this.selectedPrivacy;
                    buildingInput.rentalApproval = this.rentalAllowed;
                    this.createdBuilding = await API.graphql(graphqlOperation(updateBuilding, {input: buildingInput}));
                    this.$router.push('../../devtools/4');
                }
                console.log(this.createdBuilding);
            },
            async getUnit(){
                if(this.$route.params.mode == "edit"){
                    let buffer = await API.graphql(graphqlOperation(getBuilding, {id: this.$route.params.id }))
                    console.log(buffer);
                    buffer = buffer.data.getBuilding;
                    this.newBuilding = buffer;
                    console.log(buffer.condoDues);
                    this.dues = this.newBuilding.condoDues;
                    this.loaded = true;
                    console.log(this.dues);
                    this.selectedPrivacy = buffer.privacy;
                    this.selectedViews = buffer.views;
                    this.selectedAmenities = buffer.amenities;
                    //this.selectedBuilding = buffer.buildingName;
                    //this.selectedPrivacy = buffer.privacy;
                    //this.selectedAmenities = buffer.amenities;
                    //this.selectedViews = buffer.views;
                }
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
            storagePutBuildingBrochure(){
                const selectedBrochure = document.getElementById('uploadBuildingBrochure').files;
                //console.log(selectedBrochure);
                let uuidBrochureName = this.uuid;
                let buildingBrochureArray = [];
                selectedBrochure.forEach(function(item) {
                    buildingBrochureArray.push(uuidBrochureName + item.name);
                    Storage.put(uuidBrochureName + item.name, item, {
                        contentType: item.type
                    })
                        .then (result => console.log(result))
                        .catch(err => console.log(err));
                })
                this.createNewBuilding.floorPlans = buildingBrochureArray[0];
                console.log(this.createNewUnit);
            },
            uuidv4() {
                this.uuid = ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
                    (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
            },
            async listCities(){
                this.cities = await API.graphql(graphqlOperation(listCitys));
            },
            async listAmenities(){
                let buffer = await API.graphql(graphqlOperation(listAmenitys));
                this.amenities = buffer.data.listAmenitys.items
                let newAmenities = [];
                this.amenities.forEach(function (item){
                    newAmenities.push(item.name);
                    console.log(newAmenities);
                })
                this.amenities = newAmenities;
            },
            async listViews(){
                let buffer = await API.graphql(graphqlOperation(listViews));
                this.views = buffer.data.listViews.items
                let newViews = [];
                this.views.forEach(function (item){
                    newViews.push(item.name);
                    console.log(newViews);
                })
                this.views = newViews;
            },
            async listBuildings(){
                this.buildings = await API.graphql(graphqlOperation(listBuildings));
                console.log(this.buildings);
            }
        },
        computed: {
            validateForm(){
                return !this.errors.any() && this.newBuilding.name && this.newBuilding.city && this.newBuilding.addres && this.newBuilding.state && this.newBuilding.zip && this.newBuilding.yearBuilt && this.newBuilding.floors && this.newBuilding.totalUnits && this.selectedPrivacy && this.newBuilding.status;
            }
        },
        created() {
            this.uuidv4();
            this.moment1();
            this.listCities();
            this.listAmenities();
            this.listBuildings();
            this.listViews();
            this.getUnit();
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
  .input-wrapper{
    display: flex;
    flex-direction: column;
  }
  h4{
    margin-bottom: 12px;
    margin-top: 12px;
  }
</style>
