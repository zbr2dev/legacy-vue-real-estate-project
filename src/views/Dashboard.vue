<template>
	<div>
		<div class="flex flex-wrap justify-between w-full">
			<div class="flex tab-nav">
				<router-link @click.native="type = 1" v-bind:class="type == 1 ? 'active' : ''" to="">Units</router-link>
				<router-link @click.native="type = 2" v-bind:class="type == 2 ? 'active' : ''" to="">Buildings</router-link>
				<router-link @click.native="type = 3" v-bind:class="type == 3 ? 'active' : ''" to="">Sellers</router-link>
				<router-link @click.native="type = 4" v-bind:class="type == 4 ? 'active' : ''" class="last" to="">Cities</router-link>
			</div>
			<div class="flex sort w-2/12 justify-end lg:justify-between items-center mt-4 md:mt-0">
				<span>Sort by</span>
				<v-select placeholder="Alphabetical" v-model="sort" :options="['Alphabetical','Price','Most Recent']" class="border-0 sort-select ml-2 w-9/12"></v-select>
			</div>
		</div>
	<div class="flex flex-wrap justify-between">
		<condos-card :unit="item" v-for="item in this.units" class=""></condos-card>
	</div>
		<div class="w-full flex justify-between favorites mt-4 items-center">
			<span class="section-header">My Favorites</span>
			<span v-show="collapseFav" @click="collapseFav=!collapseFav" class="view-all font-bold cursor-pointer">View All</span>
			<span v-show="!collapseFav" @click="collapseFav=!collapseFav" class="view-all font-bold cursor-pointer">Collapse</span>
		</div>
		<div class="flex flex-wrap justify-between">
			<condos-card :unit="item" v-for="item in this.favorites" class=""></condos-card>
		</div>
		<div class="w-full flex justify-between my-deals mt-4 items-center">
			<span class="section-header">My Deals</span>
			<span v-show="collapseDeals" @click="collapseDeals=!collapseDeals" class="view-all font-bold cursor-pointer">View All</span>
			<span v-show="!collapseDeals" @click="collapseDeals=!collapseDeals" class="view-all font-bold cursor-pointer">Collapse</span>
		</div>
		<div class="flex flex-wrap justify-between">
			<!--<condos-card :unit="item" v-for="item in this.myDeals" class=""></condos-card>-->

			<pdf
					v-for="i in numPages"
					:key="i"
					:page="i"
					:src="src"
			</pdf>
		</div>
	</div>
</template>

<style lang="scss">
	app{
		background-color: #FFFFFF;
	}
	body{
		background-color: #FFFFFF !important;
	}
	.tab-nav a{
		margin-right: 3.7rem;
		color: #707070;
	}
	.tab-nav a:hover{
		color: #fbbf81;
	}
	.tab-nav .active{
		color: #fbbf81;
	}

		.sort{
			margin-right: 1.5%;
			min-width: 286px;
			max-width: 286px;
		}
		.view-all{
			margin-right: 1.5%;
		}

	.section-header{
		font-size: 30px;
	}
.tab-nav .last{
	margin-right: 0;
}
	@media(max-width: 600px){
		.tab-nav a{
			margin-right: 1.5rem;
		}
	}
	@media(max-width:767px){
		.sort {
			width: 100%;
		}
	}
	.sort-select *{
		border: 0;
	}
</style>

<script>
	import HNavMenu from '@/layouts/components/horizontal-nav-menu/HorizontalNavMenu.vue';
	import CondosCard from '../layouts/components/CondosCard.vue';
	import CondosCardBig from '../layouts/components/CondosCardBig.vue';
	import { API, graphqlOperation } from 'aws-amplify'
	import { listUnits, getUser, getUnit } from '../graphql/queries';
	import { listBuildingsDashboard } from '../graphql/custom-queries';
	import {listDeals} from "../graphql/custom-queries";
	import vSelect from 'vue-select';
	import pdf from 'vue-pdf'
	var loadingTask = pdf.createLoadingTask('https://condos5bd79dce04934e24b24f7f607f13c41d161122-devfix.s3.us-east-2.amazonaws.com/public/gre_research_validity_data.pdf?response-content-disposition=inline&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEOL%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCmV1LW5vcnRoLTEiSDBGAiEAoaDKptOAlJxRbFnNVFeL4NgGQMmj%2B5oqadRhue3HjZYCIQC6MaP8LzkkvK0UNiWUVDcaEB1aEZO8f24R2%2FAs7%2BQ0DyqPAghbEAAaDDk3MjM0NzU2MTc3MiIM8171JLChX0mwBTS9KuwBqjDuJo%2F9uEmZcl0gNNqQPLCUKZ8p7JkDhAmrcKpZD6uOyCKk2%2FVfRFojHpRFS5NDpszMD6daeFROl0kcduFoCWizgt0B%2BwQa7Jt2ok2YtAklknl3XoEz%2ByUUZrm3uZ%2FTx9koZRaVa1S6NKuktuigorpuuOEWBK%2FGDqBAYj1Xc2oXj6eCAPzL3OA%2BfudWV0Sy0V8oYpy%2FlvITzGKYa6DugRYk2pagM60aN7Cgm3HI%2FQ6riro4boBiDOkXkQfLvjowHtGGjV8YFeFLaYn2mfXmH66%2B6NdNOwCg3n0XpbmJQ%2FUBLwHjfUbyvLXkJkkwrq2N9wU69QJgYxesH0gAO5SdcTgVRgnS3nH1yWmTyxO8TOiPayCYi9I2iQIec914PbFhmTn7IPucIfT8cSFt2dDour1aSTgYiIeVGCXcLG%2B0M3TKhTp7Wwk%2Boh7oc1XnOJ%2FGoZ50JXM6zr8xkAiyoEEyPlVX2dwmhk3aH9AgPW2mMpJs%2BQp6YxNvWzJcbMsCbLimZ6j0%2BW6K%2BD10ZAmAdClntrW4U7dwnxEokOhAYgQWPGUR%2FyLRonSs%2Fd%2FtMgPI%2BYOXPohGkOz7N5fxcJ3QC7jCyuHLuxOdzKLtC8%2BnfE7I%2B6mQly%2FTLIf%2FhuRXNFch%2BUJz%2BLsoZB1k%2BWD9VCt5ZLCSdepFIAKCWvz2qWzkNwCJoVjJV8Rjj9Rp9WvnSec%2FhlKklnGraCWZi4vjBntg3s490jGSK8ZaHftxX3uA0%2BQoqRyeXDXjKn52PcBkpszdcvyc7BmfcHOKAo7AIoXW9le5XHZ5QKcOepBenrasdAz0Orv5roKFHxzrfRTq&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20200612T105500Z&X-Amz-SignedHeaders=host&X-Amz-Expires=300&X-Amz-Credential=ASIA6EZDOK4WKH2PE5GZ%2F20200612%2Fus-east-2%2Fs3%2Faws4_request&X-Amz-Signature=56c56d65df5b57f2cd30ee35b562fff38150bf35b9e5be8c26dcdf9a3726557f');
	export default{
		data(){
			return {
				items: [],
				favorites: [],
				myDeals: [],
				collapseDeals: true,
				activeItem: true,
				collapseFav: true,
				activeSort: 1,
				buildingName: 'Sunny Hills',
				myBuildings: 'Boulevard Royale',
				favBuilding: 'Downtown Brickell',
				units: {},
				sort: "Alphabetical",
				type: 1,
				active: "unit",
				src: loadingTask,
				numPages: undefined,
				getAccesibleFilter: {
					or: [
							{privacy: {eq: "Public"}},
							{privacy: {eq: "Private"}}
							]
				}

			}
		},
		methods: {
			async listUnits(){
				this.units = {};
				this.$vs.loading({background: 'white'})
				this.units = await API.graphql(graphqlOperation(listUnits, {limit: 1000, filter: {or: [{privacy: {eq: "Public"}},{privacy: {eq: "Private"}}]}}));
				this.units = this.units.data.listUnits.items;
				this.$vs.loading.close();
			},
			getFavorites(){
				let unitIDS = []
				this.$store.state.userObject.favorites.forEach(async function(item,index){
					let unitObject = await API.graphql(graphqlOperation(getUnit, {id: item}))
					unitIDS.push(unitObject.data.getUnit);
				})
				this.favorites = unitIDS;
			},
			async getMyDeals(){
				this.myDeals = await API.graphql(graphqlOperation(listDeals, {filter: {owner: {eq: this.$store.state.userObject.id}}}))
				this.myDeals = this.myDeals.data.listDeals.items;
			},
			async listBuildings(){
				this.units = {};
				this.$vs.loading({background: 'white'})
				this.units = await API.graphql(graphqlOperation(listBuildingsDashboard, {limit: 1000, filter: {or: [{privacy: {eq: "Public"}},{privacy: {eq: "Private"}}]}}));
				this.units = this.units.data.listBuildings.items;
				this.$vs.loading.close();
			}
		},
		components: {
			HNavMenu, CondosCard, CondosCardBig, vSelect, pdf
		},
		watch: {
			type: function(){
				if(this.type==1) this.listUnits();
				if(this.type==2) this.listBuildings();
				if(this.type==3) this.active="developer"
				if(this.type==4) this.active="city"
			}
		},
		mounted() {
			this.listUnits();
			this.getFavorites();
			this.getMyDeals();
			this.src.promise.then(pdf => {
				this.numPages = pdf.numPages;
			});
		}
	}
</script>
