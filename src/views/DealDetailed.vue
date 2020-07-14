<template>
  <div v-if="this.deal.building" class="flex flex-wrap">
    <div class="flex w-full flex-wrap lg:flex-no-wrap">
      <div class="col-wrapper building-info lg:w-1/2 w-full flex flex-wrap mb-10 lg:mb-0 lg:mr-8">
        <div class="location-info w-full flex flex-col justify-center items-start mb-8">
          <span>{{this.deal.title}}</span>
          <span
            v-if="
              this.deal.privacy === 'Public' ||
                this.deal.userAccess.includes(
                  this.$store.state.userObject.id
                ) ||
                this.deal.owner === this.$store.state.userObject.id
            "
          >{{ this.deal.building.name }}</span>
          <span
            v-if="
              this.deal.privacy === 'Public' ||
                this.deal.userAccess.includes(
                  this.$store.state.userObject.id
                ) ||
                this.deal.owner === this.$store.state.userObject.id
            "
          >{{ this.deal.building.addres }}</span>
          <span>{{ this.deal.building.city }}, {{ this.deal.building.state }}</span>
          <span class="info-display">
            <span class="font-bold">Loan Amount:</span>
            {{
            (this.deal.dollarValues - this.bidAmount).toLocaleString(
            "en-US",
            { style: "currency", currency: "USD" }
            )
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Loan Term:</span>
            {{ loanTerm }}
          </span>
          <span class="info-display">
            <span class="font-bold">p Months:</span>
            {{ pMonths }}
          </span>
          <span class="info-display">
            <span class="font-bold">Monthly interest rate:</span>
            {{ (monthlyRate * 100).toFixed(2) }}%
          </span>
          <span class="info-display">
            <span class="font-bold">Total Debt Service:</span>
            {{
            debtService.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Monthly Payment:</span>
            {{
            monthlyPayment.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Balance After N Months:</span>
            {{
            balanceAfterN.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Mortgage:</span>
            {{
            mortgage.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Total SF:</span>
            {{ totalSF }} sf
          </span>
          <span class="info-display">
            <span class="font-bold">Avg Unit SF:</span>
            {{ totalSF / (this.unitCount) }} sf
          </span>
          <span class="info-display">
            <span class="font-bold">Average Rent Per Unit Per Month:</span>
            {{
            moRentUnit.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Total Operating Expenses:</span>
            {{
            totalOperatingExpenses.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Rental Income / Year:</span>
            {{
            rentalIncome.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Net Operating Income:</span>
            {{
            noi.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Sale Price In {{ holdPeriod }} years:</span>
            {{
            salePrice.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Cap Rate In {{ holdPeriod }} years:</span>
            {{ (futureCapRate * 100).toFixed(2) }}%
          </span>
          <span class="info-display">
            <span class="font-bold">Cash Flow Per Year:</span>
            {{
            yearCashFlow.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Appreciation Per Year:</span>
            {{
            yearAppreciation.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Cash Flow In {{ holdPeriod }} years:</span>
            {{
            allCashFlow.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Appreciation In {{ holdPeriod }} years:</span>
            {{
            allAppreciation.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Total Return On Investment:</span>
            {{
            totalReturnOnInvestment.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Cash Invested:</span>
            {{
            cashInvested.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Gain On Sale:</span>
            {{
            gainOnSale.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Rent Per SF:</span>
            {{
            rentPerSF.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Sale Per SF:</span>
            {{
            salePerSF.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Purchase Per SF:</span>
            {{
            purchaseSF.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Total Return With Principal:</span>
            {{
            totalReturnWithPrincipal.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Total Return Without NOI:</span>
            {{
            totalReturnIncomeWithoutNoi.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
          <span class="info-display">
            <span class="font-bold">Total Return Percentage:</span>
            {{
            (totalReturnPercentage * 100).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}%
          </span>
          <span class="info-display">
            <span class="font-bold">Rental Income Per SF Per Year:</span>
            {{
            rentPerSfPerYear.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>

          <span
            class="access-list-container flex flex-col"
            v-if="
              this.deal.privacy === 'Public' ||
                this.deal.userAccess.includes(
                  this.$store.state.userObject.id
                ) ||
                this.deal.owner === this.$store.state.userObject.id
            "
          >
            <span>
              <span class="font-bold">Total units in this deal:</span>
              {{ unitCount }}
            </span>
            <span>
              <span class="font-bold">Total square footage:</span>
              {{ totalSF }} m2
            </span>
            <span class="font-bold">
              {{
              (deal.dollarValues / totalSF).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              })
              }}/sf
            </span>
            <span v-if="discount">
              <span class="font-bold">Your personal discount:</span>
              {{
              deal.discount.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              })
              }}
            </span>
            <span v-if="deal.rentalApproval">
              <span class="font-bold">Rental Allowed:</span> Yes
            </span>
            <span v-else>
              <span class="font-bold">Rental Allowed:</span> No
            </span>
          </span>
        </div>
        <VueSlickCarousel
          :asNavFor="$refs.thumbs"
          class="page-carousel carousel-main w-full"
          ref="main"
          v-bind="configCarousel.main"
          v-if="this.images.length > 0"
        >
          <div :key="index" class="slide" v-for="(image, index) in this.images">
            <img :src="image" />
          </div>
        </VueSlickCarousel>

        <VueSlickCarousel
          :asNavFor="$refs.main"
          class="page-carousel carousel-thumbnails w-full"
          ref="thumbs"
          v-bind="configCarousel.thumbnail"
          v-if="this.images.length > 0"
        >
          <div
            :key="index"
            @click="clickOnSlide(index)"
            class="slide"
            v-for="(image, index) in this.images"
          >
            <img :src="image" class="cursor-pointer" />
          </div>
        </VueSlickCarousel>
      </div>
      <div class="money-info lg:w-1/2 w-full flex flex-col items-center col-wrapper">
        <div
          class="flex flex-col align-center text-center lg:text-left w-full mb-8 lg:mb-0"
          v-if="
            !this.deal.userAccess.includes(this.$store.state.userObject.id) &&
              !(this.deal.owner === this.$store.state.userObject.id) &&
              !(this.deal.privacy === 'Public')
          "
        >
          <p
            class="mb-5 text-lg self-center"
            v-if="
              !this.$store.state.userObject.accessRequests.includes(
                this.$route.params.id
              )
            "
          >
            To view full information on this deal please send an access request
            to owner of this deal
          </p>
          <vs-button
            :disabled="
              this.$store.state.userObject.accessRequests != null &&
                this.$store.state.userObject.accessRequests.includes(
                  this.$route.params.id
                )
            "
            @click="popupActive = true"
            class="self-center w-full text-lg lg:w-1/2"
          >Request Access</vs-button>
          <vs-popup class="agree-popup"  title="Request access" :active.sync="popupActive">
            <p>
              Do you really want to request access to this deal?
            </p>
            <vs-checkbox v-model="agree">I agree</vs-checkbox>
            <vs-button :disabled="!agree" @click="requestAccess()" color="primary" type="filled">Request Access</vs-button>
          </vs-popup>
          <span
            class="self-center mt-2 text-lg"
            v-if="
              this.$store.state.userObject.accessRequests.includes(
                this.$route.params.id
              )
            "
          >You have requested access</span>
        </div>

        <div class="money-wrapper" v-if="hasAccess()">
          <div class="investment-type w-full flex">
            <button
              @click="investmentType = 2"
              class="invest-type-btn w-1/2 flex justify-center"
              v-bind:class="investmentType === 2 ? 'btn-active' : 'btn-na'"
            >
              <p>
                <span class="font-bold">Investment Type:</span> $ per SF
              </p>
            </button>
            <button
              @click="investmentType = 1"
              class="invest-type-btn type-selected w-1/2 flex justify-center"
              v-bind:class="investmentType === 1 ? 'btn-active' : 'btn-na'"
            >
              <p>
                <span class="font-bold">Investment Type:</span> RENTAL
              </p>
            </button>
          </div>
          <div class="bid flex w-full flex">
            <div class="adjust flex flex-col w-1/2">
              <div class="price">
                <span>Open House Price</span>
                <p>
                  {{
                  deal.dollarValues.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  })
                  }}
                  <span>
                    {{
                    (deal.dollarValues / totalSF).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                    })
                    }}/sf
                  </span>
                </p>
                <span>
                  <span>Initial Investment:</span>
                  {{
                  cashInvested.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  })
                  }}
                </span>
              </div>
              <div class="sliders">
                <div class="mt-12">
                  <div class="flex w-full justify-between">
                    <label>Purchase Price</label>
                    <label>
                      {{
                      deal.dollarValues.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                      })
                      }}
                    </label>
                  </div>
                  <vs-slider
                    :disabled="overrideBid"
                    :max="Math.floor((dollarValuesInitial * 2) / 100000)"
                    :min="Math.floor(dollarValuesInitial / 100000)"
                    text-fixed="00000"
                    v-model="localDollarValues"
                  ></vs-slider>
                </div>
                <div class="mt-12">
                  <div class="flex w-full justify-between">
                    <label>Down Payment</label>
                    <label>{{ downPayment }}%</label>
                  </div>
                  <vs-slider :disabled="overrideBid" :max="100" :min="20" v-model="downPayment"></vs-slider>
                </div>
                <div
                  class="flex justify-between items-center mt-12 mb-4"
                  v-if="investmentType === 1"
                >
                  <span class="font-bold">Rent</span>
                  <span v-if="rent === 1">
                    {{
                    (this.deal.rentalAssumptions).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                    })
                    }}
                  </span>
                  <span v-if="rent === 2">
                    {{
                    (this.deal.rentalAssumptions * 12).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                    })
                    }}
                  </span>
                  <vs-input v-if="rent === 3" v-money="money" v-model="customRent" />
                </div>
                <div class="btn-group flex justify-center" v-if="investmentType === 1">
                  <vs-button
                    :color="rent === 1 ? '#FBBF81' : '#FDDFC0'"
                    :disabled="this.investmentType === 1"
                    @click="rent = 1"
                    class="left-btn w-1/2"
                  >Est. Market</vs-button>
                  <vs-button
                    :color="rent === 3 ? '#FBBF81' : '#FDDFC0'"
                    @click="rent = 3"
                    class="right-btn w-1/2"
                  >Custom</vs-button>
                </div>
                <vx-input-group class="mb-3 mt-8">
                  <template slot="prepend">
                    <div class="prepend-text bg-primary">
                      <span>$</span>
                    </div>
                  </template>

                  <vs-input :disabled="true" v-if="!overrideBid" v-model="bidAmount" />
                  <vs-input
                    v-model="manualBid"
                    v-else
                  ></vs-input>
                </vx-input-group>
                <vs-checkbox :disabled="this.investmentType === 1" class="mb-4" v-model="overrideBid">Manual Bid</vs-checkbox>
                <div>
                  <vs-button @click="printLinks()" class="w-full mb-2">Review Bid</vs-button>
                  <vs-button @click="assumptionsWait()" class="w-full mt-4">Save Assumptions</vs-button>
                </div>
              </div>
            </div>
            <div class="bid-subtotal w-1/2">
              <div class="actions flex w-full justify-around mb-10">
                <button @click="copyLink()" class="action-button">
                  <span>Share</span>
                  <feather-icon icon="Share2Icon" svgClasses="w-4 h-4" />
                </button>
                <button @click="addToFavorites(deal.id)" class="action-button">
                  <span
                    v-if="
                      !this.$store.state.userObject.favorites.includes(deal.id)
                    "
                  >Save</span>
                  <span v-else>Unsave</span>
                  <feather-icon icon="HeartIcon" svgClasses="w-4 h-4" />
                </button>
              </div>
              <div class="flex justify-between mb-5">
                <span class="font-bold">Total Return</span>
                <span>{{ totalReturn }}</span>
              </div>
              <div class="btn-group flex justify-center mb-4 years">
                <vs-button
                  :color="holdPeriod === 5 ? '#FBBF81' : '#FDDFC0'"
                  @click="holdPeriod = 5"
                  class="left-btn"
                >5 Yrs</vs-button>
                <vs-button
                  :color="holdPeriod === 10 ? '#FBBF81' : '#FDDFC0'"
                  @click="holdPeriod = 10"
                  class="mid-btn"
                >10 Yrs</vs-button>
                <vs-button
                  :color="holdPeriod === 20 ? '#FBBF81' : '#FDDFC0'"
                  @click="holdPeriod = 20"
                  class="mid-btn"
                >20 Yrs</vs-button>
                <vs-button
                  :color="holdPeriod === 30 ? '#FBBF81' : '#FDDFC0'"
                  @click="holdPeriod = 30"
                  class="right-btn"
                >30 Yrs</vs-button>
              </div>
              <div class="flex justify-between calculated">
                <span class="font-medium">Annualized Return</span>
                <span>{{ (totalAnnualizedReturn * 100).toFixed(2) }}%</span>
              </div>
              <div class="flex justify-between calculated">
                <span class="font-medium">Total Return</span>
                <span>{{ (totalReturnPercentage * 100).toFixed(2) }}%</span>
              </div>
              <div class="flex justify-between calculated">
                <span class="font-medium">Appreciation</span>
                <span>{{ projectedAppreciation }}%</span>
              </div>
              <div class="flex justify-between calculated" v-if="investmentType === 1">
                <span class="font-medium">Cap Rate</span>
                <span>{{ (capRate * 100).toFixed(2) }}%</span>
              </div>
              <div class="flex justify-between calculated" v-if="investmentType === 1">
                <span class="font-medium">Sale Price In {{holdPeriod}} years</span>
                <span>
                  {{
            salePrice.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
                </span>
              </div>
              <div class="flex justify-between calculated" v-if="investmentType === 1">
                <span class="font-medium">Cash Flow</span>
                <span>
                  {{
                  yearCashFlow.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  })
                  }}
                </span>
              </div>
              <div class="w-full">
                <p v-if="deal.rentalApproval">
                  <span class="font-bold">Short term rentals allowed:</span> Yes
                </p>
                <p v-else>
                  <span class="font-bold">Short term rentals allowed:</span> No
                </p>
                <p>
                  <span class="font-bold">Fee Simple:</span> Yes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts-wrapper w-full" :key="pMonths">
    <div class="charts flex flex-wrap w-full justify-between" v-if="investmentType == 1" :key="noi">
      <doughnut-chart :chartdata="chartData"
                      :options="options" class="w-full lg:w-5/12" :key="chartAppreciation"></doughnut-chart>
      <stacked-chart :chartdata="lineData" :options="optionsLines" class="w-full lg:w-5/12" :key="lineData.datasets[2].data"></stacked-chart>
    </div>
    </div>
    <div
      :key="docLinks.length"
      class="w-full flex flex-wrap justify-around"
      v-if="memorandumLink != '' || docLinks.length > 0"
    >
      <h1 class="w-full text-center mb-4">Documents</h1>
      <div @click="viewBrochure(memorandumLink)" class="w-5/12 border-pdf pdf-wrapper m-2">
        <pdf :src="memorandumLink" class></pdf>
      </div>
      <div
        @click="viewBrochure(item)"
        class="w-5/12 h-auto border-pdf pdf-wrapper m-2"
        v-for="item in docLinks"
      >
        <pdf :src="item" class></pdf>
      </div>
    </div>
    <div class="flex flex-wrap w-full cards-info" v-if="hasAccess()">
      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5" v-if="investmentType === 1">
        <div class="card-wrapper">
          <span>Estimated rental income in this building</span>
          <span class="value">
            {{
            (rentPerSfPerYear / 12).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
            per sf Condos.com
          </span>
          <!-- <span class="value">$2.25 seller estimate</span> -->
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5" v-if="investmentType === 1">
        <div class="card-wrapper">
          <span>Estimated NOI</span>

          <span class="value">
            {{
            noi.toLocaleString("en-US", { style: "currency", currency: "USD" })
            }}
          </span>
          <vs-button @click="rentExpAssumptions" class="w-full rounded-full" color="#fbbf81">DETAILS</vs-button>
          <vs-prompt
            :active.sync="activePrompt"
            @accept
            @cancel="discardRentAssumptions"
            @close="discardRentAssumptions"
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

                  <vs-input v-money="money" v-model="estRentFormatted" />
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

                  <vs-input v-model="vacancy" />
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

                  <vs-input v-money="money" v-model="propertyTaxFormatted" />
                </vx-input-group>
              </div>
              <div class="assumption-input w-full">
                <span>
                  Property
                  <br />Management
                </span>
                <vx-input-group class>
                  <template slot="prepend">
                    <div class="prepend-text bg-primary">
                      <span>$</span>
                    </div>
                  </template>

                  <vs-input v-money="money" v-model="managementFormatted" />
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

                  <vs-input v-money="money" v-model="repairsFormatted" />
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

                  <vs-input v-money="money" v-model="insuranceFormatted" />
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

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5" v-if="investmentType === 1">
        <div class="card-wrapper">
          <span>Current Cap Rate</span>
          <span class="value">{{ (capRate * 100).toFixed(2) }}%</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5" v-if="investmentType === 1">
        <div class="card-wrapper">
          <span>Days on Market</span>
          <span class="value">{{ from_now }}</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Carrying Cost</span>
          <span class="value">
            {{
            (totalOperatingExpenses / totalSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}/sf
          </span>
          <span class="value">
            {{
            totalOperatingExpenses.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
            total for the unit
          </span>
          <vs-button
            @click="purchaseAssumptions"
            class="w-full rounded-full"
            color="#fbbf81"
          >DETAILS</vs-button>
          <vs-prompt
            :active.sync="activePrompt2"
            @accept
            @cancel="discardAssumptions"
            @close="discardAssumptions"
            title="Edit Assumptions"
          >
            <div class="w-full">
              <div class="assumption-input w-full">
                <span>Property Tax</span>
                <vx-input-group class>
                  <template slot="prepend">
                    <div class="prepend-text bg-primary">
                      <span>$</span>
                    </div>
                  </template>

                  <vs-input v-money="money" v-model="propertyTaxFormatted" />
                </vx-input-group>
              </div>
              <div class="assumption-input w-full">
                <span>
                  Property
                  <br />Management
                </span>
                <vx-input-group class>
                  <template slot="prepend">
                    <div class="prepend-text bg-primary">
                      <span>$</span>
                    </div>
                  </template>

                  <vs-input v-money="money" v-model="managementFormatted" />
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

                  <vs-input v-money="money" v-model="repairsFormatted" />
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

                  <vs-input v-money="money" v-model="insuranceFormatted" />
                </vx-input-group>
              </div>
            </div>
          </vs-prompt>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Retail Price /sf</span>
          <span class="value">
            {{
            (marketPrice / totalSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Purchase Discount</span>
          <span class="value">{{ purchaseDiscount.toFixed(2) * 100 }}%</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Price Last Unit Traded for</span>
          <span class="value">{{(deal.building.lastSaleAmount).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })}} Total</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Last Sale Amount</span>
          <span class="value">{{(deal.building.lastSaleAmount / deal.building.lastSaleSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })}}/sf</span>
          <span class="value">{{(deal.building.lastSaleAmount).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })}} Total</span>
          <span>Date of sale:</span>
          <datepicker placeholder="Select Date" v-model="deal.building.lastSaleDate" class="w-full datepicker"></datepicker>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Total sf in building</span>
          <span class="value">
            {{deal.building.totalSfForSale}}
          </span>
          <span>Total SF Available for sale</span>
          <span class="value">
            {{ totalSF }} sf = {{ ((totalSF / deal.building.totalSfForSale) * 100).toFixed(2) }}%
            of total building
          </span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Total Value of SF Available for Sale</span>
          <span class="value">{{deal.building.totalSfValue.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })}}</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Investment Target /sf</span>
          <vs-input v-money="money" v-model="personalInvestmentTarget" />
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Return on Investment /sf</span>
          <span class="value">
            {{
            (totalReturnOnInvestment / totalSF).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Market Price</span>
          <span class="value">
            {{
            marketPrice.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Projected Annual Appreciation</span>
          <span class="value">{{ projectedAppreciation }}%</span>
        </div>
      </div>
      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Holding Period</span>
          <span class="value">{{ holdPeriod }} years</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Final Sale Price</span>
          <span class="value">
            {{
            salePrice.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5" v-if="investmentType === 1">
        <div class="card-wrapper">
          <span>Total Return on Asset (with rental income)</span>
          <span class="value">
            {{
            totalReturnOnInvestment.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Total Return on Asset (without rental income)</span>
          <span class="value">
            {{
            allAppreciation.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            })
            }}
          </span>
        </div>
      </div>
    </div>
    <div class="contact-us card w-full flex-col">
      <p>Condos.com Incentive</p>
      <p>CONTACT US TO LEARN MORE</p>
    </div>
    <div class="w-full" v-if="hasAccess()">
      <h1 class="w-full text-center mb-4">Units In This Deal</h1>
      <div class="deal-units w-full flex justify-around flex-wrap">
        <condos-unit-card
          :unit="unit.unit"
          :key="unit.unit.id"
          v-for="(unit,index) in this.deal.units.items "
        ></condos-unit-card>
      </div>
    </div>
    <div class="about-section w-full">
      <div class="about-unit w-full">
        <div class="section-header w-full flex justify-center">The Buying Process</div>
        <div class="about flex justify-center">
          <div class="characteristics lg:w-7/12 flex flex-col">
            <div class="header w-full">
              <span class="header">Property Characteristiscs</span>
              <span class="view">View Details</span>
            </div>
            <div class="flex flex-col sm:flex-row">
              <div class="buttons flex flex-col w-full sm:w-5/12 lg:w-1/3 pr-5">
                <vs-button class="float-right options-btn w-full" color="#fbbf81">Open House</vs-button>
                <vs-button
                  class="float-right options-btn w-full"
                  color="#fbbf81"
                >Inspection Contingency</vs-button>
                <vs-button
                  class="float-right options-btn w-full"
                  color="#fbbf81"
                >Roofstock Exclusive</vs-button>
                <vs-button
                  class="float-right options-btn w-full"
                  color="#fbbf81"
                >Roofstock Guarantee</vs-button>
              </div>
              <div class="desc w-full sm:w-1/2 lg:w-2/3">
                <p class="pl-3 text-2xl">Open House</p>
                <span class="inline-block pl-3">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. At
                  corporis impedit laudantium libero minima quis quo. Animi
                  deserunt, dolor dolorem facilis maxime minima minus, nihil
                  omnis quibusdam quisquam, sed temporibus!
                </span>
                <ul>
                  <li>
                    <span class="li-desc">Access of newest listings:</span>
                    <span>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Accusantium delectus deleniti dolore hic ipsum itaque
                      laborum minus, molestiae nisi porro ratione, reprehenderit
                      rerum saepe sed sint soluta unde veniam voluptatem!
                    </span>
                  </li>
                  <li>
                    <span class="li-desc">Engage sooner with sellers:</span>
                    <span>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Amet asperiores dignissimos expedita natus nostrum omnis
                      quasi vel, voluptates! Architecto, cumque dicta doloribus
                      magnam mollitia nemo quidem quod quos rem saepe.
                    </span>
                  </li>
                  <li>
                    <span class="li-desc">Tip - Make your bid more competitive:</span>
                    <span>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Assumenda consequatur dicta dolore eligendi enim,
                      explicabo facere impedit ipsam, iure laborum officia omnis
                      quaerat quisquam sed suscipit tempore ullam velit
                      voluptatem!
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div class="management flex flex-col lg:w-4/12 items-center">
            <span class="header w-full">Property Management</span>
            <div class="explain-card-wrapper">
              <div class="explain-card">
                <p>Why choose?</p>
                <span>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Accusamus animi aperiam dicta dolorum esse, exercitationem
                  fuga illo inventore ipsa nihil nisi odio odit pariatur
                  perferendis, quam quasi soluta, suscipit veniam?
                </span>
              </div>
            </div>
            <vs-button
              class="float-right options-btn w-1/2"
              color="#fbbf81"
              type="border"
            >View Options</vs-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import StarRating from "vue-dynamic-star-rating";
import {getDealNew, listDeals} from "../graphql/custom-queries";
import {onCreateNotification} from "../graphql/subscriptions";
import {listLeads} from "../graphql/queries";
import { API, graphqlOperation, Storage } from "aws-amplify";
import {
  createAccessRequest,
  updateUser,
  createNotification,
    createLead
} from "../graphql/mutations";
import VueSlickCarousel from "vue-slick-carousel";
import "vue-slick-carousel/dist/vue-slick-carousel.css";
import "vue-slick-carousel/dist/vue-slick-carousel-theme.css";
import moment from "moment";
import pdf from "vue-pdf";
import { VMoney } from "v-money";
import Datepicker from "vuejs-datepicker";
import CondosUnitCard from "../layouts/components/CondosUnitCard.vue";
import DoughnutChart from "../layouts/components/DoughnutChart.vue";
import StackedChart from "../layouts/components/StackedChart.vue";

export default {
  data() {
    return {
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
      downPayment: 20,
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
      money: {
        decimal: ".",
        thousands: ",",
        precision: 2,
        masked: false,
        prefix: "$"
      },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                animateRotate: false
            }
        },
        chartData: {
            datasets: [{
                data: [10, 20, 30],
                backgroundColor: ['#4285F4','#00A651','#FBBC04']
            }],

            // These labels appear in the legend and in the tooltips when hovering different arcs
            labels: [
                'Discount',
                'Appreciation',
                'NOI'
            ]
        },
        optionsLines: {
            tooltips: {
                callbacks: {
                    label: function(tooltipItem, data) {
                        var label = data.datasets[tooltipItem.datasetIndex].label || '';

                        if (label) {
                            label += ': ';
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
        lineChart: {
          discount: [],
            noi: [],
            appreciation: [],
        },
        lineData: {
            datasets: [{
                label: "Discount",
                fill: true,
                borderCapStyle: 'round',
                data: 1,
                backgroundColor: 'rgb(0,166,81)',
            }, {
                label: "Appreciation",
                fill: true,
                borderCapStyle: 'round',
                data: 1,
                backgroundColor: 'rgb(0,131,64)',

            }, {
                label: "NOI",
                fill: true,
                borderCapStyle: 'round',
                data: 1,

                backgroundColor: 'rgb(66,133,244)'
            }],
            labels: ['1', '2', 'NOI']
        },

    }
  },
  components: {
    StarRating,
    VueSlickCarousel,
    pdf,
    Datepicker,
    CondosUnitCard,
      DoughnutChart,
      StackedChart,
  },
  directives: { money: VMoney },
  methods: {
      async saveAssumptions() {
          this.$vs.loading({ background: "white" });
        let leadInput = {}
        if(this.overrideBid == true) {
            leadInput.manualBid = true;
            leadInput.bidAmount = this.manualBid;
        }
            leadInput.downPayment = this.downPayment;
            leadInput.purchasePrice = this.localDollarValues;

        if(this.rent == 3){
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
            graphqlOperation(createLead, { input: leadInput })
        );
      },
      assumptionsWait() {
          this.saveAssumptions().then(() => {this.$vs.loading.close()});
      },
      async checkLeads() {
          let buffer = await API.graphql(
              graphqlOperation(listLeads, {
                  limit: 1000,
                  filter: {
                      and: [
                          { userId: { eq: this.$store.state.userObject.id } },
                          { dealId: { eq: this.$route.params.id } },
                      ]
                  }
              })
          );
          let leadsArray = []
          //console.log(buffer);
          if(buffer.data.listLeads.items.length > 0){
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
      follow(){
        this.checkLeads().then(() => {this.getDeal()})

      },
    clickOnSlide(index) {
      this.$refs.thumbs.goTo(index);
    },
    hasAccess() {
      return (
        this.deal.privacy === "Public" ||
        this.deal.userAccess.includes(this.$store.state.userObject.id) ||
        this.deal.owner === this.$store.state.userObject.id
      );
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
    async getDeal() {
      this.$vs.loading({ background: "white" });
        this.holdPeriod = 5;
        ////console.log(this.lineChart.discount);
      this.deal = await API.graphql(
        graphqlOperation(getDealNew, { id: this.$route.params.id })
      );
      //console.log(this.deal);
      this.deal = this.deal.data.getDeal;
      this.loaded = true;

      this.lineChart.discount = new Array(60).fill(this.deal.discount);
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
        this.estRentFormatted = this.deal.rentalAssumptions * 1200;
      else this.estRentFormatted = this.deal.rentalAssumptions * 12;
        this.deal.unitNumbers.items.sort(this.dynamicSort('nickname'));
        this.deal.units.items.sort(this.dynamicSort('index'));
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
          item.unit.images.forEach(function(item) {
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
        getLinks.forEach(function(item) {
          Storage.get(item).then(result => readyLinks.push(result));
        });
        //////console.log(readyLinks);
        this.docLinks = readyLinks;
        //////console.log(this.docLinks);
      }
      this.images = imageLinks;
      let dv = this.deal.dollarValues;
      this.dollarValuesInitial = dv.toFixed(2);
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
    if(this.found == true){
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
              //console.log(this.manualBid);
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
        graphqlOperation(createAccessRequest, { input: request })
      );
      let updatedUser = {};
      updatedUser.id = this.$store.state.userObject.id;
      updatedUser.accessRequests = this.$store.state.userObject.accessRequests;
      //this.$store.commit("updateUserAccessRequests", this.$route.params.id);
      if (updatedUser.accessRequests === null) updatedUser.accessRequests = [];
      updatedUser.accessRequests.push(this.$route.params.id);
      ////console.log(this.$store.state.userObject.accessRequests);
      ////console.log(updatedUser);

      await API.graphql(graphqlOperation(updateUser, { input: updatedUser }));
      ////console.log(check);
      let notificationInput = {};
      notificationInput.notificationDealId = this.deal.id;
      notificationInput.notificationSenderId = this.$store.state.userObject.id;
      notificationInput.notificationUserId = this.deal.owner;
      notificationInput.type = 1;
      await API.graphql(
        graphqlOperation(createNotification, { input: notificationInput })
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
          graphqlOperation(updateUser, { input: updateFavorites })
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
          graphqlOperation(updateUser, { input: updateFavorites })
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
    discardAssumptions() {
      this.insurance = this.bufferInsurance;
      this.propertyTax = this.bufferTax;
      this.management = this.bufferManagement;
      this.repairs = this.bufferRepairs;
      this.bufferInsurance = 0;
      this.bufferTax = 0;
      this.bufferManagement = 0;
      this.bufferRepairs = 0;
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
    discardRentAssumptions() {
      this.insurance = this.bufferInsurance;
      this.propertyTax = this.bufferTax;
      this.management = this.bufferManagement;
      this.repairs = this.bufferRepairs;
      this.repairsFormatted = this.repairsFormBuffer;
      this.managementFormatted = this.managementFormBuffer;
      this.propertyTaxFormatted = this.propertyTaxFormBuffer;
      this.insuranceFormatted = this.insuranceFormBuffer;
      this.estRent = this.estRentBuffer;
      this.repairsFormBuffer = "";
      this.managementFormBuffer = "";
      this.propertyTaxFormBuffer = "";
      this.insuranceFormBuffer = "";
      this.bufferInsurance = 0;
      this.bufferTax = 0;
      this.bufferManagement = 0;
      this.bufferRepairs = 0;
      this.estRentBuffer = 0;
    }
  },
  watch: {
    customRent: function() {
      //////console.log(this.customRent);
      let buffer = this.customRent;
      if(typeof(buffer) != 'number'){
      buffer = buffer.replace(/,/g, "");
      buffer = buffer.replace(/\$/g, "");
      buffer = parseFloat(buffer);
      
      this.customRentFormatted = buffer;
      }
      //////console.log(buffer);
    },
    estRentFormatted: function() {
      let buffer = this.estRentFormatted;
       if(typeof(buffer) != 'number') {
            buffer = buffer.replace(/,/g, "");
            buffer = buffer.replace(/\$/g, "");
            buffer = parseFloat(buffer);
       
      this.estRent = buffer;
      }
    },
    insuranceFormatted: function() {
      let buffer = this.insuranceFormatted;
        ////console.log(buffer);
        if(typeof(buffer) != 'number') {
            buffer = buffer.replace(/,/g, "");
            buffer = buffer.replace(/\$/g, "");
            buffer = parseFloat(buffer);
       
      this.insurance = buffer;
      }
        ////console.log(this.insurance);
    },
    propertyTaxFormatted: function() {
      let buffer = this.propertyTaxFormatted;
        ////console.log(buffer);
        if(typeof(buffer) != 'number') {
            buffer = buffer.replace(/,/g, "");
            buffer = buffer.replace(/\$/g, "");
            buffer = parseFloat(buffer);
        
      this.propertyTax = buffer;
      }
        ////console.log(this.propertyTax);
    },
    managementFormatted: function() {
      let buffer = this.managementFormatted;
        ////console.log(buffer);
        if(typeof(buffer) != 'number') {
            buffer = buffer.replace(/,/g, "");
            buffer = buffer.replace(/\$/g, "");
            buffer = parseFloat(buffer);
        

      this.management = buffer;
      }
        ////console.log(this.management);
    },
    repairsFormatted: function() {
      let buffer = this.repairsFormatted;
      ////console.log(buffer);
        if(typeof(buffer) != 'number') {
            buffer = buffer.replace(/,/g, "");
            buffer = buffer.replace(/\$/g, "");
            buffer = parseFloat(buffer);
       

      this.repairs = buffer;
      }
        ////console.log(this.repairs);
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
      if (this.overrideBid === false)
        this.manualBid = (this.deal.dollarValues * this.downPayment) / 100;
    },
    manualBid: function() {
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
    totalSF: function() {
      this.buildingSF = this.totalSF;
    },
    investmentType: function() {
      if (this.investmentType === 2) this.rent = 1;
      if (this.investmentType === 1) {
        this.rent = 3;
        this.overrideBid = true;
        }
    },
    bidAmount: function() {
      this.loanAmount;
      this.loanTerm;
      this.pMonths;
      this.monthlyRate;
      this.debtService;
      this.monthlyPayment;
      this.balanceAfterN;
    },
      noi: function(){
        this.chartData.datasets[0].data[2] = Math.floor((this.noi / 12) * this.pMonths);
          this.chartData.datasets[0].data[0] = Math.floor(this.deal.discount);
          this.lineChart.noi = [];
          this.lineChart.noi[0] = this.noi / 12;
          //////console.log(this.lineChart.noi[0]);
          for(let i=1;i<this.pMonths;i++){
              this.lineChart.noi.push(Math.floor((this.noi / 12) + this.lineChart.noi[i-1]));
          }
          //0-discount 1-appr
          this.lineData.datasets[2].data = this.lineChart.noi;
          ////console.log(this.lineData.datasets[2].data);
      },
      pMonths: function() {
          this.chartData.datasets[0].data[2] = Math.floor((this.noi / 12) * this.pMonths);
          if(this.loaded === true) this.lineChart.discount = new Array(60).fill(this.deal.discount);
          this.lineData.labels = new Array(this.pMonths);
          this.lineData.datasets[0].data = new Array(this.pMonths).fill(this.deal.discount)
          for(let i = 0; i<this.pMonths; i++)
            this.lineData.labels[i] = i+1;
          ////console.log(this.lineData.discount);
      },
      chartAppreciation: function() {
        this.chartData.datasets[0].data[1] = Math.floor(this.chartAppreciation);
          this.lineChart.appreciation = [];
          for(let i=0;i<this.pMonths;i++){
        this.lineChart.appreciation.push(Math.floor((this.marketPrice * (Math.pow((1+ (this.projectedAppreciation / 100)), ((i+1) / 12)))) - this.marketPrice))
          }
          ////console.log(this.lineChart.appreciation);

          this.lineData.datasets[1].data = this.lineChart.appreciation;
      }
  },
  computed: {
    totalReturn() {
      return (
        this.deal.dollarValues *
        Math.pow(1 + this.projectedAppreciation / 100, this.holdPeriod).toFixed(
          2
        )
      ).toLocaleString("en-US", {
        style: "currency",
        currency: "USD"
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
      return (this.marketPrice * (Math.pow((1+ (this.projectedAppreciation / 100)), (this.pMonths / 12)))) - this.marketPrice;
    },
      unitCount() {
        let counter = 0;
        this.deal.units.items.forEach( (unit) => {
            counter += unit.quantity;
        })
          ////console.log(counter);
        return counter;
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
.unit-card {
  margin: 2%;
}

.card {
  margin: 2%;
  margin-left: 3%;
  display: flex;
  align-items: center;
  text-align: center;
  justify-content: center;
  background: #ffead2;
  border-radius: 20px;
  height: 220px;
}

.col-wrapper {
  max-width: 100%;
  @media screen and (max-width: 991px) {
    width: 100%;
  }
}

.carousel-main {
  .slide {
    height: 400px;
    //min-width: 700px;
    > img,
    > iframe {
      border-radius: 5px;
      max-width: 100%;
      height: 100%;
      object-fit: cover;
      width: 100%;
    }
  }

  margin-bottom: 15px;
  @media screen and (max-width: 767px) {
    height: 300px;
    .slide {
      height: 300px;
    }
  }
}

.carousel-thumbnails {
  overflow: hidden;

  .slick-slide {
    margin: 0 7px;
  }

  .slick-list {
    margin: 0 -7px;
  }

  .slick-track {
    display: flex;
  }

  .slide {
    overflow: hidden;
    border-radius: 3px;

    > img,
    > video {
      min-width: 150px;
      border-radius: inherit;
      max-width: 100%;
      max-height: 86px;
      object-fit: cover;
      object-position: center;
      height: 100%;
      cursor: pointer;
    }

    @media screen and (max-width: 576px) {
      > img,
      > video {
        min-width: initial;
      }
    }
  }
}

.invest-type-btn {
  border: 1px solid #fbbf81;
  color: white;
  background-color: white;
  height: fit-content;

  p {
    padding: 25px;
    font-size: 15px;
  }

  &:hover,
  &:focus {
    background: lighten($color: #fbbf81, $amount: 10%);
    color: white;
    border-color: lighten($color: #fbbf81, $amount: 10%);
  }
}

.invest-type-btn.type-selected {
  color: white;
  background-color: #fbbf81;
}

.con-vs-slider {
  min-width: unset;
}

.actions {
  display: flex;
  margin: 0 -7px;

  .action-button {
    display: inline-flex;
    background-color: #fbbf81;
    color: white;
    border: 0;
    align-items: center;
    padding: 8px 12px;
    border-radius: 25px;
    margin: 7px;
    cursor: pointer;

    span {
      font-weight: 500;
      font-size: 0.8rem;
    }

    svg {
      margin-left: 5px;
    }

    &:hover,
    &:focus {
      background-color: darken($color: #fbbf81, $amount: 10%);
    }
  }
}

.adjust {
  padding: 1rem;
}

.bid-subtotal {
  padding: 1rem;
}

.bid-subtotal .calculated {
  margin: 20px 0;
}

.left-btn {
  border-radius: 9999px;
}

.years .vs-button {
  font-size: 12px;
}

.btn-group .vs-button {
  font-size: 12px;
}

.right-btn {
  border-radius: 9999px;
}

.unit-info {
  position: relative;
}

.unit-picture {
  width: 300px;
  height: 200px;
  overflow: hidden;
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
}

.unit-stats {
  width: 300px;
  margin-top: -7px;
}

.save {
  position: absolute;
  right: 2%;
  top: 2%;
}

.stat {
  height: 50px;
  justify-content: space-evenly;
  border: 0.5px solid lightgray;
}

.stat span {
  margin-left: 5px;
}

.stat star-rating {
  margin-left: 5px;
}

.card-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.card-wrapper .value {
  font-weight: 700;
}

.address {
  display: flex;
  flex-direction: column;
  justify-conent: space-evenly;
  text-align: center;
  border-bottom-left-radius: 5px;
  border-bottom-right-radius: 5px;
}

.about {
  @media screen and (max-width: 992px) {
    flex-direction: column;
    .management {
      border-left: 0;
    }
  }
}

.about-section {
  margin-top: 30px;
  margin-bottom: 50px;
}

.section-header {
  font-size: 35px;
}

.header {
  font-size: 20px;
}

.characteristics {
  margin-top: 20px;
}

.border-pdf {
  border: 1px solid black;
}

.characteristics .view {
  font-size: 12px;
  margin-bottom: 3px;
  margin-left: 15px;
  color: #9d97e0;
  cursor: pointer;
}

.view:hover {
  color: #fbbf81 !important;
}

.management {
  margin-top: 20px;
  border-left: 1px solid #e6e6e6;
}

.management .header {
  margin-left: 20px;
  align-self: baseline;
}

.explain-card-wrapper {
  margin-left: 20px;
  margin-top: 15px;
  background: #f1f1fe;
  border-radius: 7px;
}

.explain-card {
  display: flex;
  flex-direction: column;
  margin: 15px;
}

.explain-card p {
  margin-bottom: 5px;
}

.explain-card span {
  margin-bottom: 2px;
}

.options-btn {
  color: #837cd0;
  margin-top: 15px;
}

.desc ul li {
  margin-bottom: 10px;
  margin-top: 10px;
  margin-left: 14px;
  margin-right: 8px;
}

.desc ul li::before {
  content: "\2022";
  color: #f5bf81;
  font-weight: 1000;
  display: inline-block;
  width: 1em;
  margin-left: -1em;
}

.li-desc {
  font-weight: 700;
}

.buttons .vs-button {
  margin: 20px 0;
  color: white;
}

.desc p {
  margin-top: 15px;
  margin-bottom: 10px;
  font-weight: 500;
  font-size: 16px;
}

.management .options-btn {
  margin-left: 20px;
}

.star-rating {
  margin-left: 5px;
}

.agile {
  width: 400px;
}

.agile .unit-picture {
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

.agile .unit-picture {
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
  transition-duration: 0.3s;
  width: 10px;
}

.agile__dot--current button,
.agile__dot:hover button {
  background-color: #fff;
}

.assumption-input {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
}

.fill-unit {
  display: flex;
  width: 100%;
  height: 200px;
  justify-content: center;
  align-items: center;
  background-color: lightgray;
}

.money-wrapper {
  min-width: 70%;
}

.btn-active {
  background-color: #fbbf81 !important;
}

.btn-na {
  background-color: #ffffff !important;
  color: #fbbf81 !important;
}

.pdf-wrapper {
  cursor: pointer;
}

.info-display {
  margin: 5px;
  margin-left: 0;
}

  .agree-popup{
    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }
  .con-vs-popup .vs-popup--content{
    height: 150px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
</style>
