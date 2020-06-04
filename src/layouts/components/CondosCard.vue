<template>
  <vx-card actionable no-shadow class="card-alignment flex-grow" style="">
    <router-link :to="link">
    <div class="flex flex-col items-end justify-between h-full">
      <div class="h-1/3" style="height: 33%;">
        <span class="">{{from_now}}</span>
      </div>
      <div class="card-info-container">
        <span v-if="unit.name != null || unit.nickname != null" class="ml-4 font-bold">Pre-Construction</span>
        <h1 v-if="unit.name != null" class="name">{{ unit.name }}</h1>
        <h1 v-if="unit.nickname != null" class="name">{{ unit.nickname }}</h1>
        <h1 v-if="unit.name == null && unit.nickname == null" class="name">Deal</h1>
        <div v-if="unit.nickname != null" class="rates">
          <div>10% Cap Rate, </div>
          <div>$100k+ /mo Rental</div>
          <div>{{unit.squareFootage}} m2</div>
        </div>
        <div v-if="unit.name != null" class="rates">
          <div v-if="unit.units.items != null">{{unit.units.items.length}} units in building</div>
          <div>$100k+ /mo Rental</div>
        </div>
        <div v-if="unit.name == null && unit.nickname == null " class="rates">
          <div>{{unit.unitNumbers.items.length}} unit deal</div>
          <div v-if="unit.developer != null">{{unit.developer.name}}</div>
        </div>
      </div>
    </div>
    </router-link>
  </vx-card>
</template>

<script>
  import moment from 'moment'
    export default {
        data() {
            return {
                from_now: {},
                moment: {},
                link: "",
            }
        },
        name: "card",
        props: {
          unit: Object,
        },
        methods: {
            calculateDiff() {
                this.moment = moment().format("YYYY.M.DD");
                this.moment = this.moment.split('.').map(Number)
                console.log(123);
                console.log(this.unit)
                console.log(this.unit.createdDate);
                if(this.unit.createdDate != null) { this.unit.createdDate = this.unit.createdDate.split('.').map(Number);}
                this.from_now = moment(this.unit.createdDate).diff(moment(this.moment))

                this.from_now = Math.round(-this.from_now / 86400000);
                if (this.from_now == 0) {
                    this.from_now = "Today"
                }
                else {
                    this.from_now == 1 ? this.from_now = this.from_now + " day ago" : this.from_now = this.from_now + " days ago"
                }
            },
            seeType() {
                console.log(this.unit.name);
               if(this.unit.name == null && this.unit.nickname != null) {
                 this.link = '../unit-details/' + this.unit.id;
               } else if(this.unit.name != null){
                   this.link = '../building-details/' + this.unit.id;
               } else {
                   this.link = '../deal-details/' + this.unit.id;
               }
               console.log(this.link);
           },
        },
        created() {
            this.calculateDiff();
            this.seeType();
        }
    }
</script>

<style>
  .vx-card{
    border-radius: 15px;
    height: 364px;
    width:23%;
    background-color: #e6e6e6;
    margin-top: 20px;
    cursor: pointer;
  }
  .vx-card__collapsible-content{
    height: 100%;
  }
  .vx-card__body{
    height: 100%;
  }
  .vx-card .card-info-container{
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    font-size: 14px;
    color: #707070;
    text-align: end;
  }
  .vx-card a{
    color: #707070;
  }
  .name{
    text-align: end;
    font-size: 31px;
    color: #fbbf81;
    width: 100%;
  }

  .card-alignment {
    margin-right: 1.5%;
    margin-top: 1.5%;
  }

  @media(max-width:1200px){
    .vx-card{
      width: 30%;
    }
    .name{
      width: 100%;
    }
  }
  @media(max-width: 800px){
    .vx-card {
      width: 48%;
    }
    .name{
      width: 80%;
    }
  }
  @media(max-width: 602px){
    .vx-card{
      width: 100%;
    }
    .name{
      width: 100%;
    }
  }
</style>
