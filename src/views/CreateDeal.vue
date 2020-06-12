<template>
  <div>
    <div class="flex">
      <div class="w-full inputs items-center flex flex-wrap justify-around">
        <h1 v-show="this.$route.params.mode != 'edit'" class="w-full text-center">Create New Deal</h1>
        <h1 v-show="this.$route.params.mode == 'edit'" class="w-full text-center">Update Deal</h1>
        <div class="input-wrapper md:w-2/5 w-full">
          <vs-input v-validate="'min:4'" name="Deal Title" label-placeholder="Deal Title" v-model="newDeal.title" class="w-full"></vs-input>
          <span class="text-danger text-sm" v-show="errors.has('Deal Title')">{{ errors.first('Deal Title') }}</span>
        </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input v-validate="'decimal:2'" name="Buyer Rebate" label-placeholder="Buyer Rebate" v-model="newDeal.buyerRebate" class="w-full"></vs-input>
        <span class="text-danger text-sm" v-show="errors.has('Buyer Rebate')">{{ errors.first('Buyer Rebate') }}</span>
        </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input v-validate="'required'" name="Developer Incentive" label-placeholder="Developer Incentive" v-model="newDeal.devIncentive" class="w-full"></vs-input>
        <span class="text-danger text-sm" v-show="errors.has('Developer Incentive')">{{ errors.first('Developer Incentive') }}</span>
        </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <vs-input v-validate="'decimal:2'" name="Dollar Values" label-placeholder="Dollar Values" v-model="newDeal.dollarValues" class="w-full"></vs-input>
        <span class="text-danger text-sm" v-show="errors.has('Dollar Values')">{{ errors.first('Dollar Values') }}</span>
        </div>
        <div class="input-wrapper md:w-2/5 w-full">
          <v-select v-validate="'required'" name="Privacy" placeholder="Select Privacy" :options="['Private', 'Public', 'Hidden']" class="w-full mb-0" v-model="newDeal.privacy"></v-select>
          <span class="text-danger text-sm" v-show="errors.has('Privacy')">{{ errors.first('Privacy') }}</span>
        </div>
        <div class="input-wrapper md:w-2/5 w-full">
        <v-select :disabled="this.$route.params.mode == 'edit'"  v-validate="'required'" name="Building" placeholder="Select Building" label="name" :options="this.$route.params.mode != 'edit' ? buildings.data.listBuildings.items : selectedBuilding" v-model="selectedBuilding" class="w-full"></v-select>
        <span v-show="errors.has('Building')" class="text-danger text-sm">{{ errors.first('Building') }}</span>
        </div>
        <div class="input-wrapper w-full flex items-center justify-center">
        <v-select v-validate="'required'" name="Units" placeholder="Select Units" multiple v-if="selectedBuilding.units != null || this.$route.params.mode == 'edit'" label="nickname" :options="this.$route.params.mode != 'edit' ? selectedBuilding.units.items : newDeal.building.units.items" v-model="selectedUnits" class="w-full md:w-2/5"></v-select>
        <span v-show="errors.has('Units')" class="text-danger text-sm">{{ errors.first('Units') }}</span>
      </div>
        <div class="input-wrapper w-full flex items-center justify-center">
          <vs-checkbox v-model="rentalAllowed">Rental Approved?</vs-checkbox>
        </div>
        <div class="w-full flex flex-wrap justify-around">
        <div v-if="this.$route.params.mode != 'edit'" class="w-full upload md:w-1/3 flex flex-col justify-end mb-4"><h4>Upload Offering Memorandum PDF</h4><input type="file" id="uploadOfferingMemorandum"></div>
        <div v-if="this.$route.params.mode != 'edit'" class="w-full upload md:w-1/3 flex flex-col justify-end mb-4"><h4>Upload Other PDFs</h4><input type="file" multiple id="uploadOtherDocs"></div>
        </div>
        <vs-button v-show="this.$route.params.mode != 'edit'" :disabled="!validateForm" @click="createDeal()" class="w-1/4">Create</vs-button>
        <vs-button v-show="this.$route.params.mode == 'edit'" :disabled="!validateForm" @click="createDeal()" class="w-1/4">Update</vs-button>
      </div>
    </div>
  </div>
</template>

<script>
    import { createDeal, updateUnit, updateDeal } from "../graphql/mutations";
    import { ValidationProvider } from 'vee-validate';
    import { listBuildings, editDeal } from "../graphql/custom-queries";
    import { istUnits } from "../graphql/queries";
    import { API, graphqlOperation, Storage } from 'aws-amplify'
    import vSelect from 'vue-select'
    import moment from 'moment';
    export default {
        data() {
            return {
                newDeal: {

                },
                createNewDeal: {},
                cities: {},
                amenities: {},
                buildings: {},
                communities: {},
                selectedCity: {},
                selectedUnits: [],
                selectedBuilding: "",
                selectedCommunity: {},
                createdDeal: {},
                updatedUnits: [],
                selectedPrivacy: "",
                startUnits: [],
                unitsToDelete: [],
                rentalAllowed: false,
                uuid: "",
            }
        },
        components: {
            vSelect,
        },
        methods: {
            async listBuildings() {
                if (this.$route.params.mode != "edit") {
                    this.buildings = await API.graphql(graphqlOperation(listBuildings, {limit: 1000}))
                    this.addUnitToDeal();
                }
            },
            async createDeal() {
                if (this.$route.params.mode != 'edit') {
                    this.newDeal.createdDate = moment().format("YYYY.M.DD");
                    this.newDeal.owner = this.$store.state.userObject.id;
                    this.newDeal.dealBuildingId = this.selectedBuilding.id;
                    this.newDeal.rentalApproval = this.rentalAllowed;
                    this.storagePutOfferingMemorandum();
                    this.storagePutOtherDocs();
                    const dealContext = await API.graphql(graphqlOperation(createDeal, {input: this.newDeal}))
                    this.selectedUnits.forEach(async function (unit) {
                        unit.unitDealId = dealContext.data.createDeal.id;
                        await API.graphql(graphqlOperation(updateUnit, {input: unit}))
                    })
                    this.$router.push('../deal-details/' + dealContext.data.createDeal.id);
                } else {
                    let updateInput = {};
                    updateInput.id = this.newDeal.id;
                    updateInput.title = this.newDeal.title;
                    updateInput.buyerRebate = this.newDeal.buyerRebate;
                    updateInput.devIncentive = this.newDeal.devIncentive;
                    updateInput.dollarValues = this.newDeal.dollarValues;
                    updateInput.privacy = this.newDeal.privacy;
                    updateInput.rentalApproval = this.rentalAllowed;
                    const dealContext = await API.graphql(graphqlOperation(updateDeal, {input: updateInput}))
                    this.selectedUnits.forEach(async function (unit) {
                        unit.unitDealId = dealContext.data.updateDeal.id;
                        await API.graphql(graphqlOperation(updateUnit, {input: unit}))
                    })
                    this.compareUnits();
                    if (this.unitsToDelete.length > 0) {
                        this.unitsToDelete.forEach(async function (unit) {
                            unit.unitDealId = null;
                            await API.graphql(graphqlOperation(updateUnit, {input: unit}))
                        })
                    }
                    this.$router.push('../../deal-details/' + dealContext.data.updateDeal.id);
                }


            },
            addUnitToDeal() {
                let params = 0;
                if (this.$route.params.id != "new" && this.$route.params.mode != "edit" && this.$route.params.id.includes('_')) {
                    params = this.$route.params.id.split('_');


                    this.buildings.data.listBuildings.items.forEach(item => {
                        if (item.id == params[0]) {
                            this.selectedBuilding = item;
                        }
                    })
                    this.selectedBuilding.units.items.forEach(item => {
                        if (item.id == params[1]) {
                            this.selectedUnits.push(item);
                        }
                    })
                }
            },
            async getEditDeal() {
                if (this.$route.params.id != "new" && this.$route.params.mode == "edit" && !this.$route.params.id.includes('_')) {
                    let getDealInput = {}
                    getDealInput.id = this.$route.params.id;
                    //console.log(getDealInput);
                    let response = await API.graphql(graphqlOperation(editDeal, {id: this.$route.params.id}));
                    //console.log(response);
                    this.newDeal = response.data.getDeal;
                    if (this.newDeal.title == null) this.newDeal.title = "Deal";
                    this.selectedBuilding = [];
                    this.selectedBuilding[0] = {};
                    this.selectedBuilding[0].name = this.newDeal.building.name;
                    this.selectedBuilding[0].units = response.data.getDeal.unitNumbers.items;
                    this.startUnits = response.data.getDeal.unitNumbers.items;
                    this.selectedUnits = response.data.getDeal.unitNumbers.items;
                    this.rentalAllowed = response.data.getDeal.rentalApproval;
                    console.log(this.newDeal.building.units.items);
                    console.log(this.startUnits);
                    console.log("Start Units");
                    //console.log(this.newDeal);
                    //console.log(this.selectedBuilding[0]);
                    //console.log("We're here!!!");
                    //this.newDeal = await API.graphql(graphqlOperation(getDeal, {input: this.$route.params.id}));
                }
                },
            uuidv4() {
                this.uuid = ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
                    (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
            },
                storagePutOfferingMemorandum()
                {
                    const selectedBrochure = document.getElementById('uploadOfferingMemorandum').files;
                    //console.log(selectedBrochure);
                    let uuidBrochureName = this.uuid;
                    let buildingOffringMemorandumArray = [];
                    selectedBrochure.forEach(function (item) {
                        buildingOffringMemorandumArray.push(uuidBrochureName + item.name);
                        Storage.put(uuidBrochureName + item.name, item, {
                            contentType: item.type
                        })
                            .then(result => console.log(result))
                            .catch(err => console.log(err));
                    })
                    // console.log(uuidBrochureName)
                    this.newDeal.offeringMemorandum = buildingOffringMemorandumArray[0];
                    console.log(this.createNewDeal.offeringMemorandum);
                    console.log(this.createNewDeal);
                },

                storagePutOtherDocs()
                {
                    const selectedDocs = document.getElementById('uploadOtherDocs').files;
                    let uuidBrochureName = this.uuid;
                    let buildingOtherDocsArray = [];
                    selectedDocs.forEach(function (item) {
                        buildingOtherDocsArray.push(uuidBrochureName + item.name);
                        Storage.put(uuidBrochureName + item.name, item, {
                            contentType: item.type
                        })
                            .then(result => console.log(result))
                            .catch(err => console.log(err));
                    })
                    // console.log(uuidBrochureName)

                    this.newDeal.otherDocs = buildingOtherDocsArray;
                    console.log(this.createNewDeal.buildingOtherDocsArray);
                    console.log(this.createNewDeal);
                },
                compareUnits() {
                    this.unitsToDelete = this.startUnits.filter(x => this.selectedUnits.indexOf(x) === -1);
                    console.log(this.unitsToDelete);
                }
        },
        computed: {
          validateForm(){
              return !this.errors.any() && this.newDeal.buyerRebate && this.newDeal.dollarValues && this.selectedBuilding && this.selectedUnits.length > 0 && this.newDeal.privacy;
          }
        },
        created() {
          this.listBuildings();
          this.getEditDeal();
          this.uuidv4()
        }
    }
</script>

<style>

  .input-wrapper{
    margin-top: 20px;
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
  }
</style>
