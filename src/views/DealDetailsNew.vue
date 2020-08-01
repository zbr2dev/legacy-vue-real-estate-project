<template>
  <div class="ph-2 pv-1">
    <div class="section-intro br-12 d-flex justify-between flex-wrap">
      <div class="deal-financials">
        <div class="text-ultralight fs-125 fw-500">Deal Title</div>
        <div class="text-dark fs-2 fw-600 lh-1 mt-025 mb-075">{{deal.title}}</div>
      </div>
      <div class="location mt-05">
        <div class="text-semilight text-uppercase fs-075 fw-500">Location</div>
        <div class="text-semidark fs-15 fw-600" v-if="hasAccess">{{deal.building.addres}}</div>
        <div class="text-semidark fw-500">{{deal.building.city}}, {{deal.building.state}} {{deal.building.zip}}</div>
      </div>
      <div class="deal-summary mt-05">
        <div class="text-semilight text-uppercase fs-075 fw-500">Deal Summary</div>
        <div class="text-semidark fs-15 fw-600">{{totalSF}} <span class="text-light">sq ft</span></div>
        <div class="text-semidark fs-15 fw-600">{{unitCount}} <span class="text-light">units</span></div>
        <div class="text-semidark fs-15 fw-600">Rentals <span class="text-light">Yes</span></div>
      </div>
      <div class="deal-number mt-05 d-flex flex-column align-end">
        <div class="text-semilight text-uppercase fs-075 fw-500">Deal ID</div>
        <div class="text-semidark fs-15 fw-600 text-uppercase">CNDS-{{deal.id.substring(30)}}</div>
        <div @click="addToFavorites(deal.id)" class="text-semidark fw-500 mt-05 cursor-pointer" v-if="
                      !this.$store.state.userObject.favorites.includes(deal.id)
                    ">Add to favorites
        </div>
        <div @click="addToFavorites(deal.id)" class="text-semidark fw-500 mt-05 cursor-pointer" v-else>Remove from
          favorites
        </div>
        <button :disabled="true" @click="popupActive = true" class="btn mt-075 text-semidark" v-if="(this.$store.state.userObject.accessRequests.includes(this.$route.params.id) && this.deal.userAccess.includes(this.$store.state.userObject.id))"
                v-text="(this.$store.state.userObject.accessRequests.includes(this.$route.params.id) && this.deal.userAccess.includes(this.$store.state.userObject.id)) ? 'Access Granted' : ''"></button>
        <button v-else :disabled="
              this.$store.state.userObject.accessRequests != null &&
                this.$store.state.userObject.accessRequests.includes(
                  this.$route.params.id
                )
            " @click="popupActive = true" class="btn mt-075 text-semidark"
                v-text="(this.$store.state.userObject.accessRequests != null && this.$store.state.userObject.accessRequests.includes(this.$route.params.id)) ? 'Access Pending' : 'Request Access'"></button>
      </div>
    </div>
    <div class="section-map-and-cards br-12 d-flex justify-between mtop-1 flex-wrap">
      <div class="map">
        <img :key="mapUrl" :src="mapUrl" class="map-img" v-if="!hasAccess || (hasAccess && buildingImage == '')">
        <img :src="buildingImage" class="building-img" v-else>
      </div>
      <div class="card">
        <div class="title text-ultralight fs-125 fw-500">Deal Financials</div>
        <div class="w-100 d-flex justify-between mtop-1">
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Deal Asking Price</div>
            <div class="fs-2 fw-600 text-semidark">{{Math.floor(dollarValuesInitial).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0, maximumFractionDigits:0})}}</div>
          </div>
          <div class="w-49 d-flex flex-column align-end">
            <div class="text-semilight fs-125">{{totalSF}} sq ft</div>
            <div class="text-semilight fs-125">{{Math.round(dollarValuesInitial/totalSF).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0, maximumFractionDigits:0})}} / sq ft
            </div>
          </div>
        </div>
        <div class="card-divider mtop-1 mbottom-1"></div>
        <div class="d-flex justify-between">
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Market Price</div>
            <div class="fs-175 fw-600 text-semidark">{{Math.round(marketPrice).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0, maximumFractionDigits:0})}}
            </div>
          </div>
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Deal Discount</div>
            <div class="fs-175 fw-500 text-green">{{Math.round(offerDiscountPercentage * 100)}}%</div>
          </div>
        </div>
        <div class="text-uppercase fs-085 fw-500 text-semilight mt-075">Down Payment</div>
        <div class="fs-175 fw-600 text-semidark">{{Math.round(bidAmount).toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: 0, maximumFractionDigits:0})}}
        </div>
        <vs-slider :max="100" :min="20" text-fixed="%" v-model="downPayment"></vs-slider>
        <div class="text-uppercase fs-085 fw-500 text-light mt-075">Adjust Offer Amount</div>
        <vs-slider :max="Math.round((dollarValuesInitial * 1.5) / 100000)"
                   :min="Math.round((dollarValuesInitial * 0.5) / 100000)"
                   text-fixed="00000"
                   v-model="localDollarValues"></vs-slider>
        <div class="w-100 d-flex justify-between mtop-1">
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Offer Amount</div>
            <div class="fs-2 fw-600 text-semidark">{{Math.round(localDollarValues * 100000).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0, maximumFractionDigits:0})}}
            </div>
          </div>
          <div class="w-49 d-flex flex-column align-end">
            <div class="text-semilight fs-1 text-uppercase">Offer $ / sq ft</div>
            <div class="text-semilight fs-125 mt-025">{{Math.round(purchaseSF).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0, maximumFractionDigits:0})}} / sq ft
            </div>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="title text-ultralight fs-125 fw-500">Investment Returns</div>
        <div class="text-uppercase fs-085 fw-500 text-semilight mtop-1">Holding period</div>
        <div class="w-100 d-flex justify-between holding-period">
          <button :class="holdPeriod == 5 ? 'active' : ''" @click="holdPeriod = 5" class="btn mt-075 text-semidark">5
            Yrs
          </button>
          <button :class="holdPeriod == 10 ? 'active' : ''" @click="holdPeriod = 10" class="btn mt-075 text-semidark">10
            Yrs
          </button>
          <button :class="holdPeriod == 20 ? 'active' : ''" @click="holdPeriod = 20" class="btn mt-075 text-semidark">20
            Yrs
          </button>
          <button :class="holdPeriod == 30 ? 'active' : ''" @click="holdPeriod = 30" class="btn mt-075 text-semidark">30
            Yrs
          </button>
        </div>
        <div class="text-uppercase fs-085 fw-500 text-semilight mtop-1">Investment Type</div>
        <div class="w-100 d-flex justify-between investment-type">
          <button class="btn mt-075 text-semidark active text-uppercase fw-600">Appreciation</button>
          <button :class="investmentType == 1 ? 'active' : ''"
                  @click="investmentType == 1 ? disableRental() : enableRental()"
                  class="btn mt-075 text-semidark text-uppercase fw-600">+ Rental
          </button>
        </div>
        <div class="w-100 d-flex justify-between" style="margin-top: 1.5em">
          <div class="border-bottom w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">{{holdPeriod}}Yr sale price</div>
            <div class="fs-2 fw-600 text-semidark ">{{Math.round(salePrice).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0, maximumFractionDigits:0})}}
            </div>
          </div>
          <div class="border-bottom w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Annual Appreciation</div>
            <vs-input class="fs-2 fw-600 text-semidark w-full border-none" v-model="projectedAppreciation"></vs-input>
<!--            <div class="fs-2 fw-600 text-semidark">5%</div>-->
          </div>
        </div>
        <div class="w-100 d-flex justify-between mtop-1">
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Deal noi</div>
            <div class="fs-2 fw-600 text-semidark">{{Math.round(noi).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0, maximumFractionDigits:0})}}
            </div>
          </div>
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Cap rate.</div>
            <div class="fs-2 fw-600 text-semidark">{{(capRate * 100).toFixed(1)}}%</div>
          </div>
        </div>
        <div class="d-flex justify-between mtop-1">
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Total return($)</div>
            <div class="fs-175 fw-600 text-semidark">{{totalReturn}}</div>
          </div>
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Total return(%)</div>
            <div class="fs-175 fw-600 text-green">{{(totalReturnPercentage * 100).toFixed(1)}}%</div>
          </div>
        </div>
      </div>
    </div>
    <div class="section-chart br-12 d-flex justify-between mt-05 flex-wrap" :key="offerDiscount">
      <div class="line-chart">
        <div class="title text-ultralight fs-125 fw-500">{{holdPeriod}} Year Appreciation</div>
        <stacked-chart :chartdata="lineData" :key="lineData.datasets[2].data" :options="optionsLines"
                       class="w-full"></stacked-chart>
      </div>
      <div class="donut-chart" :key="lineData.datasets[2].data">
        <div class="title text-ultralight fs-125 fw-500">Return Distribution</div>
        <doughnut-chart :chartdata="chartData"
                        :key="chartAppreciation" :options="options" class="w-full" v-if="investmentType == 1"></doughnut-chart>
        <doughnut-chart :chartdata="chartDataCut"
                        :key="chartAppreciation" :options="options" class="w-full" v-else></doughnut-chart>
      </div>
      <div class="investments-returns">
        <div class="title text-ultralight fs-125 fw-500">Investment Returns</div>
        <div class="border-left border-left-green mtop-1">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Day 1 gain due to discount</div>
          <div class="fs-2 fw-600 text-semidark">{{offerDiscount.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:0})}}
          </div>
        </div>
        <div class="border-left border-left-blue mtop-1">
          <div class="text-uppercase fs-085 fw-500 text-semilight">{{holdPeriod}} YR Appreciation from market</div>
          <div class="fs-2 fw-600 text-semidark">{{allAppreciation.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:0})}}
          </div>
        </div>
        <div class="border-left border-left-yellow mtop-1">
          <div v-if="allCashFlow > 0" class="text-uppercase fs-085 fw-500 text-semilight">{{holdPeriod}} YR Rental Cashflow (NOI)</div>
          <div v-else class="text-uppercase fs-085 fw-500 text-semilight">{{holdPeriod}} YR Carrying Cost</div>
          <div class="fs-2 fw-600 text-semidark">{{allCashFlow.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:0})}}
          </div>
        </div>
        <div class="card-divider mtop-1 mbottom-1" style="width: calc(100% + 20px + 2em);"></div>
        <div style="padding-left: 12px;">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Total Return</div>
          <div class="fs-2 fw-600 text-semidark">{{totalReturn}}</div>
        </div>
      </div>
    </div>
    <div class="section-cards br-12 d-flex justify-between mtop-1 flex-wrap">
      <div class="card">
        <div class="title text-ultralight fs-125 fw-500">Building Numbers</div>
        <div style="margin-top: 1.5em">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Total Sq Ft in building</div>
          <div class="fs-2 fw-600 text-semidark ">200,000</div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Total Sq Ft for sale</div>
          <div class="fs-2 fw-600 text-semidark ">{{deal.building.totalSfForSale.toLocaleString("en")}}</div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Total value of sf available</div>
          <div class="fs-2 fw-600 text-semidark ">{{deal.building.totalSfValue.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0,
            maximumFractionDigits:0})}}
          </div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Last unit sold on
            {{deal.building.lastSaleDate.split("T")[0].split("-")[2]}}/{{deal.building.lastSaleDate.split("T")[0].split("-")[1]}}/{{deal.building.lastSaleDate.split("T")[0].split("-")[0]}}
          </div>
          <div class="fs-2 fw-600 text-semidark ">{{(deal.building.lastSaleAmount).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0,
            maximumFractionDigits:0
            })}}
          </div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Last sold price / Sq Ft</div>
          <div class="fs-2 fw-600 text-semidark ">{{(deal.building.lastSaleAmount /
            deal.building.lastSaleSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })}}<span class="text-light"> / sq ft</span></div>
        </div>
        <div class="mt-075" v-if="deal.building.historicalAppreciation != null && deal.building.historicalAppreciation != ''">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Historical appreciation</div>
          <div class="fs-2 fw-600 text-semidark ">{{deal.building.historicalAppreciation}}%</div>
        </div>
      </div>
      <div class="card">
        <div class="title text-ultralight fs-125 fw-500">Deal Operating Income</div>
        <div style="margin-top: 1.5em">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Annual Rental Income</div>
          <div v-if="rentalIncome > 0" class="fs-2 fw-600 text-semidark flex border-bottom"><vs-input class="border-none w-full" v-model="estRentFormatted" v-money="money"/>
<!--            <span class="text-light"> / yr</span>-->
          </div>
          <div v-else class="fs-2 fw-600 text-semidark ">N/A</div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Annual Management / COA</div>
          <div class="fs-2 fw-600 text-semidark flex border-bottom"><vs-input class="border-none w-full" v-model="managementFormatted" v-money="money"/>
<!--            <span class="text-light"> / yr</span>-->
          </div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Annual Property Tax</div>
          <div class="fs-2 fw-600 text-semidark flex border-bottom"><vs-input class="border-none w-full" v-model="propertyTaxFormatted" v-money="money"/>
<!--            <span class="text-light"> / yr</span>-->
          </div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Annual Insurance</div>
          <div class="fs-2 fw-600 text-semidark flex border-bottom"><vs-input class="border-none w-full" v-model="insuranceFormatted" v-money="money"/>
<!--            <span class="text-light"> / yr</span>-->
          </div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Annual Repairs</div>
          <div class="fs-2 fw-600 text-semidark flex border-bottom"><vs-input class="border-none w-full" v-model="repairsFormatted" v-money="money"/>
<!--            <span class="text-light"> / yr</span>-->
          </div>
        </div>
        <div class="mt-075" v-if="noi > 0">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Total Carrying Cost</div>
          <div class="fs-2 fw-600 text-semidark ">{{totalOperatingExpenses.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0,
            maximumFractionDigits:0
            })}}<span class="text-light"> / yr</span></div>
        </div>
        <div v-if="noi > 0" class="card-divider mtop-1 mbottom-1" style="width: calc(100% + 20px + 2em);"></div>
        <div v-else class="card-divider mbottom-1 mtop-175" style="width: calc(100% + 20px + 2em);"></div>
        <div class="mt-075">
          <div v-if="noi > 0" class="text-uppercase fs-085 fw-500 text-semilight">Net Operating Income</div>
          <div v-else class="text-uppercase fs-085 fw-500 text-semilight">Total Carrying Cost</div>
          <div class="fs-2 fw-600 text-semidark ">{{Math.round(noi).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:0})}}<span class="text-light"> / yr</span></div>
        </div>
      </div>
      <div class="card">
        <div class="title text-ultralight fs-125 fw-500">Per Sq. Ft. Analysis</div>
        <div style="margin-top: 1.5em">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Market Price</div>
          <div class="fs-2 fw-600 text-semidark ">{{(marketPrice / totalSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:2})}}<span class="text-light"> / sq ft</span></div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Deal Purchase Price</div>
          <div class="fs-2 fw-600 text-semidark ">{{(dollarValuesInitial / totalSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:2})}}<span class="text-light"> / sq ft</span></div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Carrying Cost</div>
          <div class="fs-2 fw-600 text-semidark ">{{(totalOperatingExpenses / totalSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:2})}}<span class="text-light"> / sq ft</span></div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Rental Income</div>
          <div v-if="rentalIncome > 0" class="fs-2 fw-600 text-semidark ">{{(rentalIncome / totalSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:2})}}<span class="text-light"> / sq ft</span></div>
          <div v-else class="fs-2 fw-600 text-semidark ">N/A</div>
        </div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Future Sale Price</div>
          <div class="fs-2 fw-600 text-semidark ">{{(salePrice / totalSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:2})}}<span class="text-light"> / sq ft</span></div>
        </div>

        <div class="card-divider mtop-175 mbottom-1" style="width: calc(100% + 20px + 2em);" v-bind:style="noi > 0 ? 'margin-top: 8.8em' : 'margin-top: 8.2em'"></div>
        <div class="mt-075">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Return On Investment</div>
          <div class="fs-2 fw-600 text-semidark ">{{(totalReturnOnInvestment / totalSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:2})}}<span class="text-light"> / sq ft</span></div>
        </div>
      </div>
      <div class="card">
        <div class="title text-ultralight fs-125 fw-500">{{holdPeriod}} Year Investment Exit</div>
        <div class="mt-15" style="margin-top: 1.5em;">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Exit Sale Price</div>
          <div class="fs-2 fw-600 text-semidark ">{{Math.round(salePrice).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0, maximumFractionDigits:0})}}
          </div>
        </div>
        <div class="w-100 d-flex justify-between mt-075">
          <div class="border-bottom w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Purchase Cap Rate</div>
            <div class="fs-2 fw-600 text-semidark ">{{(capRate * 100).toFixed(2)}}%</div>
          </div>
          <div class="border-bottom w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Exit Cap Rate</div>
            <div class="fs-2 fw-600 text-semidark">{{(futureCapRate * 100).toFixed(2)}}%</div>
          </div>
        </div>
        <div class="d-flex justify-between mtop-1">
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Total return($)</div>
            <div class="fs-175 fw-600 text-semidark">{{totalReturn}}</div>
          </div>
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Total return(%)</div>
            <div class="fs-175 fw-600 text-green">{{(totalReturnPercentage * 100).toFixed(1)}}%</div>
          </div>
        </div>
        <div class="d-flex justify-between mtop-1">
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Ann. return($)</div>
            <div class="fs-175 fw-600 text-semidark">{{(bidAmount * totalAnnualizedReturn).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0, maximumFractionDigits:0})}}
            </div>
          </div>
          <div class="w-49">
            <div class="text-uppercase fs-085 fw-500 text-semilight">Ann. return(%)</div>
            <div class="fs-175 fw-600 text-green">{{(totalAnnualizedReturn*100).toFixed(2)}}%</div>
          </div>
        </div>
        <button class="btn w-100 fw-300" style="margin-top: 7em; padding-top: 2.5em; padding-bottom: 2.5em;">Need help?
          Click to chat
        </button>
        <button @click="activePrompt = true" class="btn w-100 fw-600 mt-05">Manage assumptions</button>
        <vs-prompt
            :active.sync="activePrompt"
            @accept="assumptionsWait"
            @close
            accept-text="Save"
            title="Edit Assumptions"
        >
          <div class="w-full">
            <p>Income</p>
            <div class="assumption-input w-full">
              <span>Rent</span>
              <vx-input-group class>
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="estRentFormatted" v-money="money"/>
              </vx-input-group>
            </div>
            <div class="assumption-input w-full">
              <span>Estimated Vacancy</span>
              <vx-input-group class>
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>%</span>
                  </div>
                </template>

                <vs-input v-model="vacancy"/>
              </vx-input-group>
            </div>
            <vs-divider></vs-divider>
            <div class="w-full flex justify-between items-center">
              <span>Expected Rent</span>
              <span class="value">
                  {{
                  expectedRent.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  })
                  }}
                </span>
            </div>

            <p class="mt-1">Expenses</p>
            <div class="assumption-input w-full">
              <span>Property Tax</span>
              <vx-input-group class>
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="propertyTaxFormatted" v-money="money"/>
              </vx-input-group>
            </div>
            <div class="assumption-input w-full">
                <span>
                  Property
                  <br/>Management
                </span>
              <vx-input-group class>
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="managementFormatted" v-money="money"/>
              </vx-input-group>
            </div>
            <div class="assumption-input w-full">
              <span>Repairs</span>
              <vx-input-group class>
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="repairsFormatted" v-money="money"/>
              </vx-input-group>
            </div>
            <div class="assumption-input w-full">
              <span>Insurance</span>
              <vx-input-group class>
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="insuranceFormatted" v-money="money"/>
              </vx-input-group>
            </div>
            <vs-divider></vs-divider>
            <div class="w-full flex justify-between items-center">
              <span>Expected Expenses</span>
              <span class="value">
                  {{
                  totalOperatingExpenses.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  })
                  }}
                </span>
            </div>
          </div>
        </vs-prompt>
      </div>
    </div>

    <div class="section-tabs br-12 d-flex justify-between xl:justify-start mtop-1 flex-wrap">
      <div class="info w-100" style="padding: 0 1.5em;">
        <div class="text-semilight fs-125 mtop-1 text-center">Units in deal</div>
        <div class="text-semidark fw-600 text-center" style="font-size: 3em;">{{unitCount}}</div>
        <div class="mtop-2" style="margin-top: 3em;">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Total Sq.Ft. in Deal</div>
          <div class="fs-125 fw-600 text-semidark ">{{totalSF.toLocaleString("en")}}</div>
        </div>
        <div class="mtop-1">
          <div class="text-uppercase fs-085 fw-500 text-semilight">Total Sq.Ft. available for sale</div>
          <div class="fs-125 fw-600 text-semidark ">{{deal.building.totalSfForSale.toLocaleString("en")}}</div>
        </div>
      </div>
      <unit-card :unit="quantity.unit" :quantity="quantity.quantity" :view="hasAccess" v-for="quantity in deal.units.items"></unit-card>
    </div>
    <div class="section-info br-12 d-flex justify-between mtop-1 flex-wrap">
      <div class="building-information">
        <div class="title text-ultralight fs-125 fw-500">Building Information</div>
        <div class="d-flex justify-between flex-wrap">
          <div style="width: 45%">
            <div class="text-uppercase fs-085 fw-500 text-semilight mtop-2">Building Description</div>
            <div class="fs-1 text-semidark mt-05">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam
              aliquid aperiam aut autem, consequatur delectus dolores eaque et expedita incidunt itaque minus nisi nobis
              quaerat quia reiciendis rem totam voluptate.
            </div>
            <div class="text-uppercase fs-085 fw-500 text-semilight mtop-2">Building Developer</div>
            <div class="fs-1 text-semidark mt-05">Private Information, Request Access</div>
          </div>
          <div style="width: 45%">
            <div class="text-uppercase fs-085 fw-500 text-semilight mtop-2">Building Amenities</div>
            <div class="fs-125 text-semidark mt-05" v-for="amenity in deal.building.amenities">{{amenity}}</div>

            <!--            <div class="fs-125 text-semidark mt-05 border-bottom" style="width: 75px; border-width: 2px">View All</div>-->
          </div>
        </div>
      </div>
      <div class="building-documents">
        <div class="title text-ultralight fs-125 fw-500">Building Documents</div>
        <div class="d-flex mtop-2" v-if="deal.building.floorPlans != null && deal.building.floorPlans != ''">
          <div style="width: 24px; height: 24px;">
            <vs-icon
                :icon="(hasAccess != true) ? 'lock' : 'picture_as_pdf'"
                class="w-full h-full"
                color="primary"
                size="small"
            ></vs-icon>
          </div>
          <div @click="viewPDF(floorPlan)" class="fs-125 text-semidark cursor-pointer" style="margin-left: 8px;"
               v-if="hasAccess">Floor Plan
          </div>
          <div class="fs-125 text-semidark cursor-pointer" style="margin-left: 8px;" v-else>Floor Plan</div>
        </div>
        <!--        <div class="d-flex mtop-1" v-if="deal.building.offeringMemorandum != null && deal.building.offeringMemorandum != ''">-->
        <!--        <div style="width: 24px; height: 24px; background: #eee;"></div>-->
        <!--        <div @click="viewPDF(buildingMemorandumLink)" class="fs-125 text-semidark cursor-pointer" style="margin-left: 8px;">Offering Memorandum</div>-->
        <!--        </div>-->
        <!--        {{buildingMemorandumLink}}-->
      </div>
      <div class="deal-documents">
        <div class="title text-ultralight fs-125 fw-500">Deal Documents</div>
        <div class="d-flex mtop-2" v-if="deal.offeringMemorandum != null && deal.offeringMemorandum != ''">
          <div style="width: 24px; height: 24px;">
            <vs-icon
                :icon="(hasAccess != true) ? 'lock' : 'picture_as_pdf'"
                class="w-full h-full"
                color="primary"
                size="small"
            ></vs-icon>
          </div>
          <div @click="viewPDF(memorandumLink)" class="fs-125 text-semidark cursor-pointer" style="margin-left: 8px;"
               v-if="hasAccess">Offering Memodandum
          </div>
          <div class="fs-125 text-semidark cursor-pointer" style="margin-left: 8px;" v-else>Offering Memodandum</div>
        </div>
        <div class="d-flex mtop-1" v-for="doc,index in docLinks">
          <div style="width: 24px; height: 24px;">
            <vs-icon
                :icon="(hasAccess != true) ? 'lock' : 'picture_as_pdf'"
                class="w-full h-full"
                color="primary"
                size="small"
            ></vs-icon>
          </div>
          <div @click="viewPDF(doc)" class="fs-125 text-semidark cursor-pointer" style="margin-left: 8px;"
               v-if="hasAccess">Deal Document {{index + 1}}
          </div>
          <div class="fs-125 text-semidark cursor-pointer" style="margin-left: 8px;" v-else>Deal Document {{index +
            1}}
          </div>
        </div>

      </div>
    </div>
<!--    <div class="section-process br-12 d-flex justify-between mtop-1">-->
<!--      <div class="byuer-process" style="width: 20%">-->
<!--        <div class="title text-ultralight fs-125 fw-500">Buyer Process</div>-->
<!--      </div>-->
<!--      <div class="d-flex flex-column justify-between progress">-->
<!--        <div class="d-flex justify-between mtop-2" style="padding-left: 2em; padding-right: 2em">-->
<!--          <div class="d-flex flex-column">-->
<!--            <div class="text-uppercase text-semidark fs-1 fw-400 text-center">Step 1</div>-->
<!--            <div class="text-dark fs-15 fw-400 text-center">Get Verified</div>-->
<!--          </div>-->
<!--          <div class="d-flex flex-column">-->
<!--            <div class="text-uppercase text-semidark fs-1 fw-400 text-center">Step 2</div>-->
<!--            <div class="text-dark fs-15 fw-400 text-center">Analyze Deal</div>-->
<!--          </div>-->
<!--          <div class="d-flex flex-column">-->
<!--            <div class="text-uppercase text-semidark fs-1 fw-400 text-center">Step 3</div>-->
<!--            <div class="text-dark fs-15 fw-400 text-center">Request Access</div>-->
<!--          </div>-->
<!--          <div class="d-flex flex-column">-->
<!--            <div class="text-uppercase text-semidark fs-1 fw-400 text-center">Step 4</div>-->
<!--            <div class="text-dark fs-15 fw-400 text-center">Negotiate Acquisition</div>-->
<!--          </div>-->
<!--        </div>-->
<!--        <div class="progress-bar">-->
<!--          <div class="line-outer">-->
<!--            <div class="line-inner"></div>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->
    <div class="section-buttons br-12 d-flex justify-end mtop-1 align-center">
      <div class="text-semidark fs-15">Need some help analyzing<br/>the deal? <span
          style="border-bottom: 1px solid #333;">Click to chat now</span></div>
      <button :disabled="true" @click="popupActive = true" class="btn btn-green mt-075 text-semidark active text-uppercase fw-600 fs-125" style="margin-left: 1em;" v-if="(this.$store.state.userObject.accessRequests.includes(this.$route.params.id) && this.deal.userAccess.includes(this.$store.state.userObject.id))"
              v-text="(this.$store.state.userObject.accessRequests.includes(this.$route.params.id) && this.deal.userAccess.includes(this.$store.state.userObject.id)) ? 'Access Granted' : ''"></button>
      <button v-else :disabled="
              this.$store.state.userObject.accessRequests != null &&
                this.$store.state.userObject.accessRequests.includes(
                  this.$route.params.id
                )
            " @click="popupActive = true"
              class="btn btn-green mt-075 text-semidark active text-uppercase fw-600 fs-125" style="margin-left: 1em;"
              v-text="(this.$store.state.userObject.accessRequests != null && this.$store.state.userObject.accessRequests.includes(this.$route.params.id)) ? 'Access Pending' : 'Request Access'">
      </button>

    </div>
    <vs-popup :active.sync="popupActive" class="agree-popup" title="Request access">
      <p  class="mb-4">
        Do you really want to request access to this deal?
      </p>
      <p class="mb-4" v-if="terms">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet, animi assumenda atque corporis cumque deserunt dolor doloremque, ducimus harum id labore laborum magni obcaecati praesentium, quasi suscipit voluptate voluptatibus voluptatum.</p>
      <div class="flex mb-4"><vs-checkbox v-model="agree">I agree to </vs-checkbox><span class="terms-text cursor-pointer" @click="terms = !terms">the terms</span></div>
      <vs-button :disabled="!agree" @click="requestAccess()" color="primary" type="filled">Request Access</vs-button>
    </vs-popup>
  </div>
</template>

<script>
    import StarRating from "vue-dynamic-star-rating";
    import {getDealNew} from "../graphql/custom-queries";
    import {listLeads} from "../graphql/queries";
    import {API, graphqlOperation, Storage} from "aws-amplify";
    import {createAccessRequest, createLead, createNotification, updateUser} from "../graphql/mutations";
    import VueSlickCarousel from "vue-slick-carousel";
    import "vue-slick-carousel/dist/vue-slick-carousel.css";
    import "vue-slick-carousel/dist/vue-slick-carousel-theme.css";
    import moment from "moment";
    import pdf from "vue-pdf";
    import {VMoney} from "v-money";
    import Datepicker from "vuejs-datepicker";
    import DoughnutChart from "../layouts/components/DoughnutChart.vue";
    import StackedChart from "../layouts/components/StackedChart.vue";
    import UnitCard from "../layouts/components/UnitCard.vue";

    export default {
        data() {
            return {
                terms: false,
                deal: {},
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
                investmentType: 2,
                estRent: 0,
                bidAmount: "",
                discount: "5000$",
                dollarValuesInitial: 0,
                localDollarValues: 0,
                downPayment: 60,
                holdPeriod: 0,
                vacancy: 0,
                loaded: false,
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
                repairs: 0,
                management: 0,
                propertyTax: 0,
                insurance: 0,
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
                popupActive: false,
                agree: false,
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
                found: false,
                lineChartNOI: [],
                lineChartDiscount: [],
                lineChartAppreciation: [],
                estRentBuffer: 0,
                leadObject: {},
                floorPlan: "",
                buildingMemorandumLink: "",
                money: {
                    decimal: ".",
                    thousands: ",",
                    precision: 0,
                    masked: false,
                    prefix: "$"
                },
                options: {
                    tooltips: {
                        mode: "label",
                        callbacks: {
                            label: function (tooltipItem, data) {
                                var indice = tooltipItem.index;
                                return data.labels[indice] + ": " + data.datasets[0].data[indice].toLocaleString("en-US", {
                                    style: "currency",
                                    currency: "USD"
                                });

                            }
                        }
                    },
                    legend: {
                        display: false,
                    },
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: {
                        animateRotate: false
                    },
                    elements: {
                        arc: {
                            borderWidth: 0, // <-- Set this to zero
                            borderColor: "#333"
                        }
                    }
                },
                optionsLines: {
                    legend: {
                        display: false,
                    },
                    elements: {
                        point: {
                            radius: 4,
                            pointStyle: "circle",
                        },
                    },
                    tooltips: {
                        callbacks: {
                            label: function (tooltipItem, data) {
                                var label = data.datasets[tooltipItem.datasetIndex].label || "";

                                if (label) {
                                    label += ": ";
                                }
                                label += tooltipItem.yLabel.toLocaleString("en-US", {
                                    style: "currency",
                                    currency: "USD"
                                });
                                return label;
                            }
                        }
                    },
                    responsive: true,

                    maintainAspectRatio: false,
                    // Can't just just `stacked: true` like the docs say
                    scales: {
                        yAxes: [{
                            stacked: true,
                        }],
                        xAxes: [{
                            ticks: {
                                suggestedMin: 0,
                                suggestedMax: 60,
                            }
                        }]
                    },
                    animation: {
                        duration: 750,
                    },
                },
                chartData: {
                    datasets: [{
                        data: [10, 20, 30],
                        backgroundColor: ["#49A258", "#6299CE", "#EFBC45"]
                    }],

                    // These labels appear in the legend and in the tooltips when hovering different arcs
                    labels: [
                        "Discount",
                        "Appreciation",
                        "NOI"
                    ]
                },
                chartDataCut: {
                    datasets: [{
                        data: [10, 20],
                        backgroundColor: ["#49A258", "#6299CE"]
                    }],

                    // These labels appear in the legend and in the tooltips when hovering different arcs
                    labels: [
                        "Discount",
                        "Appreciation"
                    ]
                },
                lineChart: {
                    discount: [],
                    noi: [],
                    appreciation: [],
                },
                lineData: {
                    datasets: [{
                        label: "Discount",
                        fill: true,
                        data: 1,
                        backgroundColor: "#49A258",
                    }, {
                        label: "Appreciation",
                        fill: true,
                        data: 1,
                        backgroundColor: "#6299CE",

                    }, {
                        label: "NOI",
                        fill: true,
                        data: 1,
                        backgroundColor: "#EFBC45"
                    }],
                    labels: ["1", "2", "NOI"]
                },
                mapUrl: "",
                buildingImage: "",
            };
        },
        components: {
            StarRating,
            VueSlickCarousel,
            pdf,
            Datepicker,
            DoughnutChart,
            StackedChart,
            UnitCard,
        },
        directives: {money: VMoney},
        methods: {
            disableRental(){
                this.investmentType = 2;
                this.lineData.datasets[2].hidden = true;
            },
            enableRental() {
                this.investmentType = 1;
                this.lineData.datasets[2].hidden = false;
            },
            formUrl() {
                // let buffer_address = this.deal.building.addres;
                // let buffer_city = this.deal.building.city;
                // let buffer_state = this.deal.building.state;
                // buffer_address = buffer_address.replace(/ /g, "+");
                // buffer_address = buffer_address.replace(/\./g, "");
                // buffer_city = buffer_city.replace(/ /g, "+");
                // buffer_state = buffer_state.replace(/ /g, "+");
                let buffer_zip = this.deal.building.zip;
                buffer_zip = buffer_zip.replace(/ /g, "+");
                // console.log(buffer_address);
                // console.log(buffer_city);
                // console.log(buffer_state);
                this.mapUrl += "https://maps.googleapis.com/maps/api/staticmap?center=";
                this.mapUrl += (buffer_zip);
                this.mapUrl += "&zoom=10&size=650x450&scale=2&key=AIzaSyAnWJGsQaK0z0tQyLPKeuWHifPTmhR8zcI";
                //this.urlFormed = true;
                console.log("haha");
                console.log(this.mapUrl);
            },
            async saveAssumptions() {
                this.$vs.loading({background: "white"});
                let leadInput = {};
                if (this.overrideBid == true) {
                    leadInput.manualBid = true;
                    leadInput.bidAmount = this.manualBid;
                }
                leadInput.downPayment = this.downPayment;
                leadInput.purchasePrice = this.localDollarValues;

                if (this.rent == 3) {
                    leadInput.customRent = this.customRent;
                }
                leadInput.leadDealId = this.$route.params.id;
                leadInput.leadUserId = this.$store.state.userObject.id;
                //leadInput.bidAmount = this.bidAmount;
                leadInput.holdPeriod = this.holdPeriod;
                leadInput.investmentType = this.investmentType;
                leadInput.propertyTax = this.propertyTax;
                leadInput.management = this.management;
                leadInput.repairs = this.repairs;
                leadInput.insurance = this.insurance;
                leadInput.vacancy = this.vacancy;
                leadInput.dealId = this.$route.params.id;
                leadInput.userId = this.$store.state.userObject.id;
                leadInput.investmentTarget = this.personalInvestmentTarget;
                await API.graphql(
                    graphqlOperation(createLead, {input: leadInput})
                );
            },
            assumptionsWait() {
                this.saveAssumptions().then(() => {
                    this.$vs.loading.close();
                });
            },
            async checkLeads() {
                let buffer = await API.graphql(
                    graphqlOperation(listLeads, {
                        limit: 1000,
                        filter: {
                            and: [
                                {userId: {eq: this.$store.state.userObject.id}},
                                {dealId: {eq: this.$route.params.id}},
                            ]
                        }
                    })
                );
                let leadsArray = [];
                //console.log(buffer);
                if (buffer.data.listLeads.items.length > 0) {
                    ////console.log(buffer.data);
                    this.found = true;
                    leadsArray = buffer.data.listLeads.items;
                    //console.log("LOL WHAT :)))")
                    ////console.log(this.deal.updatedAt);
                    leadsArray.sort(this.dynamicSort("-createdAt"));
                    ////console.log(this.leadObject);
                    this.leadObject = leadsArray[0];
                    ////console.log(this.leadObject);
                    ////console.log(leadsArray);
                }
            },
            follow() {
                this.checkLeads().then(() => {
                    this.getDeal();
                });
            },
            clickOnSlide(index) {
                this.$refs.thumbs.goTo(index);
            },
            dynamicSort(property) {
                var sortOrder = 1;
                if (property[0] === "-") {
                    sortOrder = -1;
                    property = property.substr(1);
                }
                return function (a, b) {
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
            viewPDF(link) {
                window.open(link);
            },
            async getDeal() {
                this.$vs.loading({background: "white"});
                this.holdPeriod = 5;
                ////console.log(this.lineChart.discount);
                this.deal = await API.graphql(
                    graphqlOperation(getDealNew, {id: this.$route.params.id})
                );
                //console.log(this.deal);
                this.deal = this.deal.data.getDeal;
                this.loaded = true;

                this.lineChart.discount = new Array(60).fill(this.offerDiscount);
                this.lineData.datasets[0].data = this.lineChart.discount;
                ////console.log(this.lineChart.discount);
                if (this.deal.userAccess === null) {
                    this.deal.userAccess = [];
                }
                let sf = 0;
                let mp = 0;
                let taxCalc = 0;
                let managementCalc = 0;
                let repairsCalc = 0;
                let insuranceCalc = 0;

                let imageLinks = [];

                this.estRent = this.deal.rentalAssumptions * 12;
                if (this.deal.rentalAssumptions % 1 == 0 || (this.deal.rentalAssumptions * 10) % 1 == 0)
                    this.estRentFormatted = this.deal.rentalAssumptions * 12;
                else this.estRentFormatted = this.deal.rentalAssumptions * 12;
                this.deal.unitNumbers.items.sort(this.dynamicSort("nickname"));
                this.deal.units.items.sort(this.dynamicSort("index"));
                this.deal.units.items.forEach((item, index) => {
                    taxCalc += (item.unit.propertyTaxSF * item.quantity);
                    ////console.log(taxCalc);
                    repairsCalc += (item.unit.repairSF * item.quantity);
                    insuranceCalc += (item.unit.insuranceSF * item.quantity);
                    managementCalc += (item.unit.managementSF * item.quantity);
                    sf = sf + (item.unit.squareFootage * item.quantity);
                    ////console.log(sf);
                    ////console.log("I'm counting");
                    mp = mp + (item.unit.price * item.quantity);
                    if (item.unit.images.length > 0) {
                        item.unit.images.forEach(function (item) {
                            Storage.get(item).then(result => {
                                imageLinks.push(result);
                            });
                        });
                        Storage.get(item.unit.images[0]).then(result => {
                            this.deal.units.items[index].unit.images[0] = result;
                            this.image_count++;
                        });
                    }
                });
                ////console.log(this.propertyTax);
                let floorLink = "";
                if (this.deal.building.floorPlans != null) {
                    Storage.get(this.deal.building.floorPlans).then(result => {
                        floorLink = result;
                        //console.log(result);
                        this.floorPlan = floorLink;
                    });
                }
                if (this.deal.building.images != null && this.deal.building.images != []) {
                    Storage.get(this.deal.building.images[0]).then(result => {
                        this.buildingImage = result;
                    });
                }
                // console.log(this.deal.building.offeringMemorandum);
                // if (this.deal.building.offeringMemorandum != null) {
                //     let getMemorandum = this.deal.building.offeringMemorandum;
                //     //////console.log(getLink);
                //     var resultLink = "";
                //     Storage.get(getMemorandum).then(result => {
                //         resultLink = result;
                //         this.buildingMemorandumLink = resultLink;
                //         console.log("Got it");
                //         console.log(result);
                //     });
                //     //////console.log(resultLink);
                //     //////console.log(this.memorandumLink);
                //     //////console.log("lol");
                // }
                if (this.deal.offeringMemorandum != null) {
                    let getLink = this.deal.offeringMemorandum;
                    //////console.log(getLink);
                    var resultLink = "";
                    Storage.get(getLink).then(result => {
                        resultLink = result;
                        this.memorandumLink = resultLink;
                    });
                    //////console.log(resultLink);
                    //////console.log(this.memorandumLink);
                    //////console.log("lol");
                }
                if (this.deal.otherDocs != null && this.deal.otherDocs.length > 0) {
                    let getLinks = this.deal.otherDocs;
                    let readyLinks = [];
                    getLinks.forEach(function (item) {
                        Storage.get(item).then(result => readyLinks.push(result));
                    });
                    //////console.log(readyLinks);
                    this.docLinks = readyLinks;
                    //////console.log(this.docLinks);
                }
                this.images = imageLinks;
                let dv = this.deal.dollarValues;
                this.dollarValuesInitial = dv.toFixed(0);
                //////console.log(typeof(this.dollarValuesInitial))
                this.localDollarValues = this.deal.dollarValues / 100000;
                this.$vs.loading.close();
                this.totalSF = sf;
                ////console.log(this.totalSF);
                ////console.log("I'm total");
                this.marketPrice = mp;
                //////console.log(this.deal.createdDate);
                this.deal.createdDate = this.deal.createdDate.split(".").map(Number);
                //////console.log(this.deal.createdDate);
                this.moment = moment().format("YYYY.M.DD");
                this.moment = this.moment.split(".").map(Number);
                this.from_now = moment(this.deal.createdDate).diff(moment(this.moment));
                //////console.log(this.from_now);
                this.from_now = Math.round(-this.from_now / 86400000);
                //////console.log(this.from_now);

                this.propertyTax = taxCalc;
                this.repairs = repairsCalc;
                this.insurance = insuranceCalc;
                this.management = managementCalc;
                ////console.log(this.leadObject);
                if (this.found == true) {
                    //console.log(this.found);
                    //console.log("HAHAHAHHAHA WTF");
                    //console.log(this.leadObject);
                    this.propertyTax = this.leadObject.propertyTax;
                    this.repairs = this.leadObject.repairs;
                    this.insurance = this.leadObject.insurance;
                    this.management = this.leadObject.management;
                    //console.log("LOLOLOLOLOLOLOLOLOLOLOLOLOLOLOLO")
                    this.downPayment = this.leadObject.downPayment;
                    this.localDollarValues = this.leadObject.purchasePrice;
                    this.investmentType = this.leadObject.investmentType;
                    this.holdPeriod = this.leadObject.holdPeriod;
                    //this.overrideBid = this.leadObject.manualBid;
                    // //this.manualBid = this.leadObject.offerAmount;
                    this.vacancy = this.leadObject.vacancy;
                    this.personalInvestmentTarget = this.leadObject.investmentTarget;
                    if (this.leadObject.customRent != null && this.investmentType == 1) {
                        this.rent = 3;
                        this.customRent = this.leadObject.customRent;
                        //     //if(this.leadObject.customRent % 1 == 0 || (this.leadObject.customRent * 10) % 1 == 0){
                        //    //     this.customRentFormatted = this.leadObject.customRent * 100
                        //    // } else this.customRentFormatted = this.leadObject.customRent;
                    }
                    if (this.leadObject.manualBid == true) {
                        this.overrideBid = true;
                        this.manualBid = this.leadObject.bidAmount;
                        //console.log(this.manualBid);
                    }

                }
                if (this.insurance % 1 == 0 || (this.insurance * 10) % 1 == 0) {
                    this.insuranceFormatted = this.insurance;
                } else this.insuranceFormatted = this.insurance;
                if (this.propertyTax % 1 == 0 || (this.propertyTax * 10) % 1 == 0) {
                    this.propertyTaxFormatted = this.propertyTax;
                } else this.propertyTaxFormatted = this.propertyTax;
                if (this.managementFormatted % 1 == 0 || (this.managementFormatted * 10) % 1 == 0) {
                    this.managementFormatted = this.management;
                } else this.managementFormatted = this.management;
                if (this.repairsFormatted % 1 == 0 || (this.repairsFormatted * 10) % 1 == 0) {
                    this.repairsFormatted = this.repairs;
                } else this.repairsFormatted = this.repairs;
                console.log(this.deal.building.city);
                console.log(this.deal.building.state);
                console.log(this.deal.building.addres);
                this.formUrl();
                if(this.investmentType == 2)
                this.lineData.datasets[2].hidden = true;
            },
            async requestAccess() {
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
                ////console.log(this.$store.state.userObject.firstName);
                let request = {
                    user: this.$store.state.userObject.id,
                    accessRequestDealId: this.$route.params.id,
                    user_name: userName
                };
                let check = await API.graphql(
                    graphqlOperation(createAccessRequest, {input: request})
                );
                let updatedUser = {};
                updatedUser.id = this.$store.state.userObject.id;
                updatedUser.accessRequests = this.$store.state.userObject.accessRequests;
                //this.$store.commit("updateUserAccessRequests", this.$route.params.id);
                if (updatedUser.accessRequests === null) updatedUser.accessRequests = [];
                updatedUser.accessRequests.push(this.$route.params.id);
                ////console.log(this.$store.state.userObject.accessRequests);
                ////console.log(updatedUser);

                await API.graphql(graphqlOperation(updateUser, {input: updatedUser}));
                ////console.log(check);
                let notificationInput = {};
                notificationInput.notificationDealId = this.deal.id;
                notificationInput.notificationSenderId = this.$store.state.userObject.id;
                notificationInput.notificationUserId = this.deal.owner;
                notificationInput.type = 1;
                await API.graphql(
                    graphqlOperation(createNotification, {input: notificationInput})
                );
                this.popupActive = false;
            },
            printLinks() {
                //////console.log(this.memorandumLink);
                //////console.log(this.docLinks);
                this.displayPDF = true;
            },
            viewBrochure(link) {
                window.open(link);
            },
            copyLink() {
                var dummy = document.createElement("input"),
                    text = window.location.href;

                document.body.appendChild(dummy);
                dummy.value = text;
                dummy.select();
                document.execCommand("copy");
                document.body.removeChild(dummy);
                this.$vs.notify({
                    color: "success",
                    title: "Copied",
                    text: "Link was copied to clipboard"
                });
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
                        graphqlOperation(updateUser, {input: updateFavorites})
                    );
                    this.$vs.notify({
                        color: "success",
                        title: "Saved",
                        text: "Added to favorites successfully"
                    });
                } else {
                    updateFavorites.favorites = updateFavorites.favorites.filter(
                        item => item !== id
                    );
                    this.$store.commit("deleteUserFav", id);
                    this.$emit("unFav");
                    await API.graphql(
                        graphqlOperation(updateUser, {input: updateFavorites})
                    );
                    this.$vs.notify({
                        color: "danger",
                        title: "Unsaved",
                        text: "Deleted from favorites successfully"
                    });
                }
            },
            purchaseAssumptions() {
                this.activePrompt2 = true;
                this.bufferInsurance = this.insurance;
                this.bufferTax = this.propertyTax;
                this.bufferManagement = this.management;
                this.bufferRepairs = this.repairs;
            },
            rentExpAssumptions() {
                this.activePrompt = true;
                this.bufferInsurance = this.insurance;
                this.bufferTax = this.propertyTax;
                this.bufferManagement = this.management;
                this.bufferRepairs = this.repairs;
                this.estRentBuffer = this.estRent;
                this.insuranceFormBuffer = this.insuranceFormatted;
                this.propertyTaxFormBuffer = this.propertyTaxFormatted;
                this.managementFormBuffer = this.managementFormatted;
                this.repairsFormBuffer = this.repairsFormatted;
            },
        },
        watch: {
            customRent: function () {
                //////console.log(this.customRent);
                let buffer = this.customRent;
                if (typeof (buffer) != "number") {
                    buffer = buffer.replace(/,/g, "");
                    buffer = buffer.replace(/\$/g, "");
                    buffer = parseFloat(buffer);

                    this.customRentFormatted = buffer;
                }
                //////console.log(buffer);
            },
            estRentFormatted: function () {
                let buffer = this.estRentFormatted;
                if (typeof (buffer) != "number") {
                    buffer = buffer.replace(/,/g, "");
                    buffer = buffer.replace(/\$/g, "");
                    buffer = parseFloat(buffer);

                    this.estRent = buffer;
                }
            },
            insuranceFormatted: function () {
                let buffer = this.insuranceFormatted;
                ////console.log(buffer);
                if (typeof (buffer) != "number") {
                    buffer = buffer.replace(/,/g, "");
                    buffer = buffer.replace(/\$/g, "");
                    buffer = parseFloat(buffer);

                    this.insurance = buffer;
                }
                ////console.log(this.insurance);
            },
            propertyTaxFormatted: function () {
                let buffer = this.propertyTaxFormatted;
                ////console.log(buffer);
                if (typeof (buffer) != "number") {
                    buffer = buffer.replace(/,/g, "");
                    buffer = buffer.replace(/\$/g, "");
                    buffer = parseFloat(buffer);

                    this.propertyTax = buffer;
                }
                ////console.log(this.propertyTax);
            },
            managementFormatted: function () {
                let buffer = this.managementFormatted;
                ////console.log(buffer);
                if (typeof (buffer) != "number") {
                    buffer = buffer.replace(/,/g, "");
                    buffer = buffer.replace(/\$/g, "");
                    buffer = parseFloat(buffer);


                    this.management = buffer;
                }
                ////console.log(this.management);
            },
            repairsFormatted: function () {
                let buffer = this.repairsFormatted;
                ////console.log(buffer);
                if (typeof (buffer) != "number") {
                    buffer = buffer.replace(/,/g, "");
                    buffer = buffer.replace(/\$/g, "");
                    buffer = parseFloat(buffer);


                    this.repairs = buffer;
                }
                ////console.log(this.repairs);
            },
            downPayment: function () {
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
            localDollarValues: function () {
                this.deal.dollarValues = this.localDollarValues * 100000;
                this.bidAmount = (this.deal.dollarValues * this.downPayment) / 100;
            },
            overrideBid: function () {
                if (this.overrideBid === false)
                    this.manualBid = (this.deal.dollarValues * this.downPayment) / 100;
            },
            manualBid: function () {
                // this.deal.dollarValues = this.dollarValuesInitial;
                // this.downPayment = (this.manualBid / this.deal.dollarValues) * 100;
                // this.bidAmount = this.manualBid;
                // if (this.manualBid < this.dollarValuesInitial * 0.2) {
                //   //this.manualBid = this.dollarValuesInitial * 0.2;
                // }
                // if (
                //   this.manualBid > this.dollarValuesInitial &&
                //   this.manualBid < this.dollarValuesInitial * 2
                // ) {
                //   this.localDollarValues = this.manualBid / 100000;
                //   this.downPayment = 100;
                // }
                // if (this.manualBid >= this.dollarValuesInitial * 2) {
                //   //this.manualBid = this.dollarValuesInitial * 2;
                //   this.localDollarValues = (this.dollarValuesInitial * 2) / 100000;
                //   this.deal.dollarValues = this.dollarValuesInitial * 2;
                //   this.downPayment = 100;
                // }
                this.bidAmount = this.manualBid;
            },
            totalSF: function () {
                this.buildingSF = this.totalSF;
            },
            // investmentType: function () {
            //     if (this.investmentType === 2) this.rent = 1;
            //     if (this.investmentType === 1) {
            //         this.rent = 3;
            //         this.overrideBid = true;
            //     }
            // },
            bidAmount: function () {
                this.loanAmount;
                this.loanTerm;
                this.pMonths;
                this.monthlyRate;
                this.debtService;
                this.monthlyPayment;
                this.balanceAfterN;
            },
            noi: function () {
                this.chartData.datasets[0].data[2] = Math.floor((this.noi / 12) * this.pMonths);
                this.chartData.datasets[0].data[0] = Math.floor(this.offerDiscount);
                this.chartDataCut.datasets[0].data[0] = Math.floor(this.offerDiscount);
                this.lineChart.noi = [];
                this.lineChart.noi[0] = this.noi / 12;
                //////console.log(this.lineChart.noi[0]);
                for (let i = 1; i < this.pMonths; i++) {
                    this.lineChart.noi.push(Math.floor((this.noi / 12) + this.lineChart.noi[i - 1]));
                }
                //0-discount 1-appr
                this.lineData.datasets[2].data = this.lineChart.noi;
                ////console.log(this.lineData.datasets[2].data);
            },
            pMonths: function () {
                this.chartData.datasets[0].data[2] = Math.floor((this.noi / 12) * this.pMonths);
                if (this.loaded === true) this.lineChart.discount = new Array(60).fill(this.offerDiscount);
                this.lineData.labels = new Array(this.pMonths);
                this.lineData.datasets[0].data = new Array(this.pMonths).fill(this.offerDiscount);
                for (let i = 0; i < this.pMonths; i++)
                    this.lineData.labels[i] = i + 1;
                ////console.log(this.lineData.discount);
            },
            chartAppreciation: function () {
                this.chartData.datasets[0].data[1] = Math.floor(this.chartAppreciation);
                this.chartDataCut.datasets[0].data[1] = Math.floor(this.chartAppreciation);
                this.lineChart.appreciation = [];
                for (let i = 0; i < this.pMonths; i++) {
                    this.lineChart.appreciation.push(Math.floor((this.marketPrice * (Math.pow((1 + (this.projectedAppreciation / 100)), ((i + 1) / 12)))) - this.marketPrice));
                }
                ////console.log(this.lineChart.appreciation);

                this.lineData.datasets[1].data = this.lineChart.appreciation;
            }
        },
        computed: {
            hasAccess() {
                return (
                    this.deal.privacy === "Public" ||
                    this.deal.userAccess.includes(this.$store.state.userObject.id) ||
                    this.deal.owner === this.$store.state.userObject.id
                );
            },
            totalReturn() {
                return (this.allAppreciation + this.allCashFlow).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                    minimumFractionDigits: 0, maximumFractionDigits: 0
                });
            },
            loanAmount() {
                //////console.log((this.deal.dollarValues - this.bidAmount).toLocaleString("en-US", {style: "currency", currency: "USD"}));
                return (this.deal.dollarValues - this.bidAmount).toFixed(2);
            },
            loanTerm() {
                //////console.log(this.term * 12);
                return this.term * 12;
            },
            pMonths() {
                //////console.log(this.holdPeriod * 12);
                return this.holdPeriod * 12;
            },
            monthlyRate() {
                //////console.log(this.interestRate / 12);
                return this.interestRate / 12;
            },
            debtService() {
                //////console.log(this.loanAmount * ((this.monthlyRate * Math.pow((1 + this.monthlyRate), this.loanTerm)) / ((Math.pow((1 + this.monthlyRate), this.loanTerm) - 1) * this.pMonths)))
                return (
                    this.loanAmount *
                    ((this.monthlyRate * Math.pow(1 + this.monthlyRate, this.loanTerm)) /
                        (Math.pow(1 + this.monthlyRate, this.loanTerm) - 1)) *
                    this.pMonths
                );
            },
            monthlyPayment() {
                //////console.log(this.loanAmount * ((this.monthlyRate * (1 + this.monthlyRate) * this.pMonths) / (((1 + this.monthlyRate) * this.pMonths) - 1)));
                return (
                    this.loanAmount *
                    ((this.monthlyRate * (1 + this.monthlyRate) * this.pMonths) /
                        ((1 + this.monthlyRate) * this.pMonths - 1))
                );
            },
            balanceAfterN() {
                //////console.log(this.loanAmount * (Math.pow((1 + this.loanAmount), this.loanTerm) - ((Math.pow((1 + this.monthlyRate), this.pMonths)) / ((Math.pow((1 + this.monthlyRate), this.loanTerm)) - 1))))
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
                        if (this.investmentType === 1) return this.customRentFormatted * 12;
                        else return 0;
                    }
                } else {
                    if (this.investmentType === 1) return this.customRentFormatted * 12;
                    else return 0;
                }
            },
            noi() {
                ////console.log(this.rentalIncome);
                ////console.log(this.totalOperatingExpenses);
                return this.rentalIncome - this.totalOperatingExpenses;
            },
            capRate() {
                return (this.noi + this.mortgage) / this.deal.dollarValues;
            },
            purchaseDiscount() {
                return this.deal.discount / this.marketPrice;
            },
            moRentUnit() {
                return this.rentalIncome / (this.unitCount) / 12;
            },
            rentPerSF() {
                //////console.log(this.moRentUnit);
                //////console.log(this.totalSF / (this.unitCount))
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
                return this.noi * this.holdPeriod;
            },
            allAppreciation() {
                return this.salePrice - this.deal.dollarValues;
            },
            yearAppreciation() {
                return this.allAppreciation / this.holdPeriod;
            },
            totalReturnOnInvestment() {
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
                return (this.marketPrice * (Math.pow((1 + (this.projectedAppreciation / 100)), (this.pMonths / 12)))) - this.marketPrice;
            },
            unitCount() {
                let counter = 0;
                this.deal.units.items.forEach((unit) => {
                    counter += unit.quantity;
                });
                ////console.log(counter);
                return counter;
            },
            offerDiscountPercentage() {
                return ((this.offerDiscount) / this.marketPrice);
            },
            offerDiscount() {
                return (this.marketPrice - (this.localDollarValues * 100000));
            }
        },
        beforeMount() {
            this.follow();
            //this.checkLeads();
            //this.getDeal();
        },
        mounted() {

        }
    };
</script>

<style lang="scss">
  .progress {
    width: 90%;
  }

  .flex-wrap {
    flex-wrap: wrap;
  }

  .text-white {
    color: #fff;
  }

  .text-center {
    text-align: center;
  }

  .border-bottom {
    border-bottom: 1px solid #eee;
  }

  .w-49 {
    width: 40%;
  }

  .w-100 {
    width: 100%;
  }

  .p-025 {
    padding: 0.25em;
  }

  .p-05 {
    padding: 0.5em;
  }

  .p-075 {
    padding: 0.75em;
  }

  .p-1 {
    padding: 1em;
  }

  .br-4 {
    border-radius: 4px;
  }

  .br-8 {
    border-radius: 8px;
  }

  .br-12 {
    border-radius: 8px;
  }

  .mt-025 {
    margin-top: 0.25em;
  }

  .mt-05 {
    margin-top: 0.5em;
  }

  .mt-075 {
    margin-top: 0.75em;
  }

  .mtop-1 {
    margin-top: 1em;
  }
  .mtop-175{
    margin-top: calc(1.75em + 59px);
  }
  .mtop-2 {
    margin-top: 2em;
  }

  .mb-025 {
    margin-bottom: 0.25em;
  }

  .mb-05 {
    margin-bottom: 0.5em;
  }

  .mb-075 {
    margin-bottom: 0.75em;
  }

  .mbottom-1 {
    margin-bottom: 1em;
  }

  .lh-05 {
    line-height: 0.5em;
  }

  .lh-075 {
    line-height: 0.75em;
  }

  .lh-1 {
    line-height: 1em;
  }

  .text-uppercase {
    text-transform: uppercase;
  }

  .fs-025 {
    font-size: 0.25em;
  }

  .fs-05 {
    font-size: 0.5em;
  }

  .fs-075 {
    font-size: 0.75em;
  }

  .fs-085 {
    font-size: 0.85em;
  }

  .fs-1 {
    font-size: 1em;
  }

  .fs-125 {
    font-size: 1.25em;
  }

  .fs-15 {
    font-size: 1.5em;
  }

  .fs-175 {
    font-size: 1.75em;
  }

  .fs-2 {
    font-size: 2em;
  }

  .d-flex {
    display: flex;
  }

  .flex-row {
    flex-direction: row;
  }

  .flex-column {
    flex-direction: column;
  }

  .justify-center {
    justify-content: center;
  }

  .justify-between {
    justify-content: space-between;
  }

  .justify-around {
    justify-content: space-around;
  }

  .justify-start {
    justify-content: flex-start;
  }

  .justify-end {
    justify-content: flex-end;
  }

  .align-center {
    align-items: center;
  }

  .align-start {
    align-items: flex-start;
  }

  .align-end {
    align-items: flex-end;
  }

  .fw-300 {
    font-weight: 300;
  }

  .fw-400 {
    font-weight: 400;
  }

  .fw-500 {
    font-weight: 500;
  }

  .fw-600 {
    font-weight: 600;
  }

  .fw-700 {
    font-weight: 700;
  }

  .fw-800 {
    font-weight: 800;
  }

  .fw-900 {
    font-weight: 900;
  }

  .ph-2 {
    padding-top: 0.75em;
    padding-bottom: 0.75em;
  }

  .pv-1 {
    padding-left: 1em;
    padding-right: 1em;
  }

  .content-wrapper {
    background: #F0F0F0;
  }

  .content-wrapper .router-view {
    padding: 1%;
  }

  .text-green {
    color: #49A25A;
  }

  .text-dark {
    color: #5B5B5B;
  }

  .text-semidark {
    color: #808184;
  }

  .text-semilight {
    color: #ACADAE;
  }

  .text-light {
    color: #BFBEBE;
  }

  .text-ultralight {
    color: #CBCBCB;
  }

  .btn {
    background: #F0F0F0;
    border-radius: 4px;
    padding: 10px 12.5px;
    border: 0;
    transition: all 0.3s cubic-bezier(.25, .8, .25, 1);
    cursor: pointer;
  }

  .btn-green {
    background: #49A25A !important;
    padding: 24px 18px;
    cursor: pointer;
  }

  .btn.active {
    background: #575757;
    color: #fff;
  }

  .btn:hover {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
  }

  .section-intro {
    width: 100%;
    background: #fff;
    border-radius: 4px;
    padding: 15px 20px;
  }

  .section-content {
    width: 100%;
    height: 100%;
  }

  .section-intro .deal-financials {
    max-width: 27%;
  }

  .section-map-and-cards {
    width: 100%;
  }

  .map {
    width: 49%;
    height: 423px;
    border-radius: 8px;
    background: #fafafa;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;

    .map-img {
      width: 1600px;
      height: 900px;
    }

    .building-img {
      height: 100%;
      width: auto;
    }
  }

  .card {
    width: 24.5%;
    background: #fff;
    padding: 0.75em 1em;
    border-radius: 8px;
  }

  .card-divider {
    width: calc(100% + 2em);
    margin-left: -1em;
    background: #eee;
    height: 4px;
  }

  .vs-slider--circle {
    background: #49A25A;
    border-color: #49A25A;
    top: -5px;
  }

  .vs-slider-line-one {
    background: #49A25A;
  }

  .vs-slider--circle-text {
    background: #49A25A;
  }

  .vs-slider {
    height: 8px;
  }

  .holding-period button {
    width: 24%;
  }

  .investment-type button {
    width: 49%;
  }

  .section-chart {
    width: 100%;
    background: #fff;
    border-radius: 4px;
    padding: 15px 20px;
  }

  .section-chart > .line-chart {
    width: 49%;
  }

  .section-chart > .investments-returns {
    width: 24.5%;
    padding: 0em 1em;
  }

  .section-chart > .donut-chart {
    width: 24.5%;
    padding: 0em 1em;
  }

  .border-left {
    position: relative;
    padding-left: 12px;
  }

  .border-left::before {
    content: "";
    position: absolute;
    height: 80%;
    width: 2px;
    border: 1px solid #000;
    background: #000;
    border-radius: 12px;
    top: 5%;
    left: 0;
  }

  .border-left-yellow::before {
    border: 1px solid #EFBC45;
    background: #EFBC45;
  }

  .border-left-blue:before {
    border: 1px solid #6299CE;
    background: #6299CE;
  }

  .border-left-green:before {
    border: 1px solid #49A258;
    background: #49A258;
  }

  .section-cards {
    width: 100%;
  }

  .section-info .building-information {
    width: 49.5%;
    background: #fff;
    padding: 0.75em 1em;
    border-radius: 8px;
  }

  .section-info .building-documents {
    width: 24.5%;
    background: #fff;
    padding: 0.75em 1em;
    border-radius: 8px;
  }

  .section-info .deal-documents {
    width: 24.5%;
    background: #fff;
    padding: 0.75em 1em;
    border-radius: 8px;
  }

  .section-process {
    width: 100%;
    background: #fff;
    padding: 0.75em 1em;
  }

  .progress-bar {
    width: 100%;
    margin-top: 4em;
    margin-bottom: 2em;
  }

  .progress-bar > .line-outer {
    width: 100%;
    background: #eee;
    height: 20px;
    border-radius: 12px;
  }

  .progress-bar > .line-outer > .line-inner {
    width: 32%;
    background: #49A25A;
    height: 20px;
    border-radius: 12px;
  }

  .section-tabs {
    width: 100%;
    background: #fff;
    padding: 0.75em 1em;
  }

  .section-tabs .info {
    width: 24.5%;
  }

  .tabbed-card {
    width: 24.5%;
    border-radius: 12px;
  }

  .tabbed-card-header {
    background: #23577C;
    padding: 1em;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
  }

  .tabbed-card-controls {
    background: #1E4E6D;
    padding: 0.5em 1em;
  }

  .tabbed-card-body {
    background: #3579B2;
    padding: 1em;
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
  }

  @media only screen and (max-width: 1366px) {
    .section-map-and-cards .map {
      width: 100%;
      height: 500px;
      margin-bottom: 1em;
    }
    .section-map-and-cards .card {
      width: 49%;
    }
  }

  @media only screen and (max-width: 1200px) {
    .section-tabs .info {
      width: 100%;
      margin-bottom: 2em;
    }
    .section-tabs .tabbed-card {
      width: 32%;
    }
    .section-tabs .info .mtop-2 {
      width: 30%;
      margin-left: auto;
      margin-right: auto;
    }
    .section-tabs .info .mtop-1 {
      width: 30%;
      margin-left: auto;
      margin-right: auto;
    }
  }

  @media only screen and (max-width: 991px) {
    .section-map-and-cards .map {
      height: 400px;
    }
    .section-tabs .tabbed-card {
      width: 60%;
      margin: 0 auto;
      margin-bottom: 1em;
    }
    .section-cards .card {
      width: 49%;
      margin-bottom: 1em;
    }
    .section-info .building-information {
      width: 100%;
      margin-bottom: 1em;
    }
    .section-info .building-documents {
      width: 49%;
    }
    .section-info .deal-documents {
      width: 49%;
    }
    .section-process {
      flex-direction: column;

      .progress {
        width: 100%;
      }
    }
  }

  @media only screen and (max-width: 768px) {
    .section-chart .line-chart {
      width: 100%;
      height: 300px;
      margin-bottom: 1em;
    }
    .section-chart .donut-chart {
      width: 49%;
    }
    .section-chart .investments-returns {
      width: 49%;
    }
  }

  @media only screen and (max-width: 700px) {
    .section-map-and-cards .map {
      height: 300px;
    }
    .section-intro > div {
      width: 49%;
    }
    .section-intro .location {
      align-items: flex-end;
      display: flex;
      flex-direction: column;
    }
    .section-process {
      flex-direction: column;
    }
    .section-process > .d-flex {
      margin: 0 auto;
    }
    .section-process > .d-flex > .d-flex {
      flex-direction: column;
    }
    .section-process > .d-flex > .d-flex > div {
      margin-bottom: 1em;
    }
    .section-map-and-cards .card {
      width: 100%;
      margin-bottom: 1em;
    }
    .section-tabs .tabbed-card {
      width: 100%;
    }
  }

  @media only screen and (max-width: 616px) {
    .section-intro > div {
      width: 100%;
      max-width: 100% !important;
    }
    .section-cards .card {
      width: 100%;
    }
    .section-chart .donut-chart {
      width: 100%;
      height: 300px;
    }
    .section-chart .investments-returns {
      width: 100%;
    }
    .section-tabs .info .mtop-2 {
      width: 100%;
    }
    .section-tabs .info .mtop-1 {
      width: 100%;
    }
    .section-info .building-information > .d-flex > div {
      width: 100% !important;
    }
    .section-info .building-documents {
      width: 100%;
      margin-bottom: 1em;
    }
    .section-info .deal-documents {
      width: 100%;
    }
    .section-buttons {
      flex-direction: column;
    }
  }

  .agree-popup {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }

  .con-vs-popup .vs-popup--content {
    height: auto;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .vs-dialog-cancel-button {
    display: none;
  }
  .border-none{
    .vs-con-input{
      input{
        border: none !important;
        box-shadow: none !important;
        font-size: 1.1em !important;
        font-weight: 600 !important;
        color: #808184 !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        padding-top: 0.1em !important;
      }
    }
  }
  .section-tabs:nth-child(2){
    margin-left: 0 !important;
  }
  .terms-text{
    color: #49A25A;
  }
</style>
