<template>
  <div class="flex flex-wrap">
    <div class="flex w-full">
      <div class="building-info w-1/2 flex flex-wrap">
        <div class="location-info w-full flex flex-col justify-center items-center">
          <span>{{test_unit.buildingName.name}}</span>
          <span>{{test_unit.buildingName.address}}</span>
          <span>{{test_unit.buildingName.city}}</span>
          <span><span class="font-bold">Total units in this deal: </span>{{count}}</span>
          <span><span class="font-bold">Total square footage: </span>23000 m2</span>
          <span class="font-bold">175$/sf</span>
          <span v-if="discount"><span class="font-bold">Your personal discount: </span>5000$</span>
          <agile :nav-buttons="false" :autoplay-speed="3000" :speed="2500" :slides-to-show="5" fade pause-on-hover pause-on-dots-hover autoplay>
            <div class="slide">
              <img src="../../public/unit.jpg" class="unit-picture">
            </div>
            <div class="slide">
              <img src="../../public/unit-2.jpeg" class="unit-picture">
            </div>
            <div class="slide">
              <img src="../../public/unit-3.jpg" class="unit-picture">
            </div>
            <div class="slide">
              <img src="../../public/unit-4.png" class="unit-picture">
            </div>
            <div class="slide">
              <img src="../../public/unit-5.jpg" class="unit-picture">
            </div>
          </agile>
        </div>

      </div>
      <div class="money-info w-1/2 flex justify-center flex-col items-center">
          <div class="investment-type w-full flex">
            <div class="rental w-1/2 flex justify-center">
              <p><span class="font-bold">Investment Type:</span> RENTAL</p>
            </div>
            <div class="per-sf w-1/2  flex justify-center">
              <p><span class="font-bold">Investment Type:</span> $ per SF</p>
            </div>
          </div>
        <div class="bid flex w-full flex">
          <div class="adjust flex flex-col w-1/2">
            <div class="price">
              <span>Open House Price</span>
              <p>$60,000 <span>$175/sf</span></p>
              <span><span>Initial Investment: </span> $60,900</span>
            </div>
            <div class="sliders">
              <div class="mt-12"><vs-slider></vs-slider></div>
              <div class="mt-12"><vs-slider></vs-slider></div>
              <div class="flex justify-between mt-12">
                <span>Rent</span>
                <span>$900</span>
              </div>
              <div class="btn-group flex justify-center">
                <vs-button class="left-btn">Current</vs-button>
                <vs-button disabled class="mid-btn">Est. Market</vs-button>
                <vs-button disabled class="right-btn">Custom</vs-button>
              </div>
              <vx-input-group class="mb-8 mt-8">
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="title1" />
              </vx-input-group>
              <div>
                <vs-button class="w-full">Review Bid</vs-button>
              </div>
            </div>
          </div>
          <div class="bid-subtotal w-1/2">
            <div class="actions flex w-full justify-around mb-16">
              <div><span>Share</span> <feather-icon icon="Share2Icon" svgClasses="w-4 h-4" /></div>
              <div><span>Add to cart</span> <feather-icon icon="ShoppingCartIcon" svgClasses="w-4 h-4" /></div>
              <div><span>Save</span> <feather-icon icon="HeartIcon" svgClasses="w-4 h-4" /></div>
            </div>
            <div class="flex justify-between">
              <span>Total Return</span>
              <span>$26,829</span>
            </div>
            <div class="btn-group flex justify-center mb-4">
              <vs-button class="left-btn">5 Yrs</vs-button>
              <vs-button disabled class="mid-btn">10 Yrs</vs-button>
              <vs-button disabled class="mid-btn">20 Yrs</vs-button>
              <vs-button disabled class="right-btn">30 Yrs</vs-button>
            </div>
            <div class="flex justify-between calculated">
              <span>Annualized Return</span>
              <span>8.7%</span>
            </div>
            <div class="flex justify-between calculated">
              <span>Gross Yield</span>
              <span>18.0%</span>
            </div>
            <div class="flex justify-between calculated">
              <span>Appreciation</span>
              <span>1.4%</span>
            </div>
            <div class="flex justify-between calculated">
              <span>Cap Rate</span>
              <span>9.0%</span>
            </div>
            <div class="flex justify-between calculated">
              <span>Cash Flow</span>
              <span>$4,756</span>
            </div>
            <div class="w-full">
              <p><span class="font-bold">Short term rentals allowed:</span> Yes</p>
              <p><span class="font-bold">Fee Simple:</span> Yes</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex w-full charts">



    </div>


    <div class="flex flex-wrap w-full cards-info">

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Estimated rental income in this building</span>
          <span class="value">$2.20 per sf Condos.com</span>
          <span class="value">$2.25 seller estimate</span>
        </div>

      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Estimated NOI</span>

          <span class="value">$00.00</span>
        <vs-button  color="#fbbf81" class="w-full rounded-full" @click="activePrompt = true">DETAILS</vs-button>
          <vs-prompt
              @cancel="val=''"
              @accept="acceptAlert"
              @close="close"
              :active.sync="activePrompt"
              title="Edit Assumptions">
          <div class="w-full">
            <p>Income</p>
            <div class="assumption-input w-full">
              <span>Rent</span>
              <vx-input-group class="">
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="title1" />
              </vx-input-group>
            </div>
            <div class="assumption-input w-full">
              <span>Estimated Vacancy</span>
              <vx-input-group class="">
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="title1" />
              </vx-input-group>
            </div>
            <vs-divider></vs-divider>
            <div class="w-full flex justify-between items-center">
              <span>Expected Rent</span>
              <span class="value">$10,260</span>
            </div>

            <p class="mt-1">Expenses</p>
            <div class="assumption-input w-full">
              <span>Property Tax</span>
              <vx-input-group class="">
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="title1" />
              </vx-input-group>
            </div>
            <div class="assumption-input w-full">
              <span>Property <br>Management</span>
              <vx-input-group class="">
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="title1" />
              </vx-input-group>
            </div>
            <div class="assumption-input w-full">
              <span>Leasing Fees</span>
              <vx-input-group class="">
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="title1" />
              </vx-input-group>
            </div>
            <div class="assumption-input w-full">
              <span>HOA Fees</span>
              <vx-input-group class="">
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="title1" />
              </vx-input-group>
            </div>
            <div class="assumption-input w-full">
              <span>Insurance</span>
              <vx-input-group class="">
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="title1" />
              </vx-input-group>
            </div>
            <div class="assumption-input w-full">
              <span>Repairs & Maintainance</span>
              <vx-input-group class="">
                <template slot="prepend">
                  <div class="prepend-text bg-primary">
                    <span>$</span>
                  </div>
                </template>

                <vs-input v-model="title1" />
              </vx-input-group>
            </div>
          </div>
          </vs-prompt>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Current Cap Rate</span>
        <span class="value">5.7%</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Days on Market</span>
          <span class="value">32</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Carrying Cost</span>
          <span class="value">$00.00 /sf</span>
          <span class="value">$00.00 total for the unit</span>
          <vs-button  color="#fbbf81" class="w-full rounded-full" @click="activePrompt2 = true">DETAILS</vs-button>
          <vs-prompt
              @cancel="val=''"
              @accept="acceptAlert"
              @close="close"
              :active.sync="activePrompt2"
              title="Edit Assumptions">
            <div class="w-full">
              <div class="assumption-input w-full">
                <span>Property Tax</span>
                <vx-input-group class="">
                  <template slot="prepend">
                    <div class="prepend-text bg-primary">
                      <span>$</span>
                    </div>
                  </template>

                  <vs-input v-model="title1" />
                </vx-input-group>
              </div>
              <div class="assumption-input w-full">
                <span>Property <br>Management</span>
                <vx-input-group class="">
                  <template slot="prepend">
                    <div class="prepend-text bg-primary">
                      <span>$</span>
                    </div>
                  </template>

                  <vs-input v-model="title1" />
                </vx-input-group>
              </div>
              <div class="assumption-input w-full">
                <span>HOA Fees</span>
                <vx-input-group class="">
                  <template slot="prepend">
                    <div class="prepend-text bg-primary">
                      <span>$</span>
                    </div>
                  </template>

                  <vs-input v-model="title1" />
                </vx-input-group>
              </div>
              <div class="assumption-input w-full">
                <span>Insurance</span>
                <vx-input-group class="">
                  <template slot="prepend">
                    <div class="prepend-text bg-primary">
                      <span>$</span>
                    </div>
                  </template>

                  <vs-input v-model="title1" />
                </vx-input-group>
              </div>
            </div>
          </vs-prompt>
       </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Retail Price /sf</span>
          <span class="value">$00.00</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Investment Target /sf</span>
          <span class="value">$00.00</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Purchase Discount</span>
        <span class="value">5.7%</span>
       </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Price Last Unit Traded for</span>
          <span class="value">$00.00</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Last Sale Amount</span>
          <span class="value">per sf $00.00</span>
          <span class="value">Total $00.00</span>
          <span>Date of sale:</span>
          <span class="value">04/20/2020</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Total sf in building</span>
        <span class="value">200,000</span>
          <span>Total SF Available for sale</span>
          <span class="value">30,000 sf = X% of total building</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Total Value of SF Available for Sale</span>
          <span class="value">$30,000,000</span>
       </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Investment Target /sf</span>
          <span class="value">$500</span>
       </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Return on Investment /sf</span>
          <span class="value">$1,000</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Market Price</span>
          <span class="value">$00.00</span>
      </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Projected Annual Appreciation</span>
          <span class="value">20%</span>
      </div>

      </div>
      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Holding Period</span>
          <span class="value">5 years</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Final Sale Price</span>
          <span class="value">$150,000</span>
        </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Total Return on Asset (with rental income)</span>
          <span class="value">$00.00</span>
      </div>
      </div>

      <div class="card w-10/12 sm:w-1/2 md:w-1/3 xl:w-1/5">
        <div class="card-wrapper">
          <span>Total Return on Asset (without rental income)</span>
          <span class="value">$00.00</span>
      </div>
      </div>
    </div>
    <div class="contact-us card w-full flex-col">
      <p>Condos.com Incentive</p>
      <p>CONTACT US TO LEARN MORE</p>
    </div>

    <div class="deal-units w-full flex justify-around">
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
    <div class="about-section w-full">
      <div class="about-unit w-full">
        <div class="section-header w-full flex justify-center">The Buying Process</div>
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
        },
        methods: {
            unitCount() {
                for(var i = 0; i < this.test_unit.buildingName.unitCount.length; ++i){
                    this.count++;
                }
            }
        },
        created() {
            this.unitCount()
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