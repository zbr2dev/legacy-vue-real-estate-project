<template>
  <div>
    <div class="flex">
      <div class="sm:w-full flex flex-wrap justify-around inputs">
        <h1 v-if="this.$route.params.mode != 'edit'" class="w-full text-center">Create New Unit</h1>
        <h1 v-else class="w-full text-center">Update Unit</h1>
        <div class="input-container">
        <vs-input label-placeholder="Unit Nickname" v-model="newUnit.nickname" class="w-full"></vs-input>
        </div>
        <div class="input-container">
        <vs-input label-placeholder="Unit Address" v-model="newUnit.address" class="w-full"></vs-input>
        </div>
        <div class="input-container">
        <vs-input label-placeholder="Unit City" v-model="newUnit.city" class="w-full"></vs-input>
        </div>
        <div class="input-container">
        <vs-input label-placeholder="Unit State" v-model="newUnit.state" class="w-full"></vs-input>
        </div>
        <div class="input-container">
        <vs-input label-placeholder="Unit ZIP" v-model="newUnit.zip" class="w-full"></vs-input>
        </div>
        <div class="input-container">
          <vs-input label-placeholder="Unit ZIP" v-model="newUnit.unitNumber" class="w-full"></vs-input>
        </div>
        <div class="input-container">
        <vs-input :key="loaded" label-placeholder="Unit Price" name="Unit Price" v-model="price" v-money="money" class="w-full"></vs-input>
        </div>
        <div class="input-container">
          <vs-input :key="loaded" label-placeholder="Unit Deal Price" name="Unit Deal Price" v-model="dealPrice" v-money="money" class="w-full"></vs-input>
        </div>
        <div class="input-container">
        <vs-input v-validate="'numeric'" name="Bed Count" label-placeholder="Unit Beds Count" v-model="newUnit.bed" class="w-full"></vs-input>
        <span v-show="errors.has('Bed Count')" class="text-danger text-sm">{{ errors.first('Unit Price') }}</span>
        </div>
        <div class="input-container">
        <vs-input v-validate="'numeric'" name="Bath Count" label-placeholder="Unit Baths Count" v-model="newUnit.bath" class="w-full"></vs-input>
        <span v-show="errors.has('Bath Count')" class="text-danger text-sm">{{ errors.first('Unit Price') }}</span>
        </div>
        <div class="input-container">
        <vs-input v-validate="'decimal:2'" name="Square Footage" label-placeholder="Unit Square Footage" v-model="newUnit.squareFootage" class="w-full"></vs-input>
          <span v-show="errors.has('Square Footage')" class="text-danger text-sm">{{ errors.first('Unit Price') }}</span>
        </div>
        <div class="input-container">
        <vs-input name="Developer Incentive" label-placeholder="Unit Developer Incentive" v-model="newUnit.devIncentive" class="w-full"></vs-input>
        </div>
        <vs-textarea label="Unit Description" v-model="newUnit.description" class="w-full sm:w-11/12"></vs-textarea>
        <v-select :disabled="this.$route.params.mode == 'edit' || this.dealMode == true" placeholder="Select Building" label="name" :options="buildings.data.listBuildings.items" v-model="selectedBuilding" class="w-full md:w-5/12"></v-select>
        <v-select placeholder="Select Privacy" :options="['Private', 'Public', 'Hidden']" v-model="selectedPrivacy" class="w-full md:w-5/12"></v-select>
        <v-select multiple placeholder="Select Amenities" :options="this.amenities" v-model="selectedAmenities" class="w-11/12"></v-select>
        <v-select multiple placeholder="Select Views" :options="this.views" v-model="selectedViews" class="w-11/12"></v-select>
        <div v-if="this.$route.params.mode != 'edit'" class="w-full upload md:w-1/3 flex flex-col"><h4>Upload Unit Images</h4><input type="file" multiple id="uploadUnitImages"></div>
        <div v-if="this.$route.params.mode != 'edit'" class="w-full upload md:w-1/3 flex flex-col"><h4>Upload Unit Videos</h4><input type="file" multiple id="uploadUnitVideos"></div>
        <div v-if="this.$route.params.mode != 'edit'" class="w-full upload md:w-1/3 flex flex-col justify-center"><h4>Upload Unit Brochure</h4><input type="file" id="uploadUnitBrochure"></div>
        <div class="input-wrapper w-full flex items-center justify-center">
          <vs-checkbox v-model="rentalAllowed">Rental Approved?</vs-checkbox>
        </div>
        <vs-button v-if="this.$route.params.mode != 'edit'" @click="createUnit()" :disabled="!validateForm" class="sm:w-1/4">Create</vs-button>
        <vs-button v-else @click="createUnit()" :disabled="!validateForm" class="sm:w-1/4">Update</vs-button>
      </div>
    </div>
  </div>
</template>

<script>
    import { createUnit, updateUnit } from "../graphql/mutations";
    import { listCitys, listAmenitys, listBuildings, listCommunitys, listViews, getUnit } from "../graphql/queries";
    import { API, graphqlOperation, Storage } from 'aws-amplify'
    import vSelect from 'vue-select'
    import moment from 'moment'
    import { ValidationProvider } from 'vee-validate';
    import {VMoney} from 'v-money'
    import pdf from "vue-pdf";
    export default {
        data() {
            return {
                newUnit: {
                    unitBuildingNameId: "",
                },
                createNewUnit: {},
                cities: {},
                amenities: {},
                buildings: {},
                communities: {},
                selectedPrivacy: "",
                selectedBuilding: "",
                selectedAmenities: [],
                selectedViews: [],
                createdUnit: {},
                uuid: "",
                amenities: [],
                views: [],
                startAmenities: [],
                startViews: [],
                rentalAllowed: false,
                price: "",
                dealPrice: "",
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
            vSelect, pdf
        },
        props: {
            dealMode: {
                type: Boolean,
                default: false
            },
            building: Object,
        },
        directives: {money: VMoney},
        methods: {
            async createUnit(){
                if(this.$route.params.mode != 'edit') {
                    this.createNewUnit = this.newUnit;
                    this.createNewUnit.price = this.price.replace(/,/g, '');
                    this.createNewUnit.dealPrice = this.dealPrice.replace(/,/g, '');
                    let transform = parseFloat(this.createNewUnit.price);
                    let transformDeal = parseFloat(this.createNewUnit.dealPrice);
                    this.createNewUnit.price = transform;
                    this.createNewUnit.dealPrice = transformDeal;
                    //this.createNewUnit.price = 120;
                    this.createNewUnit.unitBuildingNameId = this.selectedBuilding.id;
                    //this.createNewUnit.unitCommunityId = this.selectedCommunity.id;
                    this.createNewUnit.amenities = this.selectedAmenities;
                    this.createNewUnit.views = this.selectedViews;
                    this.createNewUnit.createdDate = moment().format("YYYY.M.DD")
                    this.createNewUnit.privacy = this.selectedPrivacy
                    this.createNewUnit.owner = this.$store.state.userObject.id;
                    this.createNewUnit.rentalApproval = this.rentalAllowed;
                    this.storagePutUnitImage();
                    this.storagePutUnitVideo();
                    this.storagePutUnitBrochure();
                    console.log(this.createNewUnit.price);
                    this.createdUnit = await API.graphql(graphqlOperation(createUnit, {input: this.createNewUnit}));
                    //console.log(this.createdUnit);
                    let parentProp = {};
                    parentProp.id = this.createdUnit.data.createUnit.id;
                    parentProp.nickname = this.createdUnit.data.createUnit.nickname
                    this.$emit('unitCreated', parentProp);
                    if(this.dealMode != true) {this.$router.push('../../devtools/3');}
                } else {
                    let unitInput = this.newUnit;
                    delete unitInput.accessRequets;
                    delete unitInput.buildingName;
                    delete unitInput.createdDate;
                    delete unitInput.deal;
                    delete unitInput.images;
                    delete unitInput.owner;
                    delete unitInput.videos;
                    delete unitInput.community;
                    unitInput.price = this.price.replace(/,/g, '');
                    unitInput.dealPrice = this.dealPrice.replace(/,/g, '');
                    unitInput.price = parseFloat(unitInput.price);
                    unitInput.dealPrice = parseFloat(unitInput.dealPrice);
                    unitInput.amenities = this.selectedAmenities;
                    unitInput.views = this.selectedViews;
                    unitInput.privacy = this.selectedPrivacy;
                    unitInput.rentalApproval = this.rentalAllowed;
                    console.log(unitInput);
                    this.createdUnit = await API.graphql(graphqlOperation(updateUnit, {input: unitInput}));
                    this.$router.push('../../devtools/3');
                }
            },
            async listAmenities(){
                let buffer = await API.graphql(graphqlOperation(listAmenitys));
                this.amenities = buffer.data.listAmenitys.items;
                let newAmenities = [];
                this.amenities.forEach(function (item){
                    newAmenities.push(item.name);
                    console.log(newAmenities);
                })
                this.amenities = newAmenities;
            },
            async listViews(){
                let buffer = await API.graphql(graphqlOperation(listViews));
                this.views = buffer.data.listViews.items;
                let newViews = [];
                this.views.forEach(function (item){
                    newViews.push(item.name);
                    console.log(newViews);
                })
                this.views = newViews;
            },
            async listCommunities(){
                this.communities = await API.graphql(graphqlOperation(listCommunitys));
                console.log(this.communities);
            },
            async listBuildings(){
                this.buildings = await API.graphql(graphqlOperation(listBuildings));
                console.log(this.buildings);
            },
            async getUnit(){
                if(this.$route.params.mode == "edit"){
                let buffer = await API.graphql(graphqlOperation(getUnit, {id: this.$route.params.id }))
                console.log(buffer);
                buffer = buffer.data.getUnit;
                this.newUnit = buffer;
                this.price = this.newUnit.price * 100;
                this.dealPrice = this.newUnit.dealPrice * 100;
                this.loaded = true;
                this.selectedBuilding = buffer.buildingName;
                this.selectedPrivacy = buffer.privacy;
                this.selectedAmenities = buffer.amenities;
                this.selectedViews = buffer.views;
                }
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
            fixBuilding(){
                if(this.building != ''){
                    console.log(this.building);
                    console.log("I'm somewhere here")
                    this.selectedBuilding = this.building
                }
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

            },
            storagePutUnitBrochure(){
                const selectedBrochure = document.getElementById('uploadUnitBrochure').files;
                //console.log(selectedBrochure);
                let uuidBrochureName = this.uuid;
                let unitBrochureArray = [];
                selectedBrochure.forEach(function(item) {
                    unitBrochureArray.push(uuidBrochureName + item.name);
                    Storage.put(uuidBrochureName + item.name, item, {
                        contentType: item.type
                    })
                        .then (result => console.log(result))
                     .catch(err => console.log(err));
                })
               // console.log(uuidBrochureName)
               this.createNewUnit.marketingCollateral = unitBrochureArray[0];
                console.log(this.createNewUnit);
            },
            cl() {
                this.newUnit.price = this.newUnit.price.replace(/,/g, '');
                this.newUnit.price = this.newUnit.price.replace(/$/g, '');
                console.log(parseFloat(this.newUnit.price));
            }
        },
        computed: {
            validateForm(){
                return !this.errors.any() && this.newUnit.nickname && this.newUnit.address && this.newUnit.city  && this.newUnit.state && this.newUnit.zip && this.price && this.newUnit.bed  && this.newUnit.bath && this.price && this.newUnit.squareFootage && this.selectedBuilding && this.selectedPrivacy
            }
        },
        created() {
            this.listCommunities();
            this.listBuildings();
            this.listAmenities();
            this.listViews();
            this.uuidv4();
            this.getUnit();
            this.fixBuilding();
        }
    }
</script>

<style>
  .input-container{
    display: flex;
    flex-direction: column;
    width: 100%;
  }
  @media(min-width:576px){
    .input-container{
      width: 40%;
    }
    .inputs .vs-input{
      margin-top: 12px;
      margin-bottom: 12px;
    }
    .v-select{
      margin-top: 12px;
      margin-bottom: 12px;
    }
    .upload{
      margin-top: 12px;
      margin-bottom: 12px;
    }
  }
  .inputs .vs-input{
    margin-top: 25px;
    margin-bottom: 25px;
  }
  .v-select{
    margin-top: 25px;
    margin-bottom: 25px;
  }
  .upload{
    margin-top: 25px;
    margin-bottom: 25px;
  }
  .upload h4{
    margin-bottom: 12px;
  }
</style>
