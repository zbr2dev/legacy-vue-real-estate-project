<template>
  <div>
    <h1>Create New Deal</h1>
    <div class="flex">
      <div class="w-1/2 inputs">
        <vs-input v-validate="'decimal:2'" name="Buyer Rebate" label-placeholder="Buyer Rebate" v-model="newDeal.buyerRebate" class="w-1/3"></vs-input>
        <span class="text-danger text-sm">{{ errors.first('Buyer Rebate') }}</span>
        <vs-input v-validate="'decimal:2'" name="Developer Incentive" label-placeholder="Developer Incentive" v-model="newDeal.devIncentive" class="w-1/3"></vs-input>
        <span class="text-danger text-sm">{{ errors.first('Developer Incentive') }}</span>
        <vs-input v-validate="'decimal:2'" name="Dollar Values" label-placeholder="Dollar Values" v-model="newDeal.dollarValues" class="w-1/3"></vs-input>
        <span class="text-danger text-sm">{{ errors.first('Dollar Values') }}</span>
        <v-select label="name" :options="buildings.data.listBuildings.items" v-model="selectedBuilding" class="w-1/3"></v-select>
        <v-select multiple v-if="selectedBuilding.units != null" label="nickname" :options="selectedBuilding.units.items" v-model="selectedUnits" class="w-1/3"></v-select>
        <vs-button @click="storageTest()">Create</vs-button>
        <input type="file" id="input" multiple>
      </div>
      <div class="w-1/2 preview">
        <p>{{selectedBuilding}}</p>
        <hr>
        <p>{{selectedUnits}}</p>
        <hr>
        <p>{{createdDeal}}</p>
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
            }
        },
        components: {
            vSelect,
        },
        methods: {
          async listBuildings(){
              this.buildings = await API.graphql(graphqlOperation(listBuildings))
          },
          async createDeal(){
              const dealContext = await API.graphql(graphqlOperation(createDeal, {input: this.newDeal}))
              this.selectedUnits.forEach(async function(unit) {
                  unit.unitDealId = dealContext.data.createDeal.id;
                  console.log("YAY!");
                  await API.graphql(graphqlOperation(updateUnit, {input: unit}))
              })
          },
            storageTest(){
                const selectedFile = document.getElementById('input').files[0];
                console.log(selectedFile.type)
                Storage.put('example252512512512125125', this.selectedFile, {
                    contentType: 'image'
                })
                    .then (result => console.log(result))
                    .catch(err => console.log(err));

            }
        },
        mounted() {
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
