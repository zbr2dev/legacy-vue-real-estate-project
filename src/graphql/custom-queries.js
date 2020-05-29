export const listBuildings = /* GraphQL */ `
  query ListBuildings(
  
    $limit: Int
    $nextToken: String
  ) {
    listBuildings(filter: {or: [{privacy: {eq: "Public"}},{privacy: {eq: "Private"}}]}, limit: $limit, nextToken: $nextToken) {
      items {
        id
        community {
          id
          name
        }
        name
        city {
          id
          name
        }
        addres
        state
        zip
        priceRange
        beds
        baths
        yearBuilt
        unitBreakout
        totalUnits
        floors
        views
        coordinates
        developer {
          id
          name
          address
          state
          zip
          webAddress
          email
          tel
          mobile
          nonCircumvent
          dealsPosted
          numberOfProjects
          yearFormed
          reservationAssignmentTerms
          contractFlippingTerms
        }
        architect {
          id
          name
        }
        description
        avgLPrice
        avgSFPrice
        avgRPrice
        avgDOM
        fhaApproval
        fnmaApproval
        rentalApproval {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        createdDate
        devIncentive
        images
        videos
        sitePlan
        floorPlans
        marketingCollateral
        offeringMemorandum
        nickname
        condoDues
        units {
          items{
          id
          nickname
          }
        }
        userAccess
        
      }
      nextToken
    }
  }
`;
export const listUnits = /* GraphQL */ `
  query ListUnits(
    $limit: Int
    $nextToken: String
  ) {
    listUnits(filter: {or: [{privacy: {eq: "Public"}},{privacy: {eq: "Private"}}]}, limit: $limit, nextToken: $nextToken) {
      items {
        id
        community {
          id
          name
        }
        buildingName {
          id
          name
          addres
          state
          zip
          priceRange
          beds
          baths
          yearBuilt
          unitBreakout
          totalUnits
          floors
          views
          coordinates
          description
          avgLPrice
          avgSFPrice
          avgRPrice
          avgDOM
          fhaApproval
          fnmaApproval
          devIncentive
          images
          videos
          sitePlan
          floorPlans
          marketingCollateral
          offeringMemorandum
          nickname
          condoDues
          userAccess
          createdDate
          privacy
          status
        }
        address
        city {
          id
          name
        }
        state
        zip
        unitNumber
        price
        bed
        bath
        squareFootage
        priceSF
        views
        description
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess
        createdDate
        privacy
        status
      }
      nextToken
    }
  }
`;


