<template>
  <div>
    <h1>Create New Deal</h1>
    <div class="flex">
      <div class="w-full inputs">
        <vs-input v-validate="'decimal:2'" name="Buyer Rebate" label-placeholder="Buyer Rebate" v-model="newDeal.buyerRebate" class="lg:w-1/3 w-full"></vs-input>
        <span class="text-danger text-sm">{{ errors.first('Buyer Rebate') }}</span>
        <vs-input v-validate="'decimal:2'" name="Developer Incentive" label-placeholder="Developer Incentive" v-model="newDeal.devIncentive" class="lg:w-1/3 w-full"></vs-input>
        <span class="text-danger text-sm">{{ errors.first('Developer Incentive') }}</span>
        <vs-input v-validate="'decimal:2'" name="Dollar Values" label-placeholder="Dollar Values" v-model="newDeal.dollarValues" class="lg:w-1/3 w-full"></vs-input>
        <span class="text-danger text-sm">{{ errors.first('Dollar Values') }}</span>
        <v-select placeholder="Select Building" label="name" :options="buildings.data.listBuildings.items" v-model="selectedBuilding" class="lg:w-1/3 w-full"></v-select>
        <v-select placeholder="Select Units" multiple v-if="selectedBuilding.units != null" label="nickname" :options="selectedBuilding.units.items" v-model="selectedUnits" class="lg:w-1/3 w-full"></v-select>
        <v-select placeholder="Select Privacy" :options="['Private', 'Public', 'Hidden']" class="w-1/3 w-full" v-model="newDeal.privacy"></v-select>
        <vs-button @click="createDeal()">Create</vs-button>
      </div>
    </div>
  </div>
</template>

<script>
    import { createDeal, updateUnit } from "../graphql/mutations";
    import { ValidationProvider } from 'vee-validate';
    import { listBuildings } from "../graphql/custom-queries";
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
                selectedBuilding: {},
                selectedCommunity: {},
                createdDeal: {},
                updatedUnits: [],
                selectedPrivacy: "",
            }
        },
        components: {
            vSelect,
        },
        methods: {
          async listBuildings(){
              this.buildings = await API.graphql(graphqlOperation(listBuildings))
              this.addUnitToDeal();
          },
          async createDeal(){
              this.newDeal.createdDate = moment().format("YYYY.M.DD");
              this.newDeal.dealBuildingId = this.selectedBuilding.id;
              console.log(this.newDeal);
              console.log("I'm new deal");
              const dealContext = await API.graphql(graphqlOperation(createDeal, {input: this.newDeal}))
              this.selectedUnits.forEach(async function(unit) {
                  unit.unitDealId = dealContext.data.createDeal.id;
                  console.log("YAY!");
                  await API.graphql(graphqlOperation(updateUnit, {input: unit}))
              })
          },
            addUnitToDeal(){
                let params = 0;
              if(this.$route.params.id != "new"){
                  params = this.$route.params.id.split('_');

              }
                console.log(this.buildings);
                this.buildings.data.listBuildings.items.forEach(item => {
                    if(item.id == params[0]){
                        this.selectedBuilding = item;
                    }
                })
                this.selectedBuilding.units.items.forEach(item => {
                    if(item.id == params[1]) {
                        this.selectedUnits.push(item);
                    }
                })
            },
        },
        created() {
          this.listBuildings();
        }
    }
</script>

<style>
  .inputs .vs-input{
    margin-top: 40px;
  }
  .v-select{
    margin-top: 40px;
    margin-bottom: 20px;
  }
</style>
