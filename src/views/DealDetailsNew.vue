<template>
<div class="ph-2 pv-1">
    <div class="section-intro br-12 d-flex justify-between flex-wrap">
        <div class="deal-financials">
            <div class="text-ultralight fs-125 fw-500">Deal Financials</div>
            <div class="text-dark fs-2 fw-600 lh-1 mt-025 mb-075">3 Units in Miami Beatch 23% Discount</div>
        </div>
        <div class="location mt-05">
            <div class="text-semilight text-uppercase fs-075 fw-500">Location</div>
            <div class="text-semidark fs-15 fw-600">Miami Beach</div>
            <div class="text-semidark fw-500">Florida, USA</div>
        </div>
        <div class="deal-summary mt-05">
            <div class="text-semilight text-uppercase fs-075 fw-500">Deal Summary</div>
            <div class="text-semidark fs-15 fw-600">6000 <span class="text-light">sq. ft.</span></div>
        <div class="text-semidark fs-15 fw-600">3 <span class="text-light">units</span></div>
            <div class="text-semidark fs-15 fw-600">Rentals <span class="text-light">Yes</span></div>
        </div>
        <div class="deal-number mt-05 d-flex flex-column align-end">
            <div class="text-semilight text-uppercase fs-075 fw-500">Deal Number</div>
            <div class="text-semidark fs-15 fw-600">CNDS-430121</div>
            <div class="text-semidark fw-500 mt-05">Add to favourites</div>
            <button class="btn mt-075 text-semidark">Request Access</button>
        </div>
    </div>
    <div class="section-map-and-cards br-12 d-flex justify-between mtop-1 flex-wrap">
        <div class="map"></div>
        <div class="card">
            <div class="title text-ultralight fs-125 fw-500">Deal Financials</div>
            <div class="w-100 d-flex justify-between mtop-1">
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Deal Price</div>
                    <div class="fs-2 fw-600 text-semidark">$5,000,000</div>
                </div>
                <div class="w-49 d-flex flex-column align-end">
                    <div class="text-semilight fs-125">6,000 sq.ft.</div>
                    <div class="text-semilight fs-125">$833/sq.ft.</div>
                </div>
            </div>
            <div class="card-divider mtop-1 mbottom-1"></div>
            <div class="d-flex justify-between">
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Market Price</div>
                    <div class="fs-175 fw-600 text-semidark">$6,500,000</div>
                </div>
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Deal Discount</div>
                    <div class="fs-175 fw-500 text-green">23%</div>
                </div>
            </div>
            <div class="text-uppercase fs-085 fw-500 text-semilight mt-075">Down Payment</div>
            <div class="fs-175 fw-600 text-semidark">$5,000,000</div>
            <vs-slider v-model="slider1"></vs-slider>
            <div class="text-uppercase fs-085 fw-500 text-light mt-075">Adjust Offer Amount</div>
            <vs-slider v-model="slider2"></vs-slider>
            <div class="w-100 d-flex justify-between mtop-1">
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Offer Amount</div>
                    <div class="fs-2 fw-600 text-semidark">$5,000,000</div>
                </div>
                <div class="w-49 d-flex flex-column align-end">
                    <div class="text-semilight fs-1 text-uppercase">Offer $ / sq.ft.</div>
                    <div class="text-semilight fs-125 mt-025">$833/sq.ft.</div>
                </div>
            </div>
        </div>
        <div class="card">
            <div class="title text-ultralight fs-125 fw-500">Investment Returns</div>
            <div class="text-uppercase fs-085 fw-500 text-semilight mtop-1">Holding period</div>
            <div class="w-100 d-flex justify-between holding-period">
                <button class="btn mt-075 text-semidark active">5 Yrs</button>
                <button class="btn mt-075 text-semidark">10 Yrs</button>
                <button class="btn mt-075 text-semidark">20 Yrs</button>
                <button class="btn mt-075 text-semidark">30 Yrs</button>
            </div>
            <div class="text-uppercase fs-085 fw-500 text-semilight mtop-1">Investment Type</div>
            <div class="w-100 d-flex justify-between investment-type">
                <button class="btn mt-075 text-semidark active text-uppercase fw-600">Appreciation</button>
                <button class="btn mt-075 text-semidark text-uppercase fw-600">+ Rental</button>
            </div>
            <div class="w-100 d-flex justify-between" style="margin-top: 1.5em">
                <div class="border-bottom w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">5Yr sale price</div>
                    <div class="fs-2 fw-600 text-semidark ">$8,259,830</div>
                </div>
                <div class="border-bottom w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Yearly Apprn.</div>
                    <div class="fs-2 fw-600 text-semidark">5%</div>
                </div>
            </div>
            <div class="w-100 d-flex justify-between mtop-1">
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Deal noi</div>
                    <div class="fs-2 fw-600 text-semidark">$155,000</div>
                </div>
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Cap rate.</div>
                    <div class="fs-2 fw-600 text-semidark">3.1%</div>
                </div>
            </div>
            <div class="d-flex justify-between mtop-1">
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Total return($)</div>
                    <div class="fs-175 fw-600 text-semidark">$4,070,830</div>
                </div>
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Total return(%)</div>
                    <div class="fs-175 fw-600 text-green">181.4%</div>
                </div>
            </div>
        </div>
    </div>
    <div class="section-chart br-12 d-flex justify-between mt-05 flex-wrap">
        <div class="line-chart">
            <div class="title text-ultralight fs-125 fw-500">5 Year Appreciation</div>
        </div>
        <div class="donut-chart">
            <div class="title text-ultralight fs-125 fw-500">Return Distribution</div>
        </div>
        <div class="investments-returns">
            <div class="title text-ultralight fs-125 fw-500">Investments Returns</div>
            <div class="border-left border-left-green mtop-1">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Day 1 gain due to discount</div>
                <div class="fs-2 fw-600 text-semidark">$1,500,000</div>
            </div>
            <div class="border-left border-left-blue mtop-1">
                <div class="text-uppercase fs-085 fw-500 text-semilight">5 YR Appreciation from market</div>
                <div class="fs-2 fw-600 text-semidark">$1,795,830</div>
            </div>
            <div class="border-left border-left-yellow mtop-1">
                <div class="text-uppercase fs-085 fw-500 text-semilight">5 YR Rental Cashflow (NOI)</div>
                <div class="fs-2 fw-600 text-semidark">$775,000</div>
            </div>
            <div class="card-divider mtop-1 mbottom-1" style="width: calc(100% + 20px + 2em);"></div>
            <div style="padding-left: 12px;">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Total Return</div>
                <div class="fs-2 fw-600 text-semidark">$4,070,830</div>
            </div>
        </div>
    </div>
    <div class="section-cards br-12 d-flex justify-between mtop-1 flex-wrap">
        <div class="card">
            <div class="title text-ultralight fs-125 fw-500">Building Numbers</div>
            <div style="margin-top: 1.5em">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Total SQ.FT. in building</div>
                <div class="fs-2 fw-600 text-semidark ">200,000</div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Total SQ.FT. for sale</div>
                <div class="fs-2 fw-600 text-semidark ">30,000</div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Total value of sf available</div>
                <div class="fs-2 fw-600 text-semidark ">$30,000,000</div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Last unit sold on 07/20/2020</div>
                <div class="fs-2 fw-600 text-semidark ">$1,240,000</div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Last sold price / SQ.FT.</div>
                <div class="fs-2 fw-600 text-semidark ">$1,083<span class="text-light">/sq. ft.</span></div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Historical appreciation</div>
                <div class="fs-2 fw-600 text-semidark ">5%</div>
            </div>
        </div>
        <div class="card">
            <div class="title text-ultralight fs-125 fw-500">Deal Operating Income</div>
            <div style="margin-top: 1.5em">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Rental Income</div>
                <div class="fs-2 fw-600 text-semidark ">$288,000<span class="text-light"> / yr</span></div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Management / COA</div>
                <div class="fs-2 fw-600 text-semidark ">$18,000<span class="text-light"> / yr</span></div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Property Tax</div>
                <div class="fs-2 fw-600 text-semidark ">$100,000<span class="text-light"> / yr</span></div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Insurance</div>
                <div class="fs-2 fw-600 text-semidark ">$9,000<span class="text-light"> / yr</span></div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Repairs</div>
                <div class="fs-2 fw-600 text-semidark ">$6,000<span class="text-light"> / yr</span></div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Total Carrying Cost</div>
                <div class="fs-2 fw-600 text-semidark ">$133,000<span class="text-light"> / yr</span></div>
            </div>
            <div class="card-divider mtop-1 mbottom-1" style="width: calc(100% + 20px + 2em);"></div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Net Operating Income</div>
                <div class="fs-2 fw-600 text-semidark ">$155,000<span class="text-light"> / yr</span></div>
            </div>
        </div>
        <div class="card">
            <div class="title text-ultralight fs-125 fw-500">Per Sq. Ft. Analisys</div>
            <div style="margin-top: 1.5em">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Market Price</div>
                <div class="fs-2 fw-600 text-semidark ">$1,083<span class="text-light"> / sq.ft.</span></div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Deal Purchase Price</div>
                <div class="fs-2 fw-600 text-semidark ">$833<span class="text-light"> / sq.ft.</span></div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Carrying Cost</div>
                <div class="fs-2 fw-600 text-semidark ">$1.85<span class="text-light"> / sq.ft.</span></div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Rental Income</div>
                <div class="fs-2 fw-600 text-semidark ">$4.00<span class="text-light"> / sq.ft.</span></div>
            </div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Future Sale Price</div>
                <div class="fs-2 fw-600 text-semidark ">$1,281.64<span class="text-light"> / sq.ft.</span></div>
            </div>

            <div class="card-divider mtop-1 mbottom-1" style="width: calc(100% + 20px + 2em); margin-top: 6em;"></div>
            <div class="mt-075">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Return On Investment</div>
                <div class="fs-2 fw-600 text-semidark ">$633.47<span class="text-light"> / sq.ft.</span></div>
            </div>
        </div>
        <div class="card">
            <div class="title text-ultralight fs-125 fw-500">5 Year Investment Exit</div>
            <div class="mt-15" style="margin-top: 1.5em;">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Exit Sale Price</div>
                <div class="fs-2 fw-600 text-semidark ">$8,295,830</div>
            </div>
            <div class="w-100 d-flex justify-between mt-075">
                <div class="border-bottom w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Purchase Cap Rate</div>
                    <div class="fs-2 fw-600 text-semidark ">1.87%</div>
                </div>
                <div class="border-bottom w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Exit Cap Rate</div>
                    <div class="fs-2 fw-600 text-semidark">1.87%</div>
                </div>
            </div>
            <div class="d-flex justify-between mtop-1">
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Total return($)</div>
                    <div class="fs-175 fw-600 text-semidark">$4,070,830</div>
                </div>
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Total return(%)</div>
                    <div class="fs-175 fw-600 text-green">181.4%</div>
                </div>
            </div>
            <div class="d-flex justify-between mtop-1">
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Ann. return($)</div>
                    <div class="fs-175 fw-600 text-semidark">$760,166</div>
                </div>
                <div class="w-49">
                    <div class="text-uppercase fs-085 fw-500 text-semilight">Ann. return(%)</div>
                    <div class="fs-175 fw-600 text-green">12.65%</div>
                </div>
            </div>
            <button class="btn w-100 fw-300" style="margin-top: 7em; padding-top: 2.5em; padding-bottom: 2.5em;">Need help? Click to chat</button>
            <button class="btn w-100 fw-600 mt-05">Manage assumptions</button>
        </div>
    </div>

     <div class="section-tabs br-12 d-flex justify-between mtop-1 flex-wrap">
         <div class="info w-100" style="padding: 0 1.5em;">
             <div class="text-semilight fs-125 mtop-1 text-center">Units in deal</div>
             <div class="text-semidark fw-600 text-center" style="font-size: 3em;">3</div>
             <div class="mtop-2" style="margin-top: 3em;">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Total Sq.Ft. in Deal</div>
                <div class="fs-125 fw-600 text-semidark ">6,000</div>
            </div>
            <div class="mtop-1">
                <div class="text-uppercase fs-085 fw-500 text-semilight">Total Sq.Ft. available for sale</div>
                <div class="fs-125 fw-600 text-semidark ">30,000</div>
            </div>
         </div>
         <div class="tabbed-card">
             <div class="tabbed-card-header">
                 <div class="text-uppercase fs-1 text-semilight">Unit Description</div>
                 <div class="fs-1 text-white mt-05">Lorem ipsum dolor sit amet,<br/> consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat adipiscing elit, sed diam nonummy nibh euismod tincidunt.</div>
             </div>
             <div class="tabbed-card-controls d-flex justify-between">
                 <div class="text-uppercase fs-1 text-white">FInancials</div>
                 <div class="text-uppercase fs-1 text-light">Amenities</div>
                 <div class="text-uppercase fs-1 text-light">FInancials</div>
             </div>
             <div class="tabbed-card-body">
                 <div class="w-100 d-flex justify-between">
                     <div>
                        <div class="text-uppercase fs-085 text-white">Unit #</div>
                        <div class="text-uppercase fs-15 text-white fw-600" style="font-size: 2.5em;">*****</div>
                     </div>
                     <div style="width: 40%">
                        <div class="text-uppercase fs-125 text-white fw-600">2,300 Sq. ft.</div>
                        <div class="fs-125 text-white fw-600">3bd 2ba</div>
                     </div>
                 </div>
                <div class="w-100 d-flex justify-end mt-05">
                    <div  style="width: 40%">
                        <div class="text-uppercase fs-085 text-white fw-600">Purchase price</div>
                        <div class="text-uppercase fs-15 text-white fw-600">$1,916,667</div>
                    </div>
                </div>
                <div class="w-100 d-flex justify-between mt-05">
                    <div>
                        <div class="text-uppercase fs-085 text-white fw-600">Rental income</div>
                        <div class="text-uppercase fs-15 text-white fw-600">$9,200/mo</div>
                    </div>
                    <div  style="width: 40%">
                        <div class="text-uppercase fs-085 text-white fw-600">Exit Sale Price</div>
                        <div class="text-uppercase fs-15 text-white fw-600">$3,180,068</div>
                    </div>
                </div>
             </div>
         </div>
         <div class="tabbed-card">
             <div class="tabbed-card-header">
                 <div class="text-uppercase fs-1 text-semilight">Unit Description</div>
                 <div class="fs-1 text-white mt-05">Lorem ipsum dolor sit amet,<br/> consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat adipiscing elit, sed diam nonummy nibh euismod tincidunt.</div>
             </div>
             <div class="tabbed-card-controls d-flex justify-between">
                 <div class="text-uppercase fs-1 text-white">FInancials</div>
                 <div class="text-uppercase fs-1 text-light">Amenities</div>
                 <div class="text-uppercase fs-1 text-light">FInancials</div>
             </div>
             <div class="tabbed-card-body">
                 <div class="w-100 d-flex justify-between">
                     <div>
                        <div class="text-uppercase fs-085 text-white">Unit #</div>
                        <div class="text-uppercase fs-15 text-white fw-600" style="font-size: 2.5em;">*****</div>
                     </div>
                     <div style="width: 40%">
                        <div class="text-uppercase fs-125 text-white fw-600">2,300 Sq. ft.</div>
                        <div class="fs-125 text-white fw-600">3bd 2ba</div>
                     </div>
                 </div>
                <div class="w-100 d-flex justify-end mt-05">
                    <div  style="width: 40%">
                        <div class="text-uppercase fs-085 text-white fw-600">Purchase price</div>
                        <div class="text-uppercase fs-15 text-white fw-600">$1,916,667</div>
                    </div>
                </div>
                <div class="w-100 d-flex justify-between mt-05">
                    <div>
                        <div class="text-uppercase fs-085 text-white fw-600">Rental income</div>
                        <div class="text-uppercase fs-15 text-white fw-600">$9,200/mo</div>
                    </div>
                    <div  style="width: 40%">
                        <div class="text-uppercase fs-085 text-white fw-600">Exit Sale Price</div>
                        <div class="text-uppercase fs-15 text-white fw-600">$3,180,068</div>
                    </div>
                </div>
             </div>
         </div>
         <div class="tabbed-card">
             <div class="tabbed-card-header">
                 <div class="text-uppercase fs-1 text-semilight">Unit Description</div>
                 <div class="fs-1 text-white mt-05">Lorem ipsum dolor sit amet,<br/> consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat adipiscing elit, sed diam nonummy nibh euismod tincidunt.</div>
             </div>
             <div class="tabbed-card-controls d-flex justify-between">
                 <div class="text-uppercase fs-1 text-white">FInancials</div>
                 <div class="text-uppercase fs-1 text-light">Amenities</div>
                 <div class="text-uppercase fs-1 text-light">FInancials</div>
             </div>
             <div class="tabbed-card-body">
                 <div class="w-100 d-flex justify-between">
                     <div>
                        <div class="text-uppercase fs-085 text-white">Unit #</div>
                        <div class="text-uppercase fs-15 text-white fw-600" style="font-size: 2.5em;">*****</div>
                     </div>
                     <div style="width: 40%">
                        <div class="text-uppercase fs-125 text-white fw-600">2,300 Sq. ft.</div>
                        <div class="fs-125 text-white fw-600">3bd 2ba</div>
                     </div>
                 </div>
                <div class="w-100 d-flex justify-end mt-05">
                    <div  style="width: 40%">
                        <div class="text-uppercase fs-085 text-white fw-600">Purchase price</div>
                        <div class="text-uppercase fs-15 text-white fw-600">$1,916,667</div>
                    </div>
                </div>
                <div class="w-100 d-flex justify-between mt-05">
                    <div>
                        <div class="text-uppercase fs-085 text-white fw-600">Rental income</div>
                        <div class="text-uppercase fs-15 text-white fw-600">$9,200/mo</div>
                    </div>
                    <div  style="width: 40%">
                        <div class="text-uppercase fs-085 text-white fw-600">Exit Sale Price</div>
                        <div class="text-uppercase fs-15 text-white fw-600">$3,180,068</div>
                    </div>
                </div>
             </div>
         </div>
     </div>
    <div class="section-info br-12 d-flex justify-between mtop-1 flex-wrap">
        <div class="building-information">
            <div class="title text-ultralight fs-125 fw-500">Building Information</div>
            <div class="d-flex justify-between flex-wrap">
                <div style="width: 45%">
                    <div class="text-uppercase fs-085 fw-500 text-semilight mtop-2">Return On Investment</div>
                    <div class="fs-1 text-semidark mt-05">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</div>
                    <div class="text-uppercase fs-085 fw-500 text-semilight mtop-2">Building Developer</div>
                    <div class="fs-1 text-semidark mt-05">Private Information, Request Access</div>
                </div>
                <div style="width: 45%">
                    <div class="text-uppercase fs-085 fw-500 text-semilight mtop-2">Buklding Amenities</div>
                    <div class="fs-125 text-semidark mt-05">Amenity One</div>
                    <div class="fs-125 text-semidark mt-05">Amenity One</div>
                    <div class="fs-125 text-semidark mt-05">Amenity One</div>
                    <div class="fs-125 text-semidark mt-05">Amenity One</div>
                    <div class="fs-125 text-semidark mt-05">Amenity One</div>
                    <div class="fs-125 text-semidark mt-05">Amenity One</div>
                    <div class="fs-125 text-semidark mt-05">Amenity One</div>
                    <div class="fs-125 text-semidark mt-05 border-bottom" style="width: 75px; border-width: 2px">View All</div>
                </div>
            </div>
         </div>
         <div class="building-documents">
            <div class="title text-ultralight fs-125 fw-500">Building Documents</div>
            <div class="d-flex mtop-2">
                <div style="width: 24px; height: 24px; background: #eee;"></div>
                <div class="fs-125 text-semidark" style="margin-left: 8px;">Building Document One</div> 
            </div>
            <div class="d-flex mtop-1">
                <div style="width: 24px; height: 24px; background: #eee;"></div>
                <div class="fs-125 text-semidark" style="margin-left: 8px;">Building Document One</div> 
            </div>
            <div class="d-flex mtop-1">
                <div style="width: 24px; height: 24px; background: #eee;"></div>
                <div class="fs-125 text-semidark" style="margin-left: 8px;">Building Document One</div> 
            </div>
            <div class="d-flex mtop-1">
                <div style="width: 24px; height: 24px; background: #eee;"></div>
                <div class="fs-125 text-semidark" style="margin-left: 8px;">Building Document One</div> 
            </div>
            <div class="d-flex mtop-1">
                <div style="width: 24px; height: 24px; background: #eee;"></div>
                <div class="fs-125 text-semidark" style="margin-left: 8px;">Building Document One</div> 
            </div>
            <div class="d-flex mtop-1">
                <div style="width: 24px; height: 24px; background: #eee;"></div>
                <div class="fs-125 text-semidark" style="margin-left: 8px;">Building Document One</div> 
            </div>
         </div>
         <div class="deal-documents">
            <div class="title text-ultralight fs-125 fw-500">Deal Documents</div>
            <div class="d-flex mtop-2">
                <div style="width: 24px; height: 24px; background: #eee;"></div>
                <div class="fs-125 text-semidark" style="margin-left: 8px;">Deal Document One</div> 
            </div>
            <div class="d-flex mtop-1">
                <div style="width: 24px; height: 24px; background: #eee;"></div>
                <div class="fs-125 text-semidark" style="margin-left: 8px;">Deal Document One</div> 
            </div>
            <div class="d-flex mtop-1">
                <div style="width: 24px; height: 24px; background: #eee;"></div>
                <div class="fs-125 text-semidark" style="margin-left: 8px;">Deal Document One</div> 
            </div>
            <div class="d-flex mtop-1">
                <div style="width: 24px; height: 24px; background: #eee;"></div>
                <div class="fs-125 text-semidark" style="margin-left: 8px;">Deal Document One</div> 
            </div>
        </div>
     </div>
     <div class="section-process br-12 d-flex justify-between mtop-1">
         <div class="byuer-process" style="width: 20%">
            <div class="title text-ultralight fs-125 fw-500">Buyer Process</div>
        </div>
         <div class="d-flex flex-column justify-between"  style="width: 90%">
             <div class="d-flex justify-between mtop-2" style="padding-left: 2em; padding-right: 2em">
                 <div class="d-flex flex-column">
                     <div class="text-uppercase text-semidark fs-1 fw-400 text-center">Step 1</div>
                     <div class="text-dark fs-15 fw-400 text-center">Get Verified</div>
                 </div>
                 <div class="d-flex flex-column">
                     <div class="text-uppercase text-semidark fs-1 fw-400 text-center">Step 2</div>
                     <div class="text-dark fs-15 fw-400 text-center">Analyze Deal</div>
                 </div>
                 <div class="d-flex flex-column">
                     <div class="text-uppercase text-semidark fs-1 fw-400 text-center">Step 3</div>
                     <div class="text-dark fs-15 fw-400 text-center">Request Access</div>
                 </div>
                 <div class="d-flex flex-column">
                     <div class="text-uppercase text-semidark fs-1 fw-400 text-center">Step 4</div>
                     <div class="text-dark fs-15 fw-400 text-center">Negotiate Acquisition</div>
                 </div>
             </div>
             <div class="progress-bar">
                 <div class="line-outer">
                     <div class="line-inner"></div>
                 </div>
             </div>
         </div>
     </div>
     <div class="section-buttons br-12 d-flex justify-end mtop-1 align-center">
         <div class="text-semidark fs-15">Need some help analyzing<br/>the deal? <span style="border-bottom: 1px solid #333;">Click to chat now</span></div>
         <button class="btn btn-green mt-075 text-semidark active text-uppercase fw-600 fs-125" style="margin-left: 1em;">Request Access</button>
     </div>
</div>
</template>

<script>
export default {
    data(){
        return {
            slider1: 100,
            slider2: 100,
        }
    }
}
</script>

<style lang="scss">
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
.fw-300{
    font-weight: 300;
}
.fw-400{
    font-weight: 400;
}
.fw-500{
    font-weight: 500;
}
.fw-600{
    font-weight: 600;
}
.fw-700{
    font-weight: 700;
}
.fw-800{
    font-weight: 800;
}
.fw-900{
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
    border: 1px solid red;
}
.content-wrapper .router-view {
    padding: 0;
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
    transition: all 0.3s cubic-bezier(.25,.8,.25,1);
    cursor: pointer;
}
.btn-green {
    background: #49A25A!important;
    padding: 24px 18px;
    cursor: pointer;
}
.btn.active {
    background: #575757;
    color: #fff;
}
.btn:hover {
    box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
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
    height: auto;
    border-radius: 8px;
    background: #fafafa;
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
        max-width: 100%!important;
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
        width: 100%!important;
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

</style>