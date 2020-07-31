<template>
  <div>
    <div class="flex">
      <div class="w-full inputs items-center flex flex-wrap justify-around">
        <h1 class="w-full text-center" v-show="this.$route.params.mode != 'edit'">Add Deal</h1>
        <h1 class="w-full text-center" v-show="this.$route.params.mode == 'edit'">Update Deal</h1>
        <div class="input-wrapper md:w-2/5 w-full">
          <vs-input
            class="w-full"
            label-placeholder="Deal Title"
            name="Deal Title"
            v-model="newDeal.title"
            v-validate="'min:4'"
          ></vs-input>
          <span class="text-danger text-sm" v-show="errors.has('Deal Title')">
            {{
            errors.first("Deal Title")
            }}
          </span>
        </div>
        <!--<div class="input-wrapper md:w-2/5 w-full">
        <vs-input v-validate="'decimal:2'" name="Buyer Rebate" label-placeholder="Buyer Rebate" v-model="newDeal.buyerRebate" class="w-full"></vs-input>
        <span class="text-danger text-sm" v-show="errors.has('Buyer Rebate')">{{ errors.first('Buyer Rebate') }}</span>
        </div>-->
        <!--<div class="input-wrapper md:w-2/5 w-full">
        <vs-input v-validate="'required'" name="Developer Incentive" label-placeholder="Developer Incentive" v-model="newDeal.devIncentive" class="w-full"></vs-input>
        <span class="text-danger text-sm" v-show="errors.has('Developer Incentive')">{{ errors.first('Developer Incentive') }}</span>
        </div>-->
        <div class="input-wrapper md:w-2/5 w-full">
          <vs-input
            class="w-full"
            label-placeholder="Price"
            name="Price"
            v-if="overridePrice"
            v-model.lazy="manualPrice"
            v-money="money"
          ></vs-input>
          <vs-input
            :disabled="true"
            :key="price"
            class="w-full"
            label-placeholder="Price"
            name="Price"
            v-if="!overridePrice"
            v-model.lazy="price"
            v-money="money"
          ></vs-input>
          <vs-checkbox v-model="overridePrice">Override Price</vs-checkbox>
        </div>
        <div class="input-wrapper md:w-2/5 w-full">
          <span class="input-span-placeholder vs-input--placeholder normal custom-label"> Privacy </span>
          <v-select
            :options="['Private', 'Public', 'Hidden']"
            class="w-full mb-0"
            name="Privacy"
            placeholder="Select Privacy"
            v-model="newDeal.privacy"
            v-validate="'required'"
          ></v-select>
          <span class="text-danger text-sm" v-show="errors.has('Privacy')">
            {{
            errors.first("Privacy")
            }}
          </span>
        </div>
        <div class="input-wrapper md:w-2/5 w-full">
          <span class="input-span-placeholder vs-input--placeholder normal custom-label"> Building </span>
          <v-select
            v-if="(buildings.data != undefined && this.$route.params.mode != 'edit')"
            :disabled="this.$route.params.mode == 'edit' || newBuildingDeal"
            :options="buildings.data.listBuildings.items"
            class="w-full"
            label="name"
            name="Building"
            placeholder="Select Building"
            v-model="selectedBuilding"
            v-validate="'required'"
          ></v-select>
          <v-select
            v-if="(this.$route.params.mode == 'edit') && (selectedBuilding != '')"
            :disabled="this.$route.params.mode == 'edit' || newBuildingDeal"
            :options="selectedBuilding"
            class="w-full"
            label="name"
            name="Building"
            placeholder="Select Building"
            v-model="selectedBuilding"
            v-validate="'required'"
          ></v-select>
          <span class="text-danger text-sm" v-show="errors.has('Building')">
            {{
            errors.first("Building")
            }}
          </span>
        </div>
        <div class="w-full create-border" v-if="selectedBuilding && selectedBuilding.id == 0">
          <create-building :dealMode="true" @buildingCreated="selectBuilding" class="create"></create-building>
        </div>
        <div
          class="input-wrapper w-11/12 flex items-center justify-center"
          v-if="
            selectedBuilding.units != null || this.$route.params.mode == 'edit'
          "
        >
          <span class="input-span-placeholder vs-input--placeholder normal custom-label"> Units </span>
          <v-select
            v-if="this.$route.params.mode != 'edit'"
            :options="selectedBuilding.units.items"
            class="w-full"
            label="nickname"
            multiple
            name="Units"
            placeholder="Select Units"
            v-model="selectedUnits"
            v-validate="'required'"
          ></v-select>
           <v-select
            v-if="this.$route.params.mode == 'edit' && newDeal.building != undefined"
            :options="newDeal.building.units.items"
            class="w-full"
            label="nickname"
            multiple
            name="Units"
            placeholder="Select Units"
            v-model="selectedUnits"
            v-validate="'required'"
          ></v-select>
          <span class="text-danger text-sm" v-show="errors.has('Units')">
            {{
            errors.first("Units")
            }}
          </span>
          <vs-button @click="unitCreation = !unitCreation" type="border">+ Add another unit</vs-button>
        </div>
        <div class="w-full create-border" v-if="newBuildingDeal || unitCreation">
          <create-unit
            :building="selectedBuilding"
            :dealMode="true"
            @unitCreated="addUnit"
            class="create"
          ></create-unit>
        </div>
        <div class="input-wrapper md:w-2/5 w-full" v-if="selectedUnits" v-for="(item,index) in selectedUnits">
          <vs-input
              class="w-full"
              :label-placeholder="'Unit ' + item.nickname + ' quantity ' + '-' + ' Deal Price ' + ( item.dealPrice / item.squareFootage).toLocaleString('en-US', {
          style: 'currency',
          currency: 'USD'
          }) + '/sf ' + ' - ' + ' Deal discount ' + ((item.price - item.dealPrice) / item.squareFootage).toLocaleString('en-US', {
          style: 'currency',
          currency: 'USD'
          }) + '/sf '"
              :name="item.nickname + ' quantity'"
              v-model="unitQuantity[index]"
              v-validate="'required|min_value:1'"
          ></vs-input>
          <span class="text-danger text-sm" v-show="errors.has(item.nickname + ' quantity')">
            {{
            errors.first(item.nickname + ' quantity')
            }}
          </span>
        </div>
        <div
          class="input-wrapper md:w-2/5 w-full"
          v-if="selectedBuilding && selectedUnits.length > 0"
        >
          <vs-input
            :disabled="true"
            :key="discount"
            class="w-full"
            label-placeholder="Discount"
            name="Discount"
            v-if="!overrideDiscount"
            v-model.lazy="discount"
            v-money="money"
          ></vs-input>
          <vs-input
            :key="loaded"
            class="w-full"
            label-placeholder="Discount"
            name="Discount"
            v-else
            v-model.lazy="manualDiscount"
            v-money="money"
          ></vs-input>
          <vs-checkbox v-model="overrideDiscount">Override Discount</vs-checkbox>
        </div>
        <div
          class="input-wrapper md:w-2/5 w-full"
          v-if="selectedBuilding && selectedUnits.length > 0"
        >
          <vs-input
            :disabled="true"
            class="w-full"
            label-placeholder="Rental Per Month"
            name="Rental Assumptions"
            v-if="this.$route.params.mode != 'edit'"
            v-model.lazy="rentalAssumptions"
            v-money="money"
          ></vs-input>
          <vs-input
            :disabled="true"
            :key="finalAssumptions"
            class="w-full"
            label-placeholder="Rental Per Month"
            name="Rental Assumptions"
            v-if="this.$route.params.mode == 'edit'"
            v-model.lazy="finalAssumptions"
            v-money="money"
          ></vs-input>
        </div>
        <div class="w-full flex justify-between flex-wrap" v-if="this.$route.params.mode == 'edit'">
          <div class="flex flex-col w-full lg:w-5/12">
            <div class="preview relative" v-if="this.newDeal.offeringMemorandum">
              <pdf :src="pdfLink" class="brochure"></pdf>
              <vs-button @click="deleteMemorandum" class="absolute delete-btn" type="flat">X</vs-button>
            </div>
          </div>
          <div class="flex flex-col w-full lg:w-5/12">
            <div class="border-pdf pdf-wrapper m-2 relative" v-for="item in docLinks">
              <pdf :src="item" class></pdf>
              <vs-button @click="deleteDoc(index)" class="absolute delete-btn" type="flat">X</vs-button>
            </div>
          </div>
        </div>
        <div class="w-full flex flex-wrap justify-around">
          <div class="w-full upload md:w-1/3 flex flex-col justify-end mb-4">
            <h4>Upload Offering Memorandum PDF</h4>
            <input id="uploadOfferingMemorandum" type="file" />
          </div>

          <div class="w-full upload md:w-1/3 flex flex-col justify-end mb-4">
            <h4>Upload Other PDFs</h4>
            <input id="uploadOtherDocs" multiple type="file" />
          </div>
        </div>
        <vs-button
          :disabled="!validateForm"
          @click="createDeal()"
          class="w-1/3"
          v-show="this.$route.params.mode != 'edit'"
        >Add Deal</vs-button>
        <vs-button
          :disabled="!validateForm"
          @click="createDeal()"
          class="w-1/3"
          v-show="this.$route.params.mode == 'edit'"
        >Update Deal</vs-button>
      </div>
    </div>
  </div>
</template>

<script>
import { createDeal, updateDeal, updateUnit, createUnitDealQuantity, deleteUnitDealQuantity, createNotification } from "../graphql/mutations";
import { editDeal } from "../graphql/custom-queries";
import { listBuildingsCreate } from "../graphql/custom-queries";
import { API, graphqlOperation, Storage } from "aws-amplify";
import vSelect from "vue-select";
import moment from "moment";
import CreateBuilding from "./CreateBuilding";
import CreateUnit from "./CreateUnit";
import { VMoney } from "v-money";
import pdf from "vue-pdf";

export default {
  data() {
    return {
      newDeal: {},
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
      newBuildingDeal: false,
      unitCreation: false,
      uuid: "",
      money: {
        decimal: ".",
        thousands: ",",
        precision: 2,
        masked: false
      },
      overrideDiscount: false,
      manualDiscount: "",
      overridePrice: false,
      manualPrice: "",
      loaded: false,
      pdfLink: "",
      docLinks: [],
      finalAssumptions: "",
      doneFetching: false,
      price: "",
      discount: "",
      perUnitPrice: "",
      unitQuantity: [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    };
  },
  components: {
    vSelect,
    CreateBuilding,
    CreateUnit,
    pdf
  },
  directives: { money: VMoney },
  methods: {
    async listBuildings() {
      if (this.$route.params.mode != "edit") {
        this.buildings = await API.graphql(
          graphqlOperation(listBuildingsCreate, {
            limit: 1000,
            filter: { owner: { eq: this.$store.state.userObject.id } }
          })
        );
        let blankBuilding = {
          id: 0,
          name: "Add Building"
        };
        this.buildings.data.listBuildings.items.unshift(blankBuilding);
        this.addUnitToDeal();
      }
      this.loaded = true;
    },
    async createDeal() {
      if (this.$route.params.mode != "edit") {
          this.$vs.loading({ background: "white" });
          let notificationInput = {};
        this.newDeal.createdDate = moment().format("YYYY.M.DD");
        this.newDeal.owner = this.$store.state.userObject.id;
        this.newDeal.dealBuildingId = this.selectedBuilding.id;
        this.newDeal.userAccess = [];
        let ra = this.rentalAssumptions;
        //this.newDeal.unitQuantity = this.unitQuantity;
        if (typeof ra != "number") {
          //console.log(this.rentalAssumptions);
          ra = ra.replace(/,/g, "");
          ra = parseFloat(ra);
        }
        this.newDeal.rentalAssumptions = ra;
        if (!this.overrideDiscount) {
          let newDiscount = this.discount.replace(/,/g, "");
          newDiscount = parseFloat(newDiscount);
          this.newDeal.discount = newDiscount;
        } else {
          let newDiscount = this.manualDiscount.replace(/,/g, "");
          newDiscount = parseFloat(newDiscount);
          this.newDeal.discount = newDiscount;
        }
        if (!this.overridePrice) {
          let newPrice = this.price.replace(/,/g, "");
          newPrice = parseFloat(newPrice);
          this.newDeal.dollarValues = newPrice;
        } else {
          let newPrice = this.manualPrice.replace(/,/g, "");
          newPrice = parseFloat(newPrice);
          this.newDeal.dollarValues = newPrice;
        }
        this.storagePutOfferingMemorandum();
        this.storagePutOtherDocs();
        const dealContext = await API.graphql(
          graphqlOperation(createDeal, { input: this.newDeal })
        );
        if(this.newDeal.privacy != 'Hidden'){
          notificationInput.notificationDealId = dealContext.data.createDeal.id;
          notificationInput.notificationSenderId = this.$store.state.userObject.id;
          notificationInput.type = 4;
          await API.graphql(graphqlOperation(createNotification, {input: notificationInput}));
        }
          let quantityArray = this.unitQuantity;
        this.selectedUnits.forEach(async function(unit,index){
          unit.unitDealId = dealContext.data.createDeal.id;
          await API.graphql(graphqlOperation(updateUnit, { input: unit }));
          let quantityInput = {};
          quantityInput.unitDealQuantityUnitId = unit.id;
          quantityInput.unitDealQuantityDealId = dealContext.data.createDeal.id;
          quantityInput.quantity = quantityArray[index];
          quantityInput.index = index;
          await API.graphql(graphqlOperation(createUnitDealQuantity, {input: quantityInput}))
        });
          setTimeout(() => {
              this.$vs.loading.close();
              this.$router.push("../../devtools/3/create");
          }, 5000)
      } else {
          this.$vs.loading({ background: "white" });
        let updateInput = {};
        updateInput.id = this.newDeal.id;
        updateInput.title = this.newDeal.title;
        updateInput.buyerRebate = this.newDeal.buyerRebate;
        updateInput.devIncentive = this.newDeal.devIncentive;
        updateInput.dollarValues = this.newDeal.dollarValues;
        updateInput.privacy = this.newDeal.privacy;
        let ra = this.rentalAssumptions;
        if (typeof ra != "number") {
          ////console.log(this.rentalAssumptions);
          ra = ra.replace(/,/g, "");
          ra = parseFloat(ra);
        }
        updateInput.rentalAssumptions = ra;
        this.storagePutOtherDocsAdd();
        this.storagePutOfferingMemorandum();
        if (this.newDeal.offeringMemorandum === undefined)
          updateInput.offeringMemorandum = null;
        else updateInput.offeringMemorandum = this.newDeal.offeringMemorandum;
        //console.log(this.newDeal.offeringMemorandum);
        //console.log(updateInput);
        if (document.getElementById("uploadOtherDocs") != null) {
          updateInput.otherDocs = this.newDeal.otherDocs;
        }
        if (!this.overrideDiscount) {
          let newDiscount = this.discount.replace(/,/g, "");
          newDiscount = parseFloat(newDiscount);
          updateInput.discount = newDiscount;
        } else {
          let newDiscount = this.manualDiscount.replace(/,/g, "");
          newDiscount = parseFloat(newDiscount);
          updateInput.discount = newDiscount;
        }
        if (!this.overridePrice) {
          let newPrice = this.price.replace(/,/g, "");
          newPrice = parseFloat(newPrice);
          updateInput.dollarValues = newPrice;
        } else {
          let newPrice = this.manualPrice.replace(/,/g, "");
          newPrice = parseFloat(newPrice);
          updateInput.dollarValues = newPrice;
        }
        const dealContext = await API.graphql(
          graphqlOperation(updateDeal, { input: updateInput })
        );
        let quantityArray = this.unitQuantity;
        this.selectedUnits.forEach(async function(unit,index) {
          unit.unitDealId = dealContext.data.updateDeal.id;
          // await API.graphql(graphqlOperation(updateUnit, { input: unit }));
            let quantityInput = {};
            quantityInput.unitDealQuantityUnitId = unit.id;
            quantityInput.unitDealQuantityDealId = unit.unitDealId;
            quantityInput.quantity = quantityArray[index];
            quantityInput.index = index;
            console.log(await API.graphql(graphqlOperation(createUnitDealQuantity, {input: quantityInput})));
        });
        this.newDeal.units.items.forEach(async function(unit, index){
            let deleteInput = {};
            deleteInput.id = unit.id;
            await API.graphql(graphqlOperation(deleteUnitDealQuantity, {input: deleteInput}));
          });
       // this.compareUnits();
        //if (this.unitsToDelete.length > 0) {
        //  this.unitsToDelete.forEach(async function(unit) {
        //    unit.unitDealId = null;
       //     await API.graphql(graphqlOperation(updateUnit, { input: unit }));
        //  });
        //}
          setTimeout(() => {
              this.$vs.loading.close();
              this.$router.push("../../devtools/3/update");
              }, 5000)

      }
    },
    addUnitToDeal() {
      //console.log(this.$route.params);
      if (this.$route.params) {
        let params = 0;
        if (
          this.$route.params &&
          this.$route.params.id != "new" &&
          this.$route.params.mode != "edit" &&
          this.$route.params.id.includes("_")
        ) {
          params = this.$route.params.id.split("_");

          this.buildings.data.listBuildings.items.forEach(item => {
            if (item.id == params[0]) {
              this.selectedBuilding = item;
            }
          });
          this.selectedBuilding.units.items.forEach(item => {
            if (item.id == params[1]) {
              this.selectedUnits.push(item);
            }
          });
        }
      }
    },

      dynamicSort(property) {
          var sortOrder = 1;
          if (property[0] === "-") {
              sortOrder = -1;
              property = property.substr(1);
          }
          return function(a, b) {
              /* next line works with strings and numbers,
               * and you may want to customize it to your needs
               */
              var result =
                      a[property] < b[property] ? -1 : a[property] > b[property] ? 1 : 0;
              return result * sortOrder;
          };
      },
    async getEditDeal() {

      if (this.$route.params) {
        if (
          this.$route.params.id != "new" &&
          this.$route.params.mode == "edit" &&
          !this.$route.params.id.includes("_")
        ) {
            this.$vs.loading({ background: "white" });
          let getDealInput = {};
          getDealInput.id = this.$route.params.id;
          ////console.log(getDealInput);
          let response = await API.graphql(
            graphqlOperation(editDeal, { id: this.$route.params.id })
          );
          ////console.log(response);
          this.newDeal = response.data.getDeal;
          //console.log(this.newDeal);
          if (this.newDeal.title == null) this.newDeal.title = "Deal";
          if(this.newDeal.units.items.length > 0){
              //console.log(this.newDeal.units.items);
              this.newDeal.units.items.sort(this.dynamicSort('index'))
              //console.log(this.newDeal.units.items);
              this.newDeal.units.items.forEach((unit,index) => {
                this.unitQuantity[index] = unit.quantity;
                //console.log(this.unitQuantity);
              })
          }
          //console.log(this.unitQuantity);
          this.selectedBuilding = [];
          this.selectedBuilding[0] = {};
          this.selectedBuilding[0].name = this.newDeal.building.name;
          this.selectedBuilding[0].units =
            response.data.getDeal.unitNumbers.items;
          //this.startUnits = response.data.getDeal.unitNumbers.items;
          response.data.getDeal.units.items.forEach((item) => {
              //console.log(item);
              this.selectedUnits.push(item.unit);
          })
            //this.selectedUnits = response.data.getDeal.unitNumbers.items;
          if (response.data.getDeal.discount % 1 == 0)
            this.manualDiscount = response.data.getDeal.discount * 100;
          else this.manualDiscount = response.data.getDeal.discount;
          if (response.data.getDeal.dollarValues % 1 == 0)
            this.manualPrice = response.data.getDeal.dollarValues * 100;
          else this.manualPrice = response.data.getDeal.dollarValues;
          let checkUnitPrice = 0;
          let checkDiscount = 0;
          //response.data.getDeal.units.items.forEach((item) => {
           //   this.unitQuantity.push(item.quantity);
          //})
            let unitQuantity = this.unitQuantity;
          this.selectedUnits.forEach((item,index) => {
              //console.log(item);
              checkUnitPrice += (item.dealPrice * unitQuantity[index]);
              checkDiscount += (item.price - item.dealPrice) * unitQuantity[index];
              //console.log(checkDiscount);
          })
          if(this.newDeal.dollarValues != checkUnitPrice){
          this.overridePrice = true;
          }
          ////console.log(response);
          ////console.log(this.manualDiscount);
          ////console.log("123456");
            //console.log(this.unitQuantity);
          this.loaded = true;
          this.$vs.loading.close();
          //console.log(checkDiscount);
          if(this.newDeal.discount != checkDiscount)
          this.overrideDiscount = true;
          // //console.log(this.newDeal.building.units.items);
          ////console.log(this.startUnits);
          ////console.log("Start Units");
          // //console.log(this.newDeal.offeringMemorandum);
          if (this.newDeal.offeringMemorandum != null) {
            Storage.get(this.newDeal.offeringMemorandum).then(
              result => (this.pdfLink = result)
            );
            ////console.log(this.pdfLink);
            ////console.log("I'm link");
          }
          if (
            this.newDeal.otherDocs != null &&
            this.newDeal.otherDocs.length > 0
          ) {
            let newLinks = [];
            this.newDeal.otherDocs.forEach(function(item) {
              Storage.get(item).then(result => newLinks.push(result));
            });
            ////console.log(newLinks);
            ////console.log("We're new links");
            this.docLinks = newLinks;
          }
          this.doneFetching = true;
          ////console.log(this.newDeal);
          ////console.log(this.selectedBuilding[0]);
          ////console.log("We're here!!!");
          //this.newDeal = await API.graphql(graphqlOperation(getDeal, {input: this.$route.params.id}));
        }
          //this.$vs.loading.close();
      }

    },
    uuidv4() {
      this.uuid = ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c =>
        (
          c ^
          (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))
        ).toString(16)
      );
    },
    storagePutOfferingMemorandum() {
      if (document.getElementById("uploadOfferingMemorandum") != null) {
        const selectedBrochure = document.getElementById(
          "uploadOfferingMemorandum"
        ).files;
        ////console.log(selectedBrochure);
        let uuidBrochureName = this.uuid;
        let buildingOffringMemorandumArray = [];
        selectedBrochure.forEach(function(item) {
          buildingOffringMemorandumArray.push(uuidBrochureName + item.name);
          Storage.put(uuidBrochureName + item.name, item, {
            contentType: item.type
          }).catch(err => console.log(err));
        });
        // //console.log(uuidBrochureName)
        this.newDeal.offeringMemorandum = buildingOffringMemorandumArray[0];
        ////console.log(this.createNewDeal.offeringMemorandum);
        ////console.log(this.createNewDeal);
      }
    },

    storagePutOtherDocs() {
      if (document.getElementById("uploadOtherDocs").files.length > 0) {
        const selectedDocs = document.getElementById("uploadOtherDocs").files;
        let uuidBrochureName = this.uuid;
        let buildingOtherDocsArray = [];
        selectedDocs.forEach(function(item) {
          buildingOtherDocsArray.push(uuidBrochureName + item.name);
          Storage.put(uuidBrochureName + item.name, item, {
            contentType: item.type
          }).catch(err => console.log(err));
        });
        // //console.log(uuidBrochureName)

        this.newDeal.otherDocs = buildingOtherDocsArray;
        ////console.log(this.createNewDeal.buildingOtherDocsArray);
        ////console.log(this.createNewDeal);
      }
    },
    storagePutOtherDocsAdd() {
      if (document.getElementById("uploadOtherDocs").files.length > 0) {
        const selectedDocs = document.getElementById("uploadOtherDocs").files;
        let uuidBrochureName = this.uuid;
        let buildingOtherDocsArray = [];
        selectedDocs.forEach(function(item) {
          buildingOtherDocsArray.push(uuidBrochureName + item.name);
          Storage.put(uuidBrochureName + item.name, item, {
            contentType: item.type
          }).catch(err => console.log(err));
        });
        // //console.log(uuidBrochureName)
        if (this.newDeal.otherDocs == null) this.newDeal.otherDocs = [];
        this.newDeal.otherDocs = this.newDeal.otherDocs.concat(
          buildingOtherDocsArray
        );
        ////console.log(this.createNewDeal.buildingOtherDocsArray);
        ////console.log(this.createNewDeal);
      }
    },
    compareUnits() {
      this.unitsToDelete = this.startUnits.filter(
        x => this.selectedUnits.indexOf(x) === -1
      );
      ////console.log(this.unitsToDelete);
    },

    selectBuilding(value) {
      this.selectedBuilding = value;
      this.newBuildingDeal = true;
      this.unitCreation = true;
        this.$vs.notify({
            color: "success",
            title: "Success",
            text: "Building Added. Next add units for this building deal."
        });
      ////console.log(value);
    },
    addUnit(value) {
      this.selectedUnits.push(value);
      this.newBuildingDeal = false;
      this.unitCreation = false;
      ////console.log(value);
    },
    deleteMemorandum() {
      this.pdfLink = "";
      this.newDeal.offeringMemorandum = null;
      //console.log(this.newDeal);
    },
    deleteDoc(index) {
      this.newDeal.otherDocs.splice(index, 1);
      this.docLinks.splice(index, 1);
    }
  },
  computed: {
      selectedUnitsLength() {
          return this.selectedUnits.length;
      },
    validateForm() {
      return (
        !this.errors.any() &&
        this.selectedBuilding &&
        this.selectedUnits.length > 0 &&
        this.newDeal.privacy
      );
    },
    rentalAssumptions: {
      get: function() {
        let newRental = 0;
        let unitQuantity = this.unitQuantity;
        this.selectedUnits.forEach(function(item,index) {
            ////console.log(item);
            newRental = newRental + (item.rentalAssumptions * unitQuantity[index]);
            ////console.log(newRental);
            ////console.log(newRental);
        });
        return newRental;
      },
      set: function() {}
    }
  },
  watch: {
      loaded: function() {
          ////console.log("I'm watch");
          let newSum = 0;
          //let newPrice = this.manualPrice;
          let checkFetch = this.doneFetching;
          let unitQuantity = this.unitQuantity;
          this.selectedUnits.forEach(function(item,index) {
              ////console.log(item.rentalAssumptions);
              if (item.rentalAssumptions != null) {
                  //console.log(unitQuantity[index]);
                  newSum = newSum + (item.rentalAssumptions * unitQuantity[index]);
                  //console.log(newSum);
                  //if(checkFetch == true) newPrice = newPrice + item.price
                  ////console.log(newSum);
              }
          });
          ////console.log(newSum);
          if (newSum % 1 == 0) this.finalAssumptions = newSum * 100;
          else this.finalAssumptions = newSum;

          let newPrice = 0;
          this.selectedUnits.forEach(function(item,index) {
              ////console.log(item);
              newPrice = newPrice + (item.dealPrice * unitQuantity[index]);
              ////console.log(newPrice);
          });
          ////console.log(newPrice);
          if (newPrice % 1 == 0) this.price = newPrice * 100;
          else this.price = newPrice;
          //this.manualPrice = newPrice;

          let newDiscount = 0;
          this.selectedUnits.forEach(function(item,index) {
              if (item.dealPrice != null) {
                  ////console.log(item);
                  newDiscount = newDiscount + (item.price * unitQuantity[index]);

                  newDiscount = newDiscount - (item.dealPrice * unitQuantity[index]);

                  ////console.log(newDiscount);
              }
          });
          ////console.log(this.discount);
          this.discount = newDiscount.toFixed(2);

          if (this.selectedUnits != null && this.selectedUnits.length > 0) {
              let newPerUnitPrice = 0;
              this.selectedUnits.forEach(function(item, index) {
                  if (item.dealPrice != null) {
                      newPerUnitPrice = newPerUnitPrice + (item.dealPrice * unitQuantity[index]);
                  }
                  ////console.log(newPerUnitPrice);
              });
              if (this.overridePrice == false)
                  this.perUnitPrice = (
                      newPerUnitPrice / this.selectedUnits.length
                  ).toFixed(2);
              if (this.overridePrice == true && typeof this.manualPrice == "string")
                  this.perUnitPrice = (
                      parseFloat(this.manualPrice.replace(/,/g, "")).toFixed(2) /
                      this.selectedUnits.length
                  ).toFixed(2);
              if (this.overridePrice == true && typeof this.manualPrice != "string")
                  this.perUnitPrice = (
                      (parseFloat(this.manualPrice) / 100).toFixed(2) /
                      this.selectedUnits.length
                  ).toFixed(2);
              ////console.log(parseFloat(this.manualPrice));
          }
      },
      selectedUnitsLength: function() {
    this.selectedUnits.sort(this.dynamicSort('nickname'));
},
    selectedUnits: function() {
      ////console.log("I'm watch");
      let newSum = 0;
      //let newPrice = this.manualPrice;
      let checkFetch = this.doneFetching;
      let unitQuantity = this.unitQuantity;
      this.selectedUnits.forEach(function(item,index) {
        ////console.log(item.rentalAssumptions);
        if (item.rentalAssumptions != null) {
            //console.log(unitQuantity[index]);
          newSum = newSum + (item.rentalAssumptions * unitQuantity[index]);
          //console.log(newSum);
          //if(checkFetch == true) newPrice = newPrice + item.price
          ////console.log(newSum);
        }
      });
      ////console.log(newSum);
      if (newSum % 1 == 0) this.finalAssumptions = newSum * 100;
      else this.finalAssumptions = newSum;

      let newPrice = 0;
      this.selectedUnits.forEach(function(item,index) {
        ////console.log(item);
        newPrice = newPrice + (item.dealPrice * unitQuantity[index]);
        ////console.log(newPrice);
      });
      ////console.log(newPrice);
      if (newPrice % 1 == 0) this.price = newPrice * 100;
      else this.price = newPrice;
      //this.manualPrice = newPrice;

      let newDiscount = 0;
      this.selectedUnits.forEach(function(item,index) {
        if (item.dealPrice != null) {
          ////console.log(item);
          newDiscount = newDiscount + (item.price * unitQuantity[index]);

          newDiscount = newDiscount - (item.dealPrice * unitQuantity[index]);

          ////console.log(newDiscount);
        }
      });
      ////console.log(this.discount);
      this.discount = newDiscount.toFixed(2);

      if (this.selectedUnits != null && this.selectedUnits.length > 0) {
        let newPerUnitPrice = 0;
        this.selectedUnits.forEach(function(item, index) {
          if (item.dealPrice != null) {
            newPerUnitPrice = newPerUnitPrice + (item.dealPrice * unitQuantity[index]);
          }
          ////console.log(newPerUnitPrice);
        });
        if (this.overridePrice == false)
          this.perUnitPrice = (
            newPerUnitPrice / this.selectedUnits.length
          ).toFixed(2);
        if (this.overridePrice == true && typeof this.manualPrice == "string")
          this.perUnitPrice = (
            parseFloat(this.manualPrice.replace(/,/g, "")).toFixed(2) /
            this.selectedUnits.length
          ).toFixed(2);
        if (this.overridePrice == true && typeof this.manualPrice != "string")
          this.perUnitPrice = (
            (parseFloat(this.manualPrice) / 100).toFixed(2) /
            this.selectedUnits.length
          ).toFixed(2);
        ////console.log(parseFloat(this.manualPrice));
      }
    },
      unitQuantity: function() {
          //console.log("I'm watch");
          let newSum = 0;
          //let newPrice = this.manualPrice;
          let checkFetch = this.doneFetching;
          let unitQuantity = this.unitQuantity;
          this.selectedUnits.forEach(function(item,index) {
              ////console.log(item.rentalAssumptions);
              if (item.rentalAssumptions != null) {
                  //console.log(unitQuantity[index]);
                  newSum = newSum + (item.rentalAssumptions * unitQuantity[index]);
                  //console.log(newSum);
                  //if(checkFetch == true) newPrice = newPrice + item.price
                  ////console.log(newSum);
              }
          });
          ////console.log(newSum);
          if (newSum % 1 == 0) this.finalAssumptions = newSum * 100;
          else this.finalAssumptions = newSum;

          let newPrice = 0;
          this.selectedUnits.forEach(function(item,index) {
              ////console.log(item);
              newPrice = newPrice + (item.dealPrice * unitQuantity[index]);
              ////console.log(newPrice);
          });
          ////console.log(newPrice);
          if (newPrice % 1 == 0) this.price = newPrice * 100;
          else this.price = newPrice;
          //this.manualPrice = newPrice;

          let newDiscount = 0;
          this.selectedUnits.forEach(function(item,index) {
              if (item.dealPrice != null) {
                  ////console.log(item);
                  newDiscount = newDiscount + (item.price * unitQuantity[index]);

                  newDiscount = newDiscount - (item.dealPrice * unitQuantity[index]);

                  ////console.log(newDiscount);
              }
          });
          ////console.log(this.discount);
          this.discount = newDiscount.toFixed(2);

          if (this.selectedUnits != null && this.selectedUnits.length > 0) {
              let newPerUnitPrice = 0;
              this.selectedUnits.forEach(function(item, index) {
                  if (item.dealPrice != null) {
                      newPerUnitPrice = newPerUnitPrice + (item.dealPrice * unitQuantity[index]);
                  }
                  ////console.log(newPerUnitPrice);
              });
              if (this.overridePrice == false)
                  this.perUnitPrice = (
                      newPerUnitPrice / this.selectedUnits.length
                  ).toFixed(2);
              if (this.overridePrice == true && typeof this.manualPrice == "string")
                  this.perUnitPrice = (
                      parseFloat(this.manualPrice.replace(/,/g, "")).toFixed(2) /
                      this.selectedUnits.length
                  ).toFixed(2);
              if (this.overridePrice == true && typeof this.manualPrice != "string")
                  this.perUnitPrice = (
                      (parseFloat(this.manualPrice) / 100).toFixed(2) /
                      this.selectedUnits.length
                  ).toFixed(2);
              ////console.log(parseFloat(this.manualPrice));
          }
      },
    overridePrice: function() {
      if (this.selectedUnits != null && this.selectedUnits.length > 0) {
        let newPerUnitPrice = 0;
        this.selectedUnits.forEach(function(item) {
          if (item.dealPrice != null) {
            newPerUnitPrice = newPerUnitPrice + item.dealPrice;
              //console.log(newPerUnitPrice);
          }
          //console.log(newPerUnitPrice);
        });
        if (this.overridePrice == false)
          this.perUnitPrice = (
            newPerUnitPrice / this.selectedUnits.length
          ).toFixed(2);
        if (this.overridePrice == true && typeof this.manualPrice == "string")
          this.perUnitPrice = (
            parseFloat(this.manualPrice.replace(/,/g, "")).toFixed(2) /
            this.selectedUnits.length
          ).toFixed(2);
        if (this.overridePrice == true && typeof this.manualPrice != "string")
          this.perUnitPrice = (
            (parseFloat(this.manualPrice) / 100).toFixed(2) /
            this.selectedUnits.length
          ).toFixed(2);
        //console.log(parseFloat(this.manualPrice));
      }
    },
    manualPrice: function() {
      if (this.selectedUnits != null && this.selectedUnits.length > 0) {
        let newPerUnitPrice = 0;
        this.selectedUnits.forEach(function(item) {
          if (item.dealPrice != null) {
            newPerUnitPrice = newPerUnitPrice + item.dealPrice;
          }
          ////console.log(newPerUnitPrice);
        });
        if (this.overridePrice == false)
          this.perUnitPrice = (
            newPerUnitPrice / this.selectedUnits.length
          ).toFixed(2);
        if (this.overridePrice == true && typeof this.manualPrice == "string")
          this.perUnitPrice = (
            parseFloat(this.manualPrice.replace(/,/g, "")).toFixed(2) /
            this.selectedUnits.length
          ).toFixed(2);
        if (this.overridePrice == true && typeof this.manualPrice != "string")
          this.perUnitPrice = (
            (parseFloat(this.manualPrice) / 100).toFixed(2) /
            this.selectedUnits.length
          ).toFixed(2);
        ////console.log(parseFloat(this.manualPrice));
      }
    }
  },
  beforeMount() {
    this.listBuildings();
    this.getEditDeal();
    this.uuidv4();
  }
};
</script>

<style>
  .vs__dropdown-option--highlight{
    background: #49A25A;
  }
.input-wrapper {
  margin-top: 20px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  min-height: 120px;
  position: relative;
}

.create-border {
  border: 1px black solid;
}

.create {
  padding: 25px;
}

.delete-btn {
  top: 0;
  right: 0;
}
.vs-button {
  margin: 10px;
  margin-left: 0;
}
.vs-checkbox {
  margin: 10px;
  margin-left: 0;
}
.custom-label{
  top: -22px;
  left: -7px;
}
</style>
