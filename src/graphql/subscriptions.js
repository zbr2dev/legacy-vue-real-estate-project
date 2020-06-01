/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const onCreateUser = /* GraphQL */ `
  subscription OnCreateUser {
    onCreateUser {
      id
      firstName
      lastName
      email
      tel
      mobile
      developer {
        id
        name
        address
        city {
          id
          name
        }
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
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
          favorites
        }
      }
      nonCircumvent
      preApproved
      accredited
      priorTransactions {
        items {
          id
        }
        nextToken
      }
      myOffers {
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
          amenities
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
          owner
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
        amenities
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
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
        owner
        accessRequets {
          nextToken
        }
      }
      myReservations {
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
          amenities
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
          owner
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
        amenities
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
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
        owner
        accessRequets {
          nextToken
        }
      }
      savedDeals {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
      alerts {
        id
        text
      }
      newsletter
      avatar
      favorites
    }
  }
`;
export const onUpdateUser = /* GraphQL */ `
  subscription OnUpdateUser {
    onUpdateUser {
      id
      firstName
      lastName
      email
      tel
      mobile
      developer {
        id
        name
        address
        city {
          id
          name
        }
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
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
          favorites
        }
      }
      nonCircumvent
      preApproved
      accredited
      priorTransactions {
        items {
          id
        }
        nextToken
      }
      myOffers {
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
          amenities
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
          owner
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
        amenities
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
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
        owner
        accessRequets {
          nextToken
        }
      }
      myReservations {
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
          amenities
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
          owner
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
        amenities
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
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
        owner
        accessRequets {
          nextToken
        }
      }
      savedDeals {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
      alerts {
        id
        text
      }
      newsletter
      avatar
      favorites
    }
  }
`;
export const onDeleteUser = /* GraphQL */ `
  subscription OnDeleteUser {
    onDeleteUser {
      id
      firstName
      lastName
      email
      tel
      mobile
      developer {
        id
        name
        address
        city {
          id
          name
        }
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
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
          favorites
        }
      }
      nonCircumvent
      preApproved
      accredited
      priorTransactions {
        items {
          id
        }
        nextToken
      }
      myOffers {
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
          amenities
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
          owner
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
        amenities
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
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
        owner
        accessRequets {
          nextToken
        }
      }
      myReservations {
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
          amenities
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
          owner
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
        amenities
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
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
        owner
        accessRequets {
          nextToken
        }
      }
      savedDeals {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
      alerts {
        id
        text
      }
      newsletter
      avatar
      favorites
    }
  }
`;
export const onCreateCity = /* GraphQL */ `
  subscription OnCreateCity {
    onCreateCity {
      id
      name
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
      developers {
        items {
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
        nextToken
      }
      units {
        items {
          id
          address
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
          amenities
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
          owner
        }
        nextToken
      }
    }
  }
`;
export const onUpdateCity = /* GraphQL */ `
  subscription OnUpdateCity {
    onUpdateCity {
      id
      name
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
      developers {
        items {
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
        nextToken
      }
      units {
        items {
          id
          address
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
          amenities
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
          owner
        }
        nextToken
      }
    }
  }
`;
export const onDeleteCity = /* GraphQL */ `
  subscription OnDeleteCity {
    onDeleteCity {
      id
      name
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
      developers {
        items {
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
        nextToken
      }
      units {
        items {
          id
          address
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
          amenities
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
          owner
        }
        nextToken
      }
    }
  }
`;
export const onCreateTransaction = /* GraphQL */ `
  subscription OnCreateTransaction {
    onCreateTransaction {
      id
      user {
        id
        firstName
        lastName
        email
        tel
        mobile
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
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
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
          amenities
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
          owner
        }
        myReservations {
          id
          address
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
          amenities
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
          owner
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
        favorites
      }
    }
  }
`;
export const onUpdateTransaction = /* GraphQL */ `
  subscription OnUpdateTransaction {
    onUpdateTransaction {
      id
      user {
        id
        firstName
        lastName
        email
        tel
        mobile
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
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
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
          amenities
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
          owner
        }
        myReservations {
          id
          address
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
          amenities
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
          owner
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
        favorites
      }
    }
  }
`;
export const onDeleteTransaction = /* GraphQL */ `
  subscription OnDeleteTransaction {
    onDeleteTransaction {
      id
      user {
        id
        firstName
        lastName
        email
        tel
        mobile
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
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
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
          amenities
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
          owner
        }
        myReservations {
          id
          address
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
          amenities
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
          owner
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
        favorites
      }
    }
  }
`;
export const onCreateAlert = /* GraphQL */ `
  subscription OnCreateAlert {
    onCreateAlert {
      id
      text
    }
  }
`;
export const onUpdateAlert = /* GraphQL */ `
  subscription OnUpdateAlert {
    onUpdateAlert {
      id
      text
    }
  }
`;
export const onDeleteAlert = /* GraphQL */ `
  subscription OnDeleteAlert {
    onDeleteAlert {
      id
      text
    }
  }
`;
export const onCreateDeveloper = /* GraphQL */ `
  subscription OnCreateDeveloper {
    onCreateDeveloper {
      id
      name
      address
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
      }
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
      deals {
        items {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
        }
        nextToken
      }
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
      user {
        id
        firstName
        lastName
        email
        tel
        mobile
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
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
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
          amenities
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
          owner
        }
        myReservations {
          id
          address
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
          amenities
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
          owner
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
        favorites
      }
    }
  }
`;
export const onUpdateDeveloper = /* GraphQL */ `
  subscription OnUpdateDeveloper {
    onUpdateDeveloper {
      id
      name
      address
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
      }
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
      deals {
        items {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
        }
        nextToken
      }
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
      user {
        id
        firstName
        lastName
        email
        tel
        mobile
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
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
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
          amenities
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
          owner
        }
        myReservations {
          id
          address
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
          amenities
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
          owner
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
        favorites
      }
    }
  }
`;
export const onDeleteDeveloper = /* GraphQL */ `
  subscription OnDeleteDeveloper {
    onDeleteDeveloper {
      id
      name
      address
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
      }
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
      deals {
        items {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
        }
        nextToken
      }
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
      user {
        id
        firstName
        lastName
        email
        tel
        mobile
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
        nonCircumvent
        preApproved
        accredited
        priorTransactions {
          nextToken
        }
        myOffers {
          id
          address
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
          amenities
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
          owner
        }
        myReservations {
          id
          address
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
          amenities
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
          owner
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
        }
        alerts {
          id
          text
        }
        newsletter
        avatar
        favorites
      }
    }
  }
`;
export const onCreateArchitect = /* GraphQL */ `
  subscription OnCreateArchitect {
    onCreateArchitect {
      id
      name
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
    }
  }
`;
export const onUpdateArchitect = /* GraphQL */ `
  subscription OnUpdateArchitect {
    onUpdateArchitect {
      id
      name
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
    }
  }
`;
export const onDeleteArchitect = /* GraphQL */ `
  subscription OnDeleteArchitect {
    onDeleteArchitect {
      id
      name
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
    }
  }
`;
export const onCreateService = /* GraphQL */ `
  subscription OnCreateService {
    onCreateService {
      id
      name
    }
  }
`;
export const onUpdateService = /* GraphQL */ `
  subscription OnUpdateService {
    onUpdateService {
      id
      name
    }
  }
`;
export const onDeleteService = /* GraphQL */ `
  subscription OnDeleteService {
    onDeleteService {
      id
      name
    }
  }
`;
export const onCreateCommunity = /* GraphQL */ `
  subscription OnCreateCommunity {
    onCreateCommunity {
      id
      name
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
    }
  }
`;
export const onUpdateCommunity = /* GraphQL */ `
  subscription OnUpdateCommunity {
    onUpdateCommunity {
      id
      name
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
    }
  }
`;
export const onDeleteCommunity = /* GraphQL */ `
  subscription OnDeleteCommunity {
    onDeleteCommunity {
      id
      name
      buildings {
        items {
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
          amenities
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
          owner
        }
        nextToken
      }
    }
  }
`;
export const onCreateAmenity = /* GraphQL */ `
  subscription OnCreateAmenity {
    onCreateAmenity {
      id
      name
    }
  }
`;
export const onUpdateAmenity = /* GraphQL */ `
  subscription OnUpdateAmenity {
    onUpdateAmenity {
      id
      name
    }
  }
`;
export const onDeleteAmenity = /* GraphQL */ `
  subscription OnDeleteAmenity {
    onDeleteAmenity {
      id
      name
    }
  }
`;
export const onCreateBuilding = /* GraphQL */ `
  subscription OnCreateBuilding {
    onCreateBuilding {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      name
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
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
      amenities
      developer {
        id
        name
        address
        city {
          id
          name
        }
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
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
          favorites
        }
      }
      architect {
        id
        name
        buildings {
          nextToken
        }
      }
      description
      avgLPrice
      avgSFPrice
      avgRPrice
      avgDOM
      fhaApproval
      fnmaApproval
      rentalApproval {
        items {
          id
          name
        }
        nextToken
      }
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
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
        items {
          id
          address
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
          amenities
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
          owner
        }
        nextToken
      }
      userAccess
      createdDate
      privacy
      status
      owner
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
    }
  }
`;
export const onUpdateBuilding = /* GraphQL */ `
  subscription OnUpdateBuilding {
    onUpdateBuilding {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      name
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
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
      amenities
      developer {
        id
        name
        address
        city {
          id
          name
        }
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
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
          favorites
        }
      }
      architect {
        id
        name
        buildings {
          nextToken
        }
      }
      description
      avgLPrice
      avgSFPrice
      avgRPrice
      avgDOM
      fhaApproval
      fnmaApproval
      rentalApproval {
        items {
          id
          name
        }
        nextToken
      }
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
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
        items {
          id
          address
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
          amenities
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
          owner
        }
        nextToken
      }
      userAccess
      createdDate
      privacy
      status
      owner
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
    }
  }
`;
export const onDeleteBuilding = /* GraphQL */ `
  subscription OnDeleteBuilding {
    onDeleteBuilding {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      name
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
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
      amenities
      developer {
        id
        name
        address
        city {
          id
          name
        }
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
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
          favorites
        }
      }
      architect {
        id
        name
        buildings {
          nextToken
        }
      }
      description
      avgLPrice
      avgSFPrice
      avgRPrice
      avgDOM
      fhaApproval
      fnmaApproval
      rentalApproval {
        items {
          id
          name
        }
        nextToken
      }
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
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
        items {
          id
          address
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
          amenities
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
          owner
        }
        nextToken
      }
      userAccess
      createdDate
      privacy
      status
      owner
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
    }
  }
`;
export const onCreateUnit = /* GraphQL */ `
  subscription OnCreateUnit {
    onCreateUnit {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      buildingName {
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
        amenities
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
          userAccess
          createdDate
          privacy
          owner
        }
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
          nextToken
        }
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      address
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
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
      amenities
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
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
      owner
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
    }
  }
`;
export const onUpdateUnit = /* GraphQL */ `
  subscription OnUpdateUnit {
    onUpdateUnit {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      buildingName {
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
        amenities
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
          userAccess
          createdDate
          privacy
          owner
        }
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
          nextToken
        }
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      address
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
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
      amenities
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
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
      owner
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
    }
  }
`;
export const onDeleteUnit = /* GraphQL */ `
  subscription OnDeleteUnit {
    onDeleteUnit {
      id
      community {
        id
        name
        buildings {
          nextToken
        }
      }
      buildingName {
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
        amenities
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
          userAccess
          createdDate
          privacy
          owner
        }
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
          nextToken
        }
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      address
      city {
        id
        name
        buildings {
          nextToken
        }
        developers {
          nextToken
        }
        units {
          nextToken
        }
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
      amenities
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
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
      owner
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
    }
  }
`;
export const onCreateDeal = /* GraphQL */ `
  subscription OnCreateDeal {
    onCreateDeal {
      id
      active
      building {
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
        amenities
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
          userAccess
          createdDate
          privacy
          owner
        }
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
          nextToken
        }
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      unitNumbers {
        items {
          id
          address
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
          amenities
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
          owner
        }
        nextToken
      }
      developer {
        id
        name
        address
        city {
          id
          name
        }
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
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
          favorites
        }
      }
      buyerRebate
      devIncentive
      dollarValues
      leads {
        items {
          id
          firstName
          lastName
          email
          phone
          submissionDT
          offerAmount
        }
        nextToken
      }
      userAccess
      createdDate
      privacy
      owner
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
    }
  }
`;
export const onUpdateDeal = /* GraphQL */ `
  subscription OnUpdateDeal {
    onUpdateDeal {
      id
      active
      building {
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
        amenities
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
          userAccess
          createdDate
          privacy
          owner
        }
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
          nextToken
        }
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      unitNumbers {
        items {
          id
          address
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
          amenities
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
          owner
        }
        nextToken
      }
      developer {
        id
        name
        address
        city {
          id
          name
        }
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
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
          favorites
        }
      }
      buyerRebate
      devIncentive
      dollarValues
      leads {
        items {
          id
          firstName
          lastName
          email
          phone
          submissionDT
          offerAmount
        }
        nextToken
      }
      userAccess
      createdDate
      privacy
      owner
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
    }
  }
`;
export const onDeleteDeal = /* GraphQL */ `
  subscription OnDeleteDeal {
    onDeleteDeal {
      id
      active
      building {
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
        amenities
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
          userAccess
          createdDate
          privacy
          owner
        }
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
          nextToken
        }
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      unitNumbers {
        items {
          id
          address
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
          amenities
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
          owner
        }
        nextToken
      }
      developer {
        id
        name
        address
        city {
          id
          name
        }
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
        deals {
          nextToken
        }
        buildings {
          nextToken
        }
        user {
          id
          firstName
          lastName
          email
          tel
          mobile
          nonCircumvent
          preApproved
          accredited
          newsletter
          avatar
          favorites
        }
      }
      buyerRebate
      devIncentive
      dollarValues
      leads {
        items {
          id
          firstName
          lastName
          email
          phone
          submissionDT
          offerAmount
        }
        nextToken
      }
      userAccess
      createdDate
      privacy
      owner
      accessRequets {
        items {
          id
          user
        }
        nextToken
      }
    }
  }
`;
export const onCreateAccessRequest = /* GraphQL */ `
  subscription OnCreateAccessRequest {
    onCreateAccessRequest {
      id
      building {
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
        amenities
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
          userAccess
          createdDate
          privacy
          owner
        }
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
          nextToken
        }
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      unit {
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
          amenities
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
          owner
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
        amenities
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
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
        owner
        accessRequets {
          nextToken
        }
      }
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
      user
    }
  }
`;
export const onUpdateAccessRequest = /* GraphQL */ `
  subscription OnUpdateAccessRequest {
    onUpdateAccessRequest {
      id
      building {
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
        amenities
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
          userAccess
          createdDate
          privacy
          owner
        }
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
          nextToken
        }
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      unit {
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
          amenities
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
          owner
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
        amenities
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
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
        owner
        accessRequets {
          nextToken
        }
      }
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
      user
    }
  }
`;
export const onDeleteAccessRequest = /* GraphQL */ `
  subscription OnDeleteAccessRequest {
    onDeleteAccessRequest {
      id
      building {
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
        amenities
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
          userAccess
          createdDate
          privacy
          owner
        }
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
          nextToken
        }
        userAccess
        createdDate
        privacy
        status
        owner
        accessRequets {
          nextToken
        }
      }
      unit {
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
          amenities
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
          owner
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
        amenities
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
          userAccess
          createdDate
          privacy
          owner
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
        owner
        accessRequets {
          nextToken
        }
      }
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
      user
    }
  }
`;
export const onCreateLead = /* GraphQL */ `
  subscription OnCreateLead {
    onCreateLead {
      id
      firstName
      lastName
      email
      phone
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
      submissionDT
      offerAmount
    }
  }
`;
export const onUpdateLead = /* GraphQL */ `
  subscription OnUpdateLead {
    onUpdateLead {
      id
      firstName
      lastName
      email
      phone
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
      submissionDT
      offerAmount
    }
  }
`;
export const onDeleteLead = /* GraphQL */ `
  subscription OnDeleteLead {
    onDeleteLead {
      id
      firstName
      lastName
      email
      phone
      deal {
        id
        active
        building {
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
          amenities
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
          owner
        }
        unitNumbers {
          nextToken
        }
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
        buyerRebate
        devIncentive
        dollarValues
        leads {
          nextToken
        }
        userAccess
        createdDate
        privacy
        owner
        accessRequets {
          nextToken
        }
      }
      submissionDT
      offerAmount
    }
  }
`;
