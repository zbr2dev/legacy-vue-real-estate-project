<template>
    <div class="deal-card" @mouseover="hover = true" @mouseleave="hover = false">
      <div class="card-top relative cursor-pointer" :key="mapUrl">
<!--        -->
        <img :src="mapUrl" alt="" @click="viewDetails(deal.id)" :key="mapUrl" v-if="deal.privacy != 'Public' &&
              !deal.userAccess.includes(this.$store.state.userObject.id) &&
              deal.owner != this.$store.state.userObject.id">
        <img v-else-if="this.titleImage != ''" :src="titleImage" @click="viewDetails(deal.id)">
        <img src="../../../public/unit-2.jpeg" alt="" v-else  @click="viewDetails(deal.id)">
        <vs-icon
            :icon="
          this.$store.state.userObject.favorites.includes(deal.id)
            ? 'favorite'
            : 'favorite_border'
        "
            @click.stop="addToFavorites(deal.id)"
            class="save cursor-pointer"
            color="#fbbf81"
            size="medium"
            v-if="hover || windowWidth < 1025"
        ></vs-icon>
        <span class="privacy absolute private cursor-pointer" @mouseover="privateText = 'REQUEST ACCESS'" @mouseleave="privateText = 'PRIVATE'" @click="popupActive = true" v-if="
            deal.privacy != 'Public' &&
              !deal.userAccess.includes(this.$store.state.userObject.id) &&
              deal.owner != this.$store.state.userObject.id &&
              this.$store.state.userObject.accessRequests != null &&
              !this.$store.state.userObject.accessRequests.includes(deal.id)
          ">{{privateText}}</span>
        <span class="privacy absolute requested" v-if="
            deal.privacy != 'Public' &&
              !deal.userAccess.includes(this.$store.state.userObject.id) &&
              deal.owner != this.$store.state.userObject.id &&
              this.$store.state.userObject.accessRequests != null &&
              this.$store.state.userObject.accessRequests.includes(deal.id)
          ">REQUESTED</span>
        <span class="privacy absolute granted" v-if="deal.userAccess.includes(this.$store.state.userObject.id)">GRANTED</span>
        <span class="privacy absolute granted" v-if="deal.privacy == 'Public'">PUBLIC</span>
        <span class="privacy absolute private cursor-pointer" v-if="deal.privacy == 'Hidden'">HIDDEN</span>
      </div>
      <vs-popup class="agree-popup"  title="Request access" :active.sync="popupActive">
        <p>
          Do you really want to request access to this deal?
        </p>
        <vs-checkbox v-model="agree">I agree</vs-checkbox>
        <vs-button :disabled="!agree" @click="requestAccess(deal.id)" color="primary" type="filled">Request Access</vs-button>
      </vs-popup>
      <div class="card-bottom">
        <div class="title">
          <span v-if="deal.privacy == 'Public' || deal.userAccess.includes(this.$store.state.userObject.id)">{{deal.building.name}}</span>
        </div>
        <div class="location">
          <span class="address">{{deal.building.city}}, {{deal.building.state}}</span>
          <span class="deal-number">CNDS-1301</span>
        </div>
        <vs-divider></vs-divider>
        <div class="deal-info">
          <div class="units">
            <span class="key"># OF UNITS</span>
            <span class="value">{{ unitCount }}</span>
          </div>
          <div class="price">
            <span class="key">PRICE</span>
            <span class="value">{{
          Math.floor(deal.dollarValues).toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
              minimumFractionDigits: 0,
    maximumFractionDigits: 0,
          })
          }}</span>
          </div>
          <div class="savings">
            <span class="key">DEAL SAVINGS</span>
            <span class="value">{{(purchaseDiscount * 100).toFixed(0)}}%</span>
          </div>
        </div>
        <div class="calculations">
          <div class="stripe">
            <span class="key-cap">
              CAP RATE
            </span>
            <span class="key-noi">
              DEAL NOI
            </span>
            <span class="key-roi">
              DEAL ROI
            </span>
            <span class="key-return">
              TOTAL RETURN
          </span>
          </div>
          <div class="values">
            <span v-if="capRate > 0">
             {{ (capRate * 100).toFixed(2) }}%
            </span>
            <span v-else>
             N/A
            </span>
            <span v-if="noi<1000000 && noi>0">
              ${{ (noi / 1000).toFixed(0) }}k
            </span>
            <span v-else-if="noi>=1000000 && noi>0">
              ${{ (noi / 1000000).toFixed(2) }}m
            </span>
            <span v-else>N/A</span>
            <span v-if="(totalReturnOnInvestment / bidAmount) > 0">
              {{((totalReturnOnInvestment / bidAmount) * 100).toFixed(2)}}%
            </span>
            <span v-else>N/A</span>
            <span v-if="totalReturn<1000000 && totalReturn>0">
              {{(totalReturn / 1000).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                })}}k
          </span>
            <span v-else-if="totalReturn>=1000000 && totalReturn>0">
              {{(totalReturn / 1000000).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                })}}m
          </span>
            <span v-else>N/A</span>
          </div>
        </div>
      </div>
    </div>
</template>

<script>
    import { API, graphqlOperation, Storage } from "aws-amplify";
    import {
        createAccessRequest,
        updateUser,
        createNotification
    } from "../../graphql/mutations";
    import {listLeads} from "../../graphql/queries";

    export default {
        data() {
            return {
                hover: false,
                title: {},
                moment: {},
                link: "",
                titleImage: "",
                totalSF: 0,
                from_now: 0,
                activePrompt: false,
                activePrompt2: false,
                rating: 4.7,
                count: 0,
                displayPDF: false,
                image_count: 0,
                images: [],
                title1: 0,
                favorites: [],
                rent: 1,
                investmentType: 1,
                estRent: 0,
                bidAmount: "",
                discount: "5000$",
                dollarValuesInitial: 0,
                localDollarValues: 0,
                downPayment: 100,
                holdPeriod: 30,
                vacancy: 0,
                starStyle: {
                    fullStarColor: "#ed8a19",
                    emptyStarColor: "#737373",
                    starWidth: 15,
                    starHeight: 15
                },
                configCarousel: {
                    main: {
                        slidesToShow: 1,
                        arrows: false,
                        fade: true,
                        lazyLoad: "progressive"
                    },
                    thumbnail: {
                        slidesToShow: 5
                    }
                },
                memorandumLink: "",
                docLinks: [],
                interestRate: 0.0325,
                term: 30,
                months: 60,
                moInterestRate: 0.0027,
                totalDebtService: 0,
                moPayment: 0,
                balanceAfter: 0,
                repairs: 6000,
                management: 18000,
                propertyTax: 100000,
                insurance: 9000,
                repairsFormatted: 0,
                managementFormatted: 0,
                propertyTaxFormatted: 0,
                insuranceFormatted: 0,
                operatingExpenses: 0,
                perMonthRentUnits: 0,
                projectedAppreciation: 5,
                annualAppreciation: 0,
                marketPrice: 0,
                overrideBid: false,
                manualBid: 0,
                bufferInsurance: 0,
                bufferTax: 0,
                bufferManagement: 0,
                bufferRepairs: 0,
                buildingSF: "",
                totalValueSF: 0,
                personalInvestmentTarget: 0,
                customRent: 0,
                customRentFormatted: 0,
                saleSF: "",
                saleTotal: "",
                lastSale: "",
                insuranceFormBuffer: "",
                propertyTaxFormBuffer: "",
                managementFormBuffer: "",
                repairsFormBuffer: "",
                estRentFormatted: "",
                tradedFor: "",
                moment: "",
                estRentBuffer: 0,
                popupActive: false,
                agree: false,
                privateText: 'PRIVATE',
                found: false,
                leadObject: {},
                loaded: false,
                mapUrl: "",
                urlFormed: false,
            };
        },
        name: "dealCard",
        props: {
            deal: {
                type: Object
            }
        },
        methods: {
            formUrl(){
              let buffer_address = this.deal.building.addres;
              let buffer_city = this.deal.building.city;
              let buffer_state = this.deal.building.state;
              buffer_address = buffer_address.replace(/ /g,"+");
                buffer_address = buffer_address.replace(/\./g,"");
                buffer_city = buffer_city.replace(/ /g,"+");
                buffer_state = buffer_state.replace(/ /g,"+");
              // ////console.log(buffer_address);
              // ////console.log(buffer_city);
              // ////console.log(buffer_state);
              this.mapUrl += "https://maps.googleapis.com/maps/api/staticmap?center=";
              this.mapUrl += (buffer_address + ',' + buffer_city + ',' + buffer_state);
              this.mapUrl += "&zoom=14&size=400x400&key=AIzaSyAnWJGsQaK0z0tQyLPKeuWHifPTmhR8zcI";
              this.urlFormed = true;
              // ////console.log(this.mapUrl);
            },
            async checkLeads() {
                let buffer = await API.graphql(
                    graphqlOperation(listLeads, {
                        limit: 1000,
                        filter: {
                            and: [
                                { userId: { eq: this.$store.state.userObject.id } },
                                { dealId: { eq: this.deal.id } },
                            ]
                        }
                    })
                );
                let leadsArray = []
                //////console.log(buffer);
                if(buffer.data.listLeads.items.length > 0){
                    ////////console.log(buffer.data);
                    this.found = true;
                    leadsArray = buffer.data.listLeads.items;
                    //////console.log("LOL WHAT :)))")
                    ////////console.log(this.deal.updatedAt);
                    leadsArray.sort(this.dynamicSort("-createdAt"));
                    ////////console.log(this.leadObject);
                    this.leadObject = leadsArray[0];
                    ////////console.log(this.leadObject);
                    ////////console.log(leadsArray);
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
                var result = 0;
                if (property != "index")
                    result =
                        a[property].toString().toLowerCase() <
                        b[property].toString().toLowerCase()
                            ? -1
                            : a[property].toString().toLowerCase() >
                            b[property].toString().toLowerCase()
                            ? 1
                            : 0;
                else
                    result =
                        a[property] < b[property] ? -1 : a[property] > b[property] ? 1 : 0;
                return result * sortOrder;
            };
        },
            viewDetails(id) {
                this.$router.push("../deal-details/" + id);
            },
            async requestAccess(id) {
                let userName = "";
                if (
                    this.$store.state.userObject.firstName &&
                    this.$store.state.userObject.lastName
                )
                    userName =
                        this.$store.state.userObject.firstName +
                        " " +
                        this.$store.state.userObject.lastName;
                else userName = "John Doe";
                // //////console.log(this.$store.state.userObject.firstName);
                let request = {
                    user: this.$store.state.userObject.id,
                    accessRequestDealId: id,
                    user_name: userName
                };
                let check = await API.graphql(
                    graphqlOperation(createAccessRequest, { input: request })
                );
                let updatedUser = {};
                updatedUser.id = this.$store.state.userObject.id;
                updatedUser.accessRequests = this.$store.state.userObject.accessRequests;
                //this.$store.commit("updateUserAccessRequests", id);
                if (updatedUser.accessRequests == null) updatedUser.accessRequests = [];
                updatedUser.accessRequests.push(id);
                await API.graphql(graphqlOperation(updateUser, { input: updatedUser }));
                this.$vs.notify({
                    color: "success",
                    title: "Access Requested",
                    text: "You have succesfully requested access"
                });
                let notificationInput = {};
                notificationInput.notificationDealId = id;
                notificationInput.notificationSenderId = this.$store.state.userObject.id;
                notificationInput.notificationUserId = this.deal.owner;
                notificationInput.type = 1;
                await API.graphql(
                    graphqlOperation(createNotification, { input: notificationInput })
                );
                this.popupActive = false;
            },
            cl() {
                let sf = 0;
                let mp = 0;
                let imageLinks = [];
                this.estRent = this.deal.rentalAssumptions * 12;
                if (this.deal.rentalAssumptions % 1 == 0)
                    this.estRentFormatted = this.deal.rentalAssumptions * 1200;
                else this.estRentFormatted = this.deal.rentalAssumptions * 12;
                this.deal.units.items.forEach((item, index) => {
                    if(item.unit != undefined){
                        sf = sf + (item.unit.squareFootage * item.quantity);
                        mp = mp + (item.unit.price * item.quantity);
                        //////console.log(mp);
                        //////console.log(item);
                    }
                });
                let dv = this.deal.dollarValues;
                this.dollarValuesInitial = dv.toFixed(2);
                ////////console.log(typeof(this.dollarValuesInitial))
                this.localDollarValues = this.deal.dollarValues / 100000;
                this.totalSF = sf;
                this.marketPrice = mp;
                //////console.log(mp);
                ////////console.log(this.deal.createdDate);
                this.estRent = this.deal.rentalAssumptions * 12;
                if (this.deal.userAccess == null) {
                    this.deal.userAccess = [1];
                }
                if(this.found == true){
                    //////console.log(this.found);
                    //////console.log("HAHAHAHHAHA WTF");
                    //////console.log(this.leadObject);
                    this.propertyTax = this.leadObject.propertyTax;
                    this.repairs = this.leadObject.repairs;
                    this.insurance = this.leadObject.insurance;
                    this.management = this.leadObject.management;
                    //////console.log("LOLOLOLOLOLOLOLOLOLOLOLOLOLOLOLO")
                    this.downPayment = this.leadObject.downPayment;
                    this.localDollarValues = this.leadObject.purchasePrice;
                    this.investmentType = this.leadObject.investmentType;
                    // this.holdPeriod = this.leadObject.holdPeriod;
                    //this.overrideBid = this.leadObject.manualBid;
                    // //this.manualBid = this.leadObject.offerAmount;
                    this.vacancy = this.leadObject.vacancy;
                    this.personalInvestmentTarget = this.leadObject.investmentTarget;
                    if(this.leadObject.customRent != null && this.investmentType == 1){
                        this.rent = 3;
                        this.customRent = this.leadObject.customRent;
                        //     //if(this.leadObject.customRent % 1 == 0 || (this.leadObject.customRent * 10) % 1 == 0){
                        //    //     this.customRentFormatted = this.leadObject.customRent * 100
                        //    // } else this.customRentFormatted = this.leadObject.customRent;
                    }
                    if(this.leadObject.manualBid == true){
                        this.overrideBid = true;
                        this.manualBid = this.leadObject.bidAmount;
                        //////console.log(this.manualBid);
                    }

                }
                if(this.insurance % 1 == 0 || (this.insurance * 10) % 1 == 0){
                    this.insuranceFormatted = this.insurance * 100;
                } else  this.insuranceFormatted = this.insurance;
                if(this.propertyTax % 1 == 0 || (this.propertyTax * 10) % 1 == 0) {
                    this.propertyTaxFormatted = this.propertyTax * 100;
                } else this.propertyTaxFormatted = this.propertyTax;
                if(this.managementFormatted % 1 == 0 || (this.managementFormatted * 10) % 1 == 0) {
                    this.managementFormatted = this.management * 100;
                } else this.managementFormatted = this.management;
                if(this.repairsFormatted % 1 == 0 || (this.repairsFormatted * 10) % 1 == 0) {
                    this.repairsFormatted = this.repairs * 100;
                } else this.repairsFormatted = this.repairs;
                ////////console.log(this.deal);
                ////////console.log("I'm deal");
                this.loaded = true;
            },
        follow() {
            this.checkLeads().then(() => {this.cl(); return 0;});
            this.formUrl();
        },
            async addToFavorites(id) {
                let currentFavorites = this.$store.state.userObject;
                if (currentFavorites.favorites == null) currentFavorites.favorites = [];
                let updateFavorites = {
                    id: this.$store.state.currentUserID,
                    favorites: [...currentFavorites.favorites]
                };
                if (updateFavorites.favorites.includes(id) === false) {
                    updateFavorites.favorites.push(id);
                    this.$store.commit("updateUserFav", id);
                    await API.graphql(
                        graphqlOperation(updateUser, { input: updateFavorites })
                    );
                    let discountedPrice = this.$store.state.favoritesDealPrice + this.deal.dollarValues;
                    let marketPriceModify = this.$store.state.favoritesMarketPrice + (this.marketPrice);
                    let favoritesQuantity = this.$store.state.favoritesUnitQuantity  + this.unitCount;
                    let squareFootageModify = this.$store.state.favoritesSquareFootage + this.totalSF;
                    this.$store.commit('setFavoritesDealPrice', discountedPrice);
                    this.$store.commit('setFavoritesMarketPrice', marketPriceModify);
                    this.$store.commit('setFavoritesQuantity', favoritesQuantity);
                    this.$store.commit('setFavoritesSquareFootage', squareFootageModify);
                    let lineChartAppreciationAddToGraph = [];
                    for(let i=0;i<this.pMonths;i++){
                        ////////console.log(this.marketPrice);
                        lineChartAppreciationAddToGraph.push(Math.floor((this.marketPrice * (Math.pow((1+ (this.projectedAppreciation / 100)), ((i+1) / 12)))) - this.marketPrice))
                        // //////console.log(lineChartAppreciation);
                        if(i == this.pMonths - 1){
                            let appreciationArray = this.$store.state.lineDataAppreciation;
                            appreciationArray = appreciationArray.map((a, i) => {a + lineChartAppreciationAddToGraph[i]});
                            this.$store.commit('setLineDataAppreciation', [0]);
                            this.$store.commit('setLineDataAppreciation', appreciationArray);
                        }
                    }


                    //this.$store.commit('setLineDataAppreciation', [0]);
                    //console.log(this.$store.state.lineDataAppreciation);
                    //console.log(this.$store.state);
                    //this.$store.commit('setLineDataAppreciation', appreciationArray);
                    //console.log(this.$store.state.lineDataAppreciation);
                } else {
                    updateFavorites.favorites = updateFavorites.favorites.filter(
                        item => item !== id
                    );
                    this.$store.commit("deleteUserFav", id);
                    let lineChartAppreciation = [];
                    for(let i=0;i<this.pMonths;i++){
                        ////////console.log(this.marketPrice);
                        lineChartAppreciation.push(-Math.floor((this.marketPrice * (Math.pow((1+ (this.projectedAppreciation / 100)), ((i+1) / 12)))) - this.marketPrice))
                        // //////console.log(lineChartAppreciation);
                    }
                    //////////console.log(this.lineChart.appreciation);
                    this.$emit('appreciation',lineChartAppreciation);
                    let lineChartNoi = [];
                    lineChartNoi[0] = this.noi / 12;
                    let counter = 1;
                    for(let i=1;i<this.pMonths;i++){
                        lineChartNoi.push(Math.floor((this.noi / 12) + lineChartNoi[i-1]));
                        // console.log(lineChartNoi);
                        counter++;
                        if(counter == this.pMonths - 1){
                            for(let j=0;j<this.pMonths;j++){
                                lineChartNoi[j] = 0 - lineChartNoi[j];
                                console.log(j);
                                console.log(this.pMonths);
                                if(j == this.pMonths - 1){
                                    this.$emit('noi',lineChartNoi);
                                    console.log("dss");
                                }
                                // console.log(lineChartNoi);
                            }
                        }
                    }

                    ////console.log(lineChartNoi)
                    this.$emit('discount',-this.deal.discount);
                    let discountedPrice = this.$store.state.favoritesDealPrice - this.deal.dollarValues;
                    let marketPriceModify = this.$store.state.favoritesMarketPrice - (this.marketPrice);
                    let favoritesQuantity = this.$store.state.favoritesUnitQuantity  - this.unitCount;
                    let squareFootageModify = this.$store.state.favoritesSquareFootage - this.totalSF;
                    this.$store.commit('setFavoritesDealPrice', discountedPrice);
                    this.$store.commit('setFavoritesMarketPrice', marketPriceModify);
                    this.$store.commit('setFavoritesQuantity', favoritesQuantity);
                    this.$store.commit('setFavoritesSquareFootage', squareFootageModify);
                    // let returnParent = -(this.allAppreciation + this.allCashFlow);
                    // this.$emit('totalReturn', returnParent);
                    this.$emit("unFav");

                    await API.graphql(
                        graphqlOperation(updateUser, { input: updateFavorites })
                    );
                }
            },
            findImage() {
                // if (
                //     this.deal.unitNumbers != null &&
                //     this.deal.unitNumbers.items.length > 0
                // ) {
                //     let dealImages = this.deal.unitNumbers.items;
                //     ////////console.log(dealImages);
                //     for (let i = 0; i < dealImages.length; i++) {
                //         if (dealImages[i].images.length > 0) {
                //             Storage.get(dealImages[i].images[0]).then(result => {
                //                 this.titleImage = result;
                //                 ////////console.log(this.titleImage);
                //             });
                //         }
                //     }
                // }
                if(this.deal.building.images != null && this.deal.building.images.length > 0){
                    Storage.get(this.deal.building.images[0]).then(result => {
                        this.titleImage = result;
                        ////console.log(result);
                    })
                }
            },
            graphValuesNoi() {
                let lineChartNoi = [];
                lineChartNoi[0] = this.noi / 12;
                for(let i=1;i<this.pMonths;i++){
                    lineChartNoi.push(Math.floor((this.noi / 12) + lineChartNoi[i-1]));
                }
                this.$emit('noi',lineChartNoi);
                ////console.log(lineChartNoi)
                return lineChartNoi;
            },
            graphValuesDiscount() {
                this.$emit('discount',this.deal.discount);
                return this.deal.discount;
            },
            graphValuesAppreciation() {
                let lineChartAppreciation = [];
                for(let i=0;i<this.pMonths;i++){
                    ////////console.log(this.marketPrice);
                    lineChartAppreciation.push(Math.floor((this.marketPrice * (Math.pow((1+ (this.projectedAppreciation / 100)), ((i+1) / 12)))) - this.marketPrice))
                    // //////console.log(lineChartAppreciation);
                }
                //////////console.log(this.lineChart.appreciation);
                this.$emit('appreciation',lineChartAppreciation);
                // let appreciationArray = this.$store.state.lineDataAppreciation;
                // appreciationArray = appreciationArray.map((a, i) => a + lineChartAppreciation[i]);
                // this.$store.commit('setLineDataAppreciation', this.appreciationArray);
                //this.$store.commit('setDoughnutDataAppreciation', this.appreciationArray[59]);
                return lineChartAppreciation;
            }
        },
        computed: {

        windowWidth() {
            ////console.log(this.$store.state.windowWidth);
            return this.$store.state.windowWidth;
        },
            totalReturn() {
                return (
                    this.deal.dollarValues *
                    Math.pow(1 + this.projectedAppreciation / 100, this.holdPeriod))
            },
            loanAmount() {
                ////////console.log((this.deal.dollarValues - this.bidAmount).toLocaleString("en-US", {style: "currency", currency: "USD"}));
                return (this.deal.dollarValues - this.bidAmount).toFixed(2);
            },
            loanTerm() {
                ////////console.log(this.term * 12);
                return this.term * 12;
            },
            pMonths() {
                ////////console.log(this.holdPeriod * 12);
                return this.holdPeriod * 12;
            },
            monthlyRate() {
                ////////console.log(this.interestRate / 12);
                return this.interestRate / 12;
            },
            debtService() {
                ////////console.log(this.loanAmount * ((this.monthlyRate * Math.pow((1 + this.monthlyRate), this.loanTerm)) / ((Math.pow((1 + this.monthlyRate), this.loanTerm) - 1) * this.pMonths)))
                return (
                    this.loanAmount *
                    ((this.monthlyRate * Math.pow(1 + this.monthlyRate, this.loanTerm)) /
                        (Math.pow(1 + this.monthlyRate, this.loanTerm) - 1)) *
                    this.pMonths
                );
            },
            monthlyPayment() {
                ////////console.log(this.loanAmount * ((this.monthlyRate * (1 + this.monthlyRate) * this.pMonths) / (((1 + this.monthlyRate) * this.pMonths) - 1)));
                return (
                    this.loanAmount *
                    ((this.monthlyRate * (1 + this.monthlyRate) * this.pMonths) /
                        ((1 + this.monthlyRate) * this.pMonths - 1))
                );
            },
            balanceAfterN() {
                ////////console.log(this.loanAmount * (Math.pow((1 + this.loanAmount), this.loanTerm) - ((Math.pow((1 + this.monthlyRate), this.pMonths)) / ((Math.pow((1 + this.monthlyRate), this.loanTerm)) - 1))))
                return (
                    (this.loanAmount *
                        (Math.pow(1 + this.monthlyRate, this.loanTerm) -
                            Math.pow(1 + this.monthlyRate, this.pMonths))) /
                    (Math.pow(1 + this.monthlyRate, this.loanTerm) - 1)
                );
            },
            mortgage() {
                return this.monthlyPayment * 12;
            },
            totalOperatingExpenses() {
                if (this.investmentType === 1)
                    return (
                        this.mortgage +
                        this.repairs +
                        this.management +
                        this.propertyTax +
                        this.insurance
                    );
                else
                    return (
                        this.mortgage +
                        this.repairs +
                        this.management +
                        this.propertyTax +
                        this.insurance
                    );
            },
            rentalIncome() {
                if (this.rent != 3) {
                    if (this.expectedRent != this.deal.rentalAssumptions)
                        if (this.investmentType === 1) return this.expectedRent;
                        else return 0;
                    else {
                        if (this.investmentType === 1)
                            return this.deal.rentalAssumptions * 12;
                        else return 0;
                    }
                } else {
                    if (this.investmentType === 1) return this.customRentFormatted * 12;
                    else return 0;
                }
            },
            noi() {
                // //////console.log(this.rentalIncome);
                //  //////console.log(this.totalOperatingExpenses);
                return this.rentalIncome - this.totalOperatingExpenses;
            },
            capRate() {
                let capParent = (this.noi + this.mortgage) / this.deal.dollarValues
                this.$emit('capRate', capParent)
                return (this.noi + this.mortgage) / this.deal.dollarValues;
            },
            purchaseDiscount() {
                return this.deal.discount / this.marketPrice;
            },
            moRentUnit() {
                return this.rentalIncome / (this.unitCount) / 12;
            },
            rentPerSF() {
                ////////console.log(this.moRentUnit);
                ////////console.log(this.totalSF / (this.unitCount))
                return (
                    this.moRentUnit / (this.totalSF / (this.unitCount))
                );
            },
            salePerSF() {
                return this.salePrice / this.totalSF;
            },
            purchaseSF() {
                return this.deal.dollarValues / this.totalSF;
            },
            salePrice() {
                return (
                    this.marketPrice *
                    Math.pow(1 + this.projectedAppreciation / 100, this.holdPeriod)
                );
            },
            futureCapRate() {
                return (this.noi + this.mortgage) / this.salePrice;
            },
            yearCashFlow() {
                return this.noi;
            },
            allCashFlow() {
            ////console.log(this.holdPeriod);
                return this.noi * this.holdPeriod;
            },
            allAppreciation() {
                return this.salePrice - this.deal.dollarValues;
            },
            yearAppreciation() {
                return this.allAppreciation / this.holdPeriod;
            },
            totalReturnOnInvestment() {
                let returnParent = this.allAppreciation + this.allCashFlow;
                this.$emit('totalReturn', returnParent);
                return this.allAppreciation + this.allCashFlow;
            },
            totalReturnWithPrincipal() {
                return this.totalReturnOnInvestment + this.bidAmount;
            },
            cashInvested() {
                return this.bidAmount;
            },
            gainOnSale() {
                return this.totalReturnOnInvestment;
            },
            yield() {
                return this.gainOnSale / this.cashInvested;
            },
            totalAnnualizedIncome() {
                return (
                    Math.pow(
                        this.totalReturnOnInvestment / this.bidAmount,
                        1 / (this.pMonths / 12)
                    ) - 1
                );
            },
            totalReturnIncomeWithoutNoi() {
                return this.rentalIncome * this.holdPeriod;
            },
            totalReturnPercentage() {
                return this.gainOnSale / this.bidAmount;
            },
            totalAnnualizedReturn() {
                return (
                    Math.pow(
                        this.totalReturnWithPrincipal / this.bidAmount,
                        1 / (this.pMonths / 12)
                    ) - 1
                );
            },
            expectedRent() {
                if (this.vacancy != 0)
                    return this.estRent - this.estRent * (this.vacancy / 100);
                else return this.estRent * 1;
            },
            rentPerSfPerYear() {
                return this.rentalIncome / this.totalSF;
            },
            chartAppreciation() {
                return (this.marketPrice * (Math.pow((1+ (this.projectedAppreciation / 100)), (this.pMonths / 12)))) - this.marketPrice;
            },
            unitCount() {
                let counter = 0;
                this.deal.units.items.forEach( (unit) => {
                    counter += unit.quantity;
                })
                ////////console.log(counter);
                return counter;
            }
        },
        watch: {
            loaded: function() {
              if(this.loaded == true){

                  this.graphValuesDiscount();
                  this.graphValuesAppreciation();
                  this.graphValuesNoi();
              }
            },
            customRent: function() {
                ////////console.log(this.customRent);
                let buffer = this.customRent;
                buffer = buffer.replace(/,/g, "");
                buffer = buffer.replace(/\$/g, "");
                buffer = parseFloat(buffer);
                this.customRentFormatted = buffer;
                ////////console.log(buffer);
            },
            downPayment: function() {
                this.deal.dollarValues = this.localDollarValues * 100000;
                this.bidAmount = (this.deal.dollarValues * this.downPayment) / 100;
                if (this.downPayment < 20) {
                    this.downPayment = 20;
                    //this.manualBid = this.deal.dollarValues * (this.downPayment / 100);
                }
                if (this.downPayment > 100) {
                    this.downPayment = 100;
                }
            },
            localDollarValues: function() {
                this.deal.dollarValues = this.localDollarValues * 100000;
                this.bidAmount = (this.deal.dollarValues * this.downPayment) / 100;
            },
            overrideBid: function() {
                if (this.overrideBid === true)
                    this.manualBid = (this.deal.dollarValues * this.downPayment) / 100;
            },
            manualBid: function() {
                this.deal.dollarValues = this.dollarValuesInitial;
                this.downPayment = (this.manualBid / this.deal.dollarValues) * 100;
                this.bidAmount = this.manualBid;
                if (this.manualBid < this.dollarValuesInitial * 0.2) {
                    this.manualBid = this.dollarValuesInitial * 0.2;
                }
                if (
                    this.manualBid > this.dollarValuesInitial &&
                    this.manualBid < this.dollarValuesInitial * 2
                ) {
                    this.localDollarValues = this.manualBid / 100000;
                    this.downPayment = 100;
                }
                if (this.manualBid >= this.dollarValuesInitial * 2) {
                    this.manualBid = this.dollarValuesInitial * 2;
                    this.localDollarValues = (this.dollarValuesInitial * 2) / 100000;
                    this.deal.dollarValues = this.dollarValuesInitial * 2;
                    this.downPayment = 100;
                }
                this.bidAmount = this.manualBid;
            },
            totalSF: function() {
                this.buildingSF = this.totalSF;
            },
            investmentType: function() {
                if (this.investmentType === 2) this.rent = 1;
            },
            bidAmount: function() {
                this.loanAmount;
                this.loanTerm;
                this.pMonths;
                this.monthlyRate;
                this.debtService;
                this.monthlyPayment;
                this.balanceAfterN;
            }
        },
        beforeMount() {
            this.follow();
            this.findImage();
        },
    };
</script>

<style lang="scss" scoped>
  .test-bg{
    background-color: #f6f6f6;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
  }
  .deal-card{
    width: 18%;
    color: #818386;
    background-color: #FFFFFF;
    border-radius: 15px;
    overflow: hidden;
    margin-bottom: 20px;
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    @media(max-width: 1700px){
      width: 21%;
    }
    @media(max-width: 1520px){
      width: 23%;
    }
    @media(max-width: 1430px){
      width: 25%;
      margin-left: 1%;
    }
    @media(max-width: 1320px){
      width: 30%;
      margin-left: 2%;
    }
    @media(max-width: 1110px){
      width: 32%;
      margin-left: 1%;
    }
    @media(max-width: 1050px){
      width: 40%;
      margin-left: unset;
    }
    @media(max-width: 850px){
      width: 45%;
    }
    @media(max-width: 740px){
      width: 48%;
    }
    @media(max-width: 645px){
      width: 70%;
    }
    @media(max-width: 480px){
      width: 85%;
    }
    @media(max-width: 360px){
      width: 90%;
    }
    @media(max-width: 340px){
      width: 100%;
    }
      .card-top{
        img{
          width: 100%;
          height: auto;
        }
        .privacy{
          display: inline-block;
          top: 5%;
          left: 4%;
          width: 25%;
          min-width: 80px;
          padding: 3px 7px;
          font-size: 10px;
          color: #FFFFFF;
          z-index: 1000;
        }
        .private{
          background-color: #2f302f;
        }
        .requested{
          background-color: #8a8a8a;
        }
        .granted{
          background-color: #00a651;
        }
      }
      .card-bottom{
        display: flex;
        flex-direction: column;
        .title{
          margin-top: 10px;
          width: 92%;
          align-self: center;
          span{
            text-transform: uppercase;
            font-size: 18px;
          }
        }
        .location{
          margin-bottom: 10px;
          display: flex;
          width: 92%;
          justify-content: space-between;
          align-items: center;
          align-self: center;

          .address{
            font-size: 18px;
          }
          .deal-number{
            width: 25%;
            font-size: 12px;
            text-transform: uppercase;
          }
        }
        .vs-divider{
          margin: 5px 0;
        }
        .deal-info{
          margin-top: 5px;
          margin-bottom: 10px;
          display: flex;
          justify-content: center;
          div{
            width: 23%;
            display: flex;
            flex-direction: column;
            justify-content: space-around;
            align-items: flex-start;

            .key{
              font-size: 8px;
            }
            .value{
              font-size: 18px;
            }
          }
          .price{
            width: 46%;
          }
          .savings{
            .value{
              color: #00a651;
            }
          }
        }
        .calculations{
          .stripe{
            display: flex;
            justify-content: center;
            background-color: #f7f7f7;
            span{
              font-size: 8px;
              width: 23%;
            }
          }
          .values{
            margin-top: 5px;
            margin-bottom: 5px;
            display: flex;
            justify-content: center;
            span{
              width: 23%;
            }
          }
        }
      }
  }
  .save {
    position: absolute;
    right: 2%;
    top: 2%;
    z-index: 1;
  }
</style>
