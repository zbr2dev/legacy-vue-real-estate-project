<template>
  <div>
    <h1 style="color: #707070;">Create a card</h1>
    <div class="flex justify-between flex-wrap">
      <vs-input
          class="w-full lg:w-2/5 m-3 ml-0"
          color="#707070"
          label="Appartment name"
          name="middle_name"
          placeholder="Enter your appartment name"
          v-model="item.buildingName"/>
      <vs-input
          class="w-full lg:w-2/5 m-3 ml-0"
          color="#707070"
          label="Appartment Status"
          name="status"
          placeholder="Enter status of appartment"
          v-model="item.status"/>
      <vs-input
          class="w-full lg:w-2/5 m-3 ml-0"
          color="#707070"
          label="Cap Rate"
          name="capRate"
          placeholder="Enter cap rate"
          v-model="item.capRate"/>
      <vs-input
          class="w-full lg:w-2/5 m-3 ml-0"
          color="#707070"
          label="Monthly rental"
          name="middle_name"
          placeholder="Enter monthly rental price"
          v-model="item.rental"/>
    </div>
    <div class="w-full flex justify-center my-4">
      <vs-button class="float-right rounded-full sign-in-button" color="#fbbf81" size="large">Save</vs-button>
    </div>
    <h1 style="color: #707070;">Card Preview</h1>
    <div class="flex flex-wrap justify-between">
      <condos-card-preview-big :item="item" class="card-alignment"></condos-card-preview-big>
      <condos-card-preview :item="item" class="card-alignment small-cards flex-grow "
                           v-for="smthn in items"></condos-card-preview>
      <condos-card-preview-big :item="item" class="w-full card-alignment"></condos-card-preview-big>
    </div>

  </div>
</template>

<style lang="scss">
  app {
    background-color: #FFFFFF !important;
  }

  body {
    background-color: #FFFFFF !important;
  }

  .tab-nav a {
    margin-right: 3.7rem;
    color: #707070;
  }

  .tab-nav a:hover {
    color: #fbbf81;
  }

  .sort span {
    margin-left: 1rem;
  }

  .section-header {
    font-size: 30px;
  }

  input {
    background-color: #f0f0f0;
    border: none !important;
    border-radius: 9999px;
  }

  .vs-input--label {
    font-size: 15px;
  }

  .vs-con-input {
    margin-top: 5px;
  }

  .card-alignment {
    margin-right: 1.5%;
    margin-top: 1.5%;
  }

</style>

<script>

    import CondosCardPreview from "../layouts/components/CondosCardPreview.vue";
    import CondosCardPreviewBig from "../layouts/components/CondosCardPreviewBig.vue";

    export default {
        data() {
            return {
                items: [1, 2, 3, 4, 5, 6, 7],
                favorites: [1, 2, 3, 4],
                myDeals: [1, 2, 3, 4],
                collapseDeals: true,
                activeItem: true,
                collapseFav: true,
                activeSort: 1,
                buildingName: "Sunny Hills",
                myBuildings: "Wonderland Hive",
                favBuilding: "Downtown Brickell",
                item: {buildingName: "Downtown Brickell", status: "Pre-Construction", capRate: "10%", rental: "$100k+"}
            };
        },
        components: {
            CondosCardPreview, CondosCardPreviewBig,
        }
    };
</script>
