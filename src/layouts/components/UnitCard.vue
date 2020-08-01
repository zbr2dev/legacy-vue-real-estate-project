<template>
  <div class="tabbed-card">
    <div class="tabbed-card-header" v-if="view == false || titleImage == ''">
      <div class="text-uppercase fs-1 text-semilight">Unit Description</div>
      <div class="fs-1 text-white mt-05">{{unit.description}}
      </div>
    </div>
    <div class="tabbed-card-header img-header" v-else>
      <img :src="titleImage">
    </div>
    <div class="tabbed-card-controls d-flex justify-between">
      <div class="text-uppercase fs-1 cursor-pointer" :class="lowerPart == 1 ? 'text-white' : 'text-light'" @click="lowerPart = 1">Financials</div>
      <div class="text-uppercase fs-1 cursor-pointer" :class="lowerPart == 2 ? 'text-white' : 'text-light'" @click="lowerPart = 2">Amenities</div>
      <div class="text-uppercase fs-1 cursor-pointer" :class="lowerPart == 3 ? 'text-white' : 'text-light'" @click="lowerPart = 3" v-if="unit.marketingCollateral != null && unit.marketingCollateral != ''">Documents</div>
    </div>
    <div class="tabbed-card-body financials" v-if="lowerPart == 1">
      <div class="w-100 d-flex justify-between">
        <div>
          <div class="text-uppercase fs-085 text-white">Unit #</div>
          <div class="text-uppercase fs-15 text-white fw-600">{{unit.unitNumber}}</div>
        </div>
        <div style="width: 40%">
          <div class="text-uppercase fs-125 text-white fw-600">{{unit.squareFootage}} Sq. ft.</div>
          <div class="fs-125 text-white fw-600">{{unit.bed}}bd {{unit.bath}}ba</div>
        </div>
      </div>
      <div class="w-100 d-flex justify-between mt-05">
        <div style="width: 40%">
          <div class="text-uppercase fs-085 text-white fw-600">Unit Count</div>
          <div class="text-uppercase fs-15 text-white fw-600">{{quantity}}</div>
        </div>
        <div style="width: 40%">
          <div class="text-uppercase fs-085 text-white fw-600">Purchase price</div>
          <div class="text-uppercase fs-15 text-white fw-600">{{unit.dealPrice.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:0})}}</div>
        </div>
      </div>
      <div class="w-100 d-flex justify-between mt-05">
        <div>
          <div class="text-uppercase fs-085 text-white fw-600">Rental income</div>
          <div class="text-uppercase fs-15 text-white fw-600">{{unit.rentalAssumptions.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:0})}}/mo</div>
        </div>
        <div style="width: 40%">
          <div class="text-uppercase fs-085 text-white fw-600">Exit Sale Price</div>
          <div class="text-uppercase fs-15 text-white fw-600">$3,180,068</div>
        </div>
      </div>
    </div>
    <div class="tabbed-card-body amenities" v-if="lowerPart == 2">
      <div class="w-100 d-flex flex-col justify-between">
        <p v-for="amenity in unit.amenities" class="text-uppercase fs-125 text-white fw-600 mt-2 mb-2">{{amenity}}</p>
      </div>
    </div>
    <div class="tabbed-card-body docs" v-if="lowerPart == 3">
      <div class="d-flex mtop-1" v-if="unit.marketingCollateral != null && unit.marketingCollateral != ''">
        <div style="width: 24px; height: 24px"><vs-icon
            :icon="(view != true) ? 'lock' : 'picture_as_pdf'"
            class="w-full h-full"
            color="primary"
            size="small"
        ></vs-icon></div>
        <div class="fs-125 text-white cursor-pointer" style="margin-left: 8px;" @click="viewPDF(collateralLink)" v-if="view == true">Collateral Brochure</div>
        <div class="fs-125 text-white cursor-pointer" style="margin-left: 8px;" v-else>Collateral Brochure</div>
      </div>
    </div>
  </div>
</template>

<script>
    import { Storage } from "aws-amplify";

    export default {
        data() {
            return {
                titleImage: "",
                lowerPart: 1,
                collateralLink: "",
            };
        },
        name: "unitCard",
        props: {
            unit: {
                type: Object,
            },
            view: Boolean,
            quantity: Number,
        },
        methods: {
            viewDetails(id) {
                this.$router.push("../unit-details/" + id);
            },
            findImage() {
                if (
                    (this.unit.images != null || this.unit.images != []) &&
                    this.unit.images.length > 0
                ) {
                    let imageKey = this.unit.images[0];
                    Storage.get(imageKey).then(result => {
                        this.titleImage = result;
                    });
                }
                let buffer = "";
                Storage.get(this.unit.marketingCollateral).then(result => {
                    this.collateralLink = result;
                })
            },
            viewPDF(link){
                window.open(link);
            },
        },
        beforeMount() {
            this.findImage();
        }
    };
</script>

<style>
  .tabbed-card {
    width: 26%;
    border-radius: 12px;
    height: 488px;
    max-width: 330px;

    margin-right: 0.5%;
    margin-bottom: 10px;
  }
  .tabbed-card:nth-of-type(1){
    margin-left: 0;
  }
  .tabbed-card-header {
    background: #23577C;
    padding: 1em;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
    height: 40%;
  }
  .img-header{
    padding: 0 !important;
    overflow: hidden;
  }
  .img-header img{
    max-width: 100%;
    height: auto;
  }
  .tabbed-card-controls {
    background: #1E4E6D;
    padding: 0.5em 1em;
    height: 7%;
  }

  .tabbed-card-body {
    background: #3579B2;
    padding: 1em;
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
    height: 53%;
  }
  .financials{
    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }
  .amenities{
    overflow-y: scroll;
  }
  .amenities::-webkit-scrollbar{
    width: 3px;
  }

  .amenities::-webkit-scrollbar-track-piece{
    background-color: #FFF;
  }

  .amenities::-webkit-scrollbar-thumb{
    background-color: #CBCBCB;
    outline: 1px solid #FFF;
    outline-offset: -1px;
    border: .1px solid #B7B7B7;
  }

  .amenities::-webkit-scrollbar-thumb:hover{
    background-color: #909090;
  }
</style>
