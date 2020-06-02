<template>
  <div class="flex flex-wrap" v-if="query_loaded">
    <div class="flex w-full flex-wrap">
     <div class="w-1/2 flex flex-col">
       <agile :key="this.unit.images.length" v-if="this.unit.images" :nav-buttons="false" :autoplay-speed="3000" :speed="2500" :slides-to-show="this.unit.images.length" fade pause-on-hover pause-on-dots-hover autoplay>
         <div v-for="item in this.unit.images" :key="item" class="slide">
           <img :src="item" class="unit-picture">
         </div>
       </agile>
       <agile :key="this.unit.videos.length" v-if="this.unit.videos" :nav-buttons="false" :autoplay-speed="3000" :speed="2500" :slides-to-show="this.unit.videos.length" fade pause-on-hover pause-on-dots-hover autoplay>
         <div v-for="item in this.unit.videos" :key="item" class="slide">
           <iframe :src="item" class="unit-picture"></iframe>
         </div>
       </agile>
       <pdf src="../../public/sample.pdf"></pdf>
     </div>
      <div class="w-1/2 flex justify-center flex-col items-start">
      <div class="building-hidden-info w-full flex flex-col items-start">
        <div v-if="this.unit.privacy == 'Public' || this.unit.userAccess.includes(this.$store.state.userObject.id) || this.unit.owner == this.$store.state.userObject.id" class="building-hidden-info flex justify-center flex-col items-start">
          <span><span class="font-bold">Unit plan type / Building line: </span> </span>
          <span><span class="font-bold">Community: </span> </span>
          <span><span class="font-bold">Building Name: </span>{{this.unit.buildingName.name}} </span>
          <span><span class="font-bold">Address: </span> {{this.unit.address}}</span>
        </div>
        <span><span class="font-bold">Bed: </span> {{this.unit.bed}}</span>
        <span><span class="font-bold">Bath: </span>{{this.unit.bath}} </span>
        <span><span class="font-bold">Square footage: </span>{{this.unit.squareFootage}} </span>
        <span><span class="font-bold">Views: </span> </span>
        <span><span class="font-bold">Decrption: </span>{{this.unit.description}} </span>
        <span><span class="font-bold">Offering Memorandum: </span> </span>
        <!--<div><span class="font-bold">Amenities: </span><ul><li v-for="item in this.unit.ameinties.items">{{item.name}} </li></ul></div>-->
      </div>

        <div class="flex justify-center w-full"><vs-button @click="$router.push(link)" v-if="this.unit.privacy == 'Public' || this.unit.userAccess.includes(this.$store.state.userObject.id) || this.unit.owner == this.$store.state.userObject.id" class="self-center">Add unit to a deal / Create deal</vs-button>
        <vs-button v-else-if="!this.unit.userAccess.includes(this.$store.state.userObject.id)" class="self-center" @click="requestAccess()">Request Access</vs-button></div>
      </div>
      <div class="building-info w-1/2 flex flex-wrap">
        <div class="location-info w-full flex flex-col justify-center items-center">
        </div>

      </div>

    </div>



    <div class="about-section w-full">
      <div class="about-unit w-full">
        <div class="section-header w-full flex justify-center">About the Unit</div>
        <div class="about flex justify-center">
          <div class="characteristics w-7/12 flex flex-col">
            <div class="header w-full">
              <span class="header">Property Characteristiscs</span>
              <span class="view">View Details</span>
            </div>
            <div class="flex">
              <div class="buttons flex flex-col w-1/3">
                <vs-button  color="#fbbf81" class="float-right options-btn w-4/5">Open House</vs-button>
                <vs-button  color="#fbbf81" class="float-right options-btn w-11/12">Inspection Contingency</vs-button>
                <vs-button  color="#fbbf81" class="float-right options-btn w-4/5">Roofstock Exclusive</vs-button>
                <vs-button  color="#fbbf81" class="float-right options-btn w-10/12">Roofstock Guarantee</vs-button>
              </div>
              <div class="desc w-2/3">
                <p>Open House</p>
                <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. At corporis impedit laudantium libero minima quis quo. Animi deserunt, dolor dolorem facilis maxime minima minus, nihil omnis quibusdam quisquam, sed temporibus!</span>
                <ul>
                  <li><span class="li-desc">Access of newest listings: </span>
                    <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium delectus deleniti dolore hic ipsum itaque laborum minus, molestiae nisi porro ratione, reprehenderit rerum saepe sed sint soluta unde veniam voluptatem!</span></li>
                  <li><span class="li-desc">Engage sooner with sellers: </span>
                    <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet asperiores dignissimos expedita natus nostrum omnis quasi vel, voluptates! Architecto, cumque dicta doloribus magnam mollitia nemo quidem quod quos rem saepe.</span></li>
                  <li><span class="li-desc">Tip - Make your bid more competitive: </span>
                    <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda consequatur dicta dolore eligendi enim, explicabo facere impedit ipsam, iure laborum officia omnis quaerat quisquam sed suscipit tempore ullam velit voluptatem!</span></li>
                </ul>
              </div>
            </div>
          </div>
          <div class="management flex flex-col w-4/12 items-center">
            <span class="header w-full">Property Management</span>
            <div class="explain-card-wrapper">
              <div class="explain-card">
                <p>Why choose?</p>
                <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus animi aperiam dicta dolorum esse, exercitationem fuga illo inventore ipsa nihil nisi odio odit pariatur perferendis, quam quasi soluta, suscipit veniam?</span>
              </div>
            </div>
            <vs-button  type="border" color="#fbbf81" class="float-right options-btn w-1/2">View Options</vs-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
    import StarRating from 'vue-dynamic-star-rating'
    import { VueAgile } from 'vue-agile'
    import vSelect from 'vue-select'
    import {listDeals, getUnit} from "../graphql/queries";
    import {createAccessRequest} from "../graphql/mutations"
    import { API, graphqlOperation, Storage } from 'aws-amplify'
    import pdf from 'vue-pdf'
    export default {
        data() {
            return {
                test_unit: {
                    buildingName: {
                        name: "Downtown Brickell",
                        address: "20 W 34th St",
                        city: "New York",
                        unitCount: [1,2,3,4,5,6,7,8],
                    },
                    bed: 5,
                    bath: 2,
                    squareFootage: 125,
                    priceSF: 120000.99,
                    description: "Studio appartment on the top floor in Downtown",

                },
                activePrompt: false,
                activePrompt2: false,
                rating: 4.7,
                count: 0,
                link: "",
                discount: "5000$",
                unit: {
                    images: false,
                    videos: false,
                },
                query_loaded: false,
                images_loaded: false,
                starStyle: {
                    fullStarColor: '#ed8a19',
                    emptyStarColor: '#737373',
                    starWidth: 15,
                    starHeight: 15,
                }
            }
        },
        components: {
            StarRating,
            agile: VueAgile,
            vSelect,
        },
        methods: {
            async getUnits() {
                this.unit = await API.graphql(graphqlOperation(getUnit, {id: this.$route.params.id}));
                this.unit = this.unit.data.getUnit;
                this.link = '../create-deal/' + this.unit.buildingName.id + '_' + this.unit.id
                console.log(this.link)
                if(this.unit.userAccess==null) this.unit.userAccess = [];
                console.log(this.unit);
                let images = this.unit.images;
                let imageLinks = [];
                if(images != null) {
                    images.forEach(function (item, index) {
                        Storage.get(item)
                            .then(result => {
                                imageLinks.push(result)
                            })
                    })
                }
                this.unit.images = imageLinks;
                let videos = this.unit.videos;
                let videoLinks = [];
                if(videos != null) {
                    videos.forEach(function (item, index) {
                        Storage.get(item)
                            .then(result => {
                                videoLinks.push(result)
                            })
                    })
                }
                this.unit.videos = videoLinks;
                console.log(this.unit);
                this.query_loaded = true;
                this.images_loaded = true;
            },
            async requestAccess(){
                let request = {
                    user: this.$store.state.userObject.id,
                    accessRequestUnitId: this.$route.params.id,
                }
                await API.graphql(graphqlOperation(createAccessRequest,{input: request}));
            }
        },
        created() {
            this.getUnits();
            this.console.log("Hi!");
        }
    }
</script>

<style>
  .card{
    margin: 2%;
    margin-left: 3%;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: center;
    background: #FFEAD2;
    border-radius: 20px;
    height: 150px;

  }
  .rental {
    background: #FBBF81;
    height: fit-content;
  }
  .per-sf {
    height: fit-content;
  }
  .per-sf:hover{
    background: #FBBF81;
  }
  .rental p{
    padding: 25px;
    font-size: 15px;
  }
  .per-sf p{
    padding: 25px;
    font-size: 15px;
  }
  .adjust{
    padding: 1rem;
  }
  .bid-subtotal{
    padding: 1rem;
  }
  .bid-subtotal .calculated{
    margin: 20px;
  }
  .left-btn{
    border-radius: 9999px;
  }
  .right-btn{

    border-radius: 9999px;
  }
  .unit-info{
    position: relative;
  }
  .unit-picture{
    width: 300px;
    height: 200px;
    overflow: hidden;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
  }
  .unit-stats{
    width: 300px;
    margin-top: -7px;
  }
  .save{
    position: absolute;
    right: 2%;
    top: 2%;
  }
  .stat{
    height: 50px;
    justify-content: space-evenly;
    border: 0.5px solid lightgray;
  }

  .stat span{
    margin-left: 5px;
  }

  .stat star-rating{
    margin-left: 5px;
  }
  .card-wrapper{
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .card-wrapper .value{
    font-weight: 700;

  }
  .address{
    display: flex;
    flex-direction: column;
    justify-conent: space-evenly;
    text-align: center;
    border-bottom-left-radius: 5px;
    border-bottom-right-radius: 5px;
  }

  .about-section{
    margin-top: 30px;
    margin-bottom: 50px;
  }

  .section-header{
    font-size: 35px;
  }

  .header{
    font-size: 20px;
  }
  .characteristics{
    margin-top: 20px;
  }
  .characteristics .view{
    font-size: 12px;
    margin-bottom: 3px;
    margin-left: 15px;
    color: #9D97E0;
    cursor: pointer;
  }

  .view:hover{
    color: #fbbf81 !important;
  }

  .management{
    margin-top: 20px;
    border-left: 1px solid #E6E6E6;
  }
  .management .header{
    margin-left: 20px;
    align-self: baseline;
  }
  .explain-card-wrapper{
    margin-left:20px;
    margin-top: 15px;
    background: #F1F1FE;
    border-radius: 7px;
  }
  .explain-card{
    display: flex;
    flex-direction: column;
    margin: 15px;
  }
  .explain-card p{
    margin-bottom: 5px;
  }
  .explain-card span{
    margin-bottom: 2px;
  }
  .options-btn{
    color: #837CD0;
    margin-top: 15px;
  }
  .desc ul li{
    margin-bottom: 10px;
    margin-top: 10px;
    margin-left: 14px;
    margin-right: 8px;
  }
  .desc ul li::before{
    content: "\2022";
    color: #F5BF81;
    font-weight: 1000;
    display: inline-block;
    width: 1em;
    margin-left: -1em;
  }
  .li-desc{
    font-weight: 700;
  }
  .buttons .vs-button{
    margin: 20px 0;
    color: white;
  }
  .desc p{
    margin-top: 15px;
    margin-bottom: 10px;
    font-weight: 500;
    font-size: 16px;
  }
  .management .options-btn{
    margin-left: 20px;
  }
  .star-rating{
    margin-left: 5px;
  }
  .agile{
    width: 400px;
  }
  .agile .unit-picture{
    width: 400px;
    height: 300px;
  }
  .agile__dots {
    bottom: 10px;
    flex-direction: column;
    right: 10px;
    position: absolute;
  }

  .agile__dot {
    margin: 5px 0;
  }
  .agile .unit-picture{
    border-radius: 5px;
  }

  .agile__dot button {
    background-color: transparent;
    border: 1px solid #000;
    cursor: pointer;
    display: block;
    height: 10px;
    font-size: 0;
    line-height: 0;
    margin: 0;
    padding: 0;
    transition-duration: .3s;
    width: 10px;
  }

  .agile__dot--current button, .agile__dot:hover button {
    background-color: #fff;
  }

  .assumption-input{
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 15px;
  }
  .contact-us{
    margin-left: 2%;
  }
</style>





