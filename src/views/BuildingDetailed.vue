<template>
  <div class="flex flex-wrap">
    <div class="w-full flex flex-col items-center desc mb-4">
      <span class="font-bold">New Construction</span>

      <h1 class="text-center">{{building.name}}</h1>
      <span>Downtown</span>
      <span>100 units</span>

      <span>200,000 sf in total</span>
      <span class="font-light">10% Cap Rate, $100k+ /mo Rental</span>
    </div>
    <div class="flex w-full flex-wrap">
      <div class="building-hidden-info w-1/2 flex justify-center flex-col items-start">
        <!--<span>{{building.community.name}}</span>-->
        <span><span class="font-bold">City: </span>{{building.city.name}}</span>
        <span><span class="font-bold">Address: </span>{{building.addres}}</span>
        <span><span class="font-bold">State: </span>{{building.state}}</span>
        <span><span class="font-bold">ZIP: </span>{{building.zip}}</span>
        <span><span class="font-bold">Year Built: </span>{{building.yearBuilt}}</span>
        <span><span class="font-bold">Floors: </span>{{building.floors}} floors</span>
        <span><span class="font-bold">Price Range: </span>{{min_price.toLocaleString("en-US", {style: "currency", currency: "USD"})}} - {{max_price.toLocaleString("en-US", {style: "currency", currency: "USD"})}}</span>
        <span><span class="font-bold">Total units: </span>{{building.units.items.length}} </span>
        <span><span class="fon-bold"> </span> </span>
        <span><span class="font-bold">Building site plan: </span> </span>
        <span><span class="font-bold">Marketing collateral: </span> </span>
        <span><span class="font-bold">Offering memorandum: </span> </span>
        <span><span class="font-bold">Condo dues: </span> </span>
        <div class="flex w-full">
        <div class="card w-5/12 ml-0">
          <div class="card-wrapper">
            <span>Estimated rental income in this building</span>
            <span class="value">$2.20 per sf Condos.com</span>
            <span class="value">$2.25 seller estimate</span>
          </div>

        </div>
        <div class="card w-5/12 ml-0">
          <div class="card-wrapper">
            <span>Estimated rental income in this building</span>
            <span class="value">$2.20 per sf Condos.com</span>
            <span class="value">$2.25 seller estimate</span>
          </div>

        </div>
        </div>
      </div>

      <div class="building-info w-1/2 flex flex-wrap">
        <div class="location-info w-full flex flex-col justify-center items-center">
          <agile :key="this.building.images.length" :nav-buttons="false" :autoplay-speed="3000" :speed="2500" :slides-to-show="this.building.images.length" fade pause-on-hover pause-on-dots-hover autoplay>
            <div class="slide" v-for="item in this.building.images">
              <img :src="item" class="unit-picture">
            </div>
          </agile>
          <agile :key="this.building.videos.length" :nav-buttons="false" :autoplay-speed="3000" :speed="2500" :slides-to-show="this.building.videos.length" fade pause-on-hover pause-on-dots-hover autoplay>
            <div class="slide" v-for="item in this.building.videos">
              <iframe :src="item" class="unit-picture"></iframe>
            </div>
          </agile>
        </div>

      </div>
      <div class="w-1/2">
        <span> </span>
      </div>
      <div class="building-desc w-1/2 flex flex-col">
        <p>Description: </p>
        <p>{{building.description}}</p>
        <div class="card w-full ml-0">
          <div class="card-wrapper">
            <p class="font-bold">Exclusive broker</p>
            <p class="font-bold">Prefered mortgage partner</p>
          </div>

        </div>

      </div>

    </div>
    <div class="ml-0 mr-0 contact-us card w-full flex-col">
      <p>Condos.com Incentive</p>
      <p>CONTACT US TO LEARN MORE</p>
    </div>
    <div class="deal-units w-full flex flex-wrap justify-around mt-4 mb-4">
      <h2 class="w-full text-center mb-4">My Deals In This Building</h2>
      <div class="unit-card">
        <div class="unit-info">
          <img src="../../public/heart.svg" class="save">
          <img src="../../public/unit.jpg" class="unit-picture">
        </div>
        <div class="unit-stats flex flex-wrap">
          <div class="w-1/2 stat flex flex-col">
            <span>Current Rent</span>
            <span>$1.563</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Cap Rate</span>
            <span>3.62%</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Total Return</span>
            <span>$48,067 <span>/5 Yr</span></span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Neigbourhood</span>
            <star-rating :rating='rating'  :star-style="starStyle" :is-indicator-active="false"  class="star-rating"></star-rating>
          </div>
          <div class="w-full stat address">
            <span>522 Laurel Mist Ct</span>
            <span>West Columbia, SC 29170</span>
          </div>
        </div>
      </div>
      <div class="unit-card">
        <div class="unit-info">
          <img src="../../public/heart.svg" class="save">
          <img src="../../public/unit.jpg" class="unit-picture">
        </div>
        <div class="unit-stats flex flex-wrap">
          <div class="w-1/2 stat flex flex-col">
            <span>Current Rent</span>
            <span>$1.563</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Cap Rate</span>
            <span>3.62%</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Total Return</span>
            <span>$48,067 <span>/5 Yr</span></span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Neigbourhood</span>
            <star-rating :rating='rating'  :star-style="starStyle" :is-indicator-active="false" ></star-rating>
          </div>
          <div class="w-full stat address">
            <span>522 Laurel Mist Ct</span>
            <span>West Columbia, SC 29170</span>
          </div>
        </div>
      </div>
      <div class="unit-card">
        <div class="unit-info">
          <img src="../../public/heart.svg" class="save">
          <img src="../../public/unit.jpg" class="unit-picture">
        </div>
        <div class="unit-stats flex flex-wrap">
          <div class="w-1/2 stat flex flex-col">
            <span>Current Rent</span>
            <span>$1.563</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Cap Rate</span>
            <span>3.62%</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Total Return</span>
            <span>$48,067 <span>/5 Yr</span></span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Neigbourhood</span>
            <star-rating :rating='rating'  :star-style="starStyle" :is-indicator-active="false" ></star-rating>
          </div>
          <div class="w-full stat address">
            <span>522 Laurel Mist Ct</span>
            <span>West Columbia, SC 29170</span>
          </div>
        </div>
      </div>
      <div class="unit-card">
        <div class="unit-info">
          <img src="../../public/heart.svg" class="save">
          <img src="../../public/unit.jpg" class="unit-picture">
        </div>
        <div class="unit-stats flex flex-wrap">
          <div class="w-1/2 stat flex flex-col">
            <span>Current Rent</span>
            <span>$1.563</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Cap Rate</span>
            <span>3.62%</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Total Return</span>
            <span>$48,067 <span>/5 Yr</span></span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Neigbourhood</span>
            <star-rating :rating='rating'  :star-style="starStyle" :is-indicator-active="false" ></star-rating>
          </div>
          <div class="w-full stat address">
            <span>522 Laurel Mist Ct</span>
            <span>West Columbia, SC 29170</span>
          </div>
        </div>
      </div>
    </div>
    <div class="deal-units w-full flex flex-wrap justify-around mt-4 mb-4">
      <h2 class="w-full text-center mb-4">My Units In This Building</h2>
      <div class="unit-card">
        <div class="unit-info">
          <img src="../../public/heart.svg" class="save">
          <img src="../../public/unit.jpg" class="unit-picture">
        </div>
        <div class="unit-stats flex flex-wrap">
          <div class="w-1/2 stat flex flex-col">
            <span>Current Rent</span>
            <span>$1.563</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Cap Rate</span>
            <span>3.62%</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Total Return</span>
            <span>$48,067 <span>/5 Yr</span></span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Neigbourhood</span>
            <star-rating :rating='rating'  :star-style="starStyle" :is-indicator-active="false"  class="star-rating"></star-rating>
          </div>
          <div class="w-full stat address">
            <span>522 Laurel Mist Ct</span>
            <span>West Columbia, SC 29170</span>
          </div>
        </div>
      </div>
      <div class="unit-card">
        <div class="unit-info">
          <img src="../../public/heart.svg" class="save">
          <img src="../../public/unit.jpg" class="unit-picture">
        </div>
        <div class="unit-stats flex flex-wrap">
          <div class="w-1/2 stat flex flex-col">
            <span>Current Rent</span>
            <span>$1.563</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Cap Rate</span>
            <span>3.62%</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Total Return</span>
            <span>$48,067 <span>/5 Yr</span></span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Neigbourhood</span>
            <star-rating :rating='rating'  :star-style="starStyle" :is-indicator-active="false" ></star-rating>
          </div>
          <div class="w-full stat address">
            <span>522 Laurel Mist Ct</span>
            <span>West Columbia, SC 29170</span>
          </div>
        </div>
      </div>
      <div class="unit-card">
        <div class="unit-info">
          <img src="../../public/heart.svg" class="save">
          <img src="../../public/unit.jpg" class="unit-picture">
        </div>
        <div class="unit-stats flex flex-wrap">
          <div class="w-1/2 stat flex flex-col">
            <span>Current Rent</span>
            <span>$1.563</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Cap Rate</span>
            <span>3.62%</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Total Return</span>
            <span>$48,067 <span>/5 Yr</span></span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Neigbourhood</span>
            <star-rating :rating='rating'  :star-style="starStyle" :is-indicator-active="false" ></star-rating>
          </div>
          <div class="w-full stat address">
            <span>522 Laurel Mist Ct</span>
            <span>West Columbia, SC 29170</span>
          </div>
        </div>
      </div>
      <div class="unit-card">
        <div class="unit-info">
          <img src="../../public/heart.svg" class="save">
          <img src="../../public/unit.jpg" class="unit-picture">
        </div>
        <div class="unit-stats flex flex-wrap">
          <div class="w-1/2 stat flex flex-col">
            <span>Current Rent</span>
            <span>$1.563</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Cap Rate</span>
            <span>3.62%</span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Total Return</span>
            <span>$48,067 <span>/5 Yr</span></span>
          </div>
          <div class="w-1/2 stat flex flex-col">
            <span>Neigbourhood</span>
            <star-rating :rating='rating'  :star-style="starStyle" :is-indicator-active="false" ></star-rating>
          </div>
          <div class="w-full stat address">
            <span>522 Laurel Mist Ct</span>
            <span>West Columbia, SC 29170</span>
          </div>
        </div>
      </div>
    </div>


    <div class="about-section w-full">
      <div class="about-unit w-full">
        <div class="section-header w-full flex justify-center">About the Building</div>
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
    import {getBuilding, getUnit} from "../graphql/queries";
    import {API, graphqlOperation, Storage} from "aws-amplify";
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
                loaded: false,
                building: {},
                activePrompt: false,
                activePrompt2: false,
                max_price: 0,
                min_price: 1000000,
                rating: 4.7,
                count: 0,
                discount: "5000$",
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
            unitCount() {
                for(var i = 0; i < this.test_unit.buildingName.unitCount.length; ++i){
                    this.count++;
                }
            },
            async getBuilding() {
                this.building = await API.graphql(graphqlOperation(getBuilding, {id: this.$route.params.id}));
                this.building = this.building.data.getBuilding;
                console.log(this.building);
                let images = this.building.images;
                let imageLinks = [];
                if(images != null) {
                    images.forEach(function (item, index) {
                        Storage.get(item)
                            .then(result => {
                                imageLinks.push(result)
                            })
                    })
                }
                this.building.images = imageLinks;
                let videos = this.building.videos;
                let videoLinks = [];
                if(videos != null) {
                    videos.forEach(function (item, index) {
                        Storage.get(item)
                            .then(result => {
                                videoLinks.push(result)
                            })
                    })
                }
                this.building.videos = videoLinks;
                let min = this.min_price;
                let max = this.max_price;
                this.building.units.items.forEach(function (item,index) {
                    if(item.price < min){
                        min = item.price;
                    }
                    if(item.price > max){
                        max = item.price;
                    }
                    console.log(min);
                    console.log(max);
                })
                this.min_price = min;
                this.max_price = max;
                console.log(this.building);
                this.query_loaded = true;
                this.images_loaded = true;

            },
        },
        created() {
            this.unitCount();
            this.getBuilding().then(data => {this.loaded = false; this.loaded=true;})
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
</style>
