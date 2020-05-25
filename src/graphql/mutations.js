/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const createUser = /* GraphQL */ `
  mutation CreateUser(
    $input: CreateUserInput!
    $condition: ModelUserConditionInput
  ) {
    createUser(input: $input, condition: $condition) {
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
        ameinties {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess {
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
        ameinties {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess {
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
        userAccess {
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
        }
      }
      alerts {
        id
        text
      }
      newsletter
    }
  }
`;
export const updateUser = /* GraphQL */ `
  mutation UpdateUser(
    $input: UpdateUserInput!
    $condition: ModelUserConditionInput
  ) {
    updateUser(input: $input, condition: $condition) {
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
        ameinties {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess {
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
        ameinties {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess {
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
        userAccess {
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
        }
      }
      alerts {
        id
        text
      }
      newsletter
    }
  }
`;
export const deleteUser = /* GraphQL */ `
  mutation DeleteUser(
    $input: DeleteUserInput!
    $condition: ModelUserConditionInput
  ) {
    deleteUser(input: $input, condition: $condition) {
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
        ameinties {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess {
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
        ameinties {
          nextToken
        }
        deal {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        devIncentive
        images
        videos
        floorPlan
        marketingCollateral
        offeringMemorandum
        nickname
        userAccess {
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
        userAccess {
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
        }
      }
      alerts {
        id
        text
      }
      newsletter
    }
  }
`;
export const createCity = /* GraphQL */ `
  mutation CreateCity(
    $input: CreateCityInput!
    $condition: ModelCityConditionInput
  ) {
    createCity(input: $input, condition: $condition) {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        nextToken
      }
    }
  }
`;
export const updateCity = /* GraphQL */ `
  mutation UpdateCity(
    $input: UpdateCityInput!
    $condition: ModelCityConditionInput
  ) {
    updateCity(input: $input, condition: $condition) {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        nextToken
      }
    }
  }
`;
export const deleteCity = /* GraphQL */ `
  mutation DeleteCity(
    $input: DeleteCityInput!
    $condition: ModelCityConditionInput
  ) {
    deleteCity(input: $input, condition: $condition) {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        nextToken
      }
    }
  }
`;
export const createTransaction = /* GraphQL */ `
  mutation CreateTransaction(
    $input: CreateTransactionInput!
    $condition: ModelTransactionConditionInput
  ) {
    createTransaction(input: $input, condition: $condition) {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const updateTransaction = /* GraphQL */ `
  mutation UpdateTransaction(
    $input: UpdateTransactionInput!
    $condition: ModelTransactionConditionInput
  ) {
    updateTransaction(input: $input, condition: $condition) {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const deleteTransaction = /* GraphQL */ `
  mutation DeleteTransaction(
    $input: DeleteTransactionInput!
    $condition: ModelTransactionConditionInput
  ) {
    deleteTransaction(input: $input, condition: $condition) {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const createAlert = /* GraphQL */ `
  mutation CreateAlert(
    $input: CreateAlertInput!
    $condition: ModelAlertConditionInput
  ) {
    createAlert(input: $input, condition: $condition) {
      id
      text
    }
  }
`;
export const updateAlert = /* GraphQL */ `
  mutation UpdateAlert(
    $input: UpdateAlertInput!
    $condition: ModelAlertConditionInput
  ) {
    updateAlert(input: $input, condition: $condition) {
      id
      text
    }
  }
`;
export const deleteAlert = /* GraphQL */ `
  mutation DeleteAlert(
    $input: DeleteAlertInput!
    $condition: ModelAlertConditionInput
  ) {
    deleteAlert(input: $input, condition: $condition) {
      id
      text
    }
  }
`;
export const createDeveloper = /* GraphQL */ `
  mutation CreateDeveloper(
    $input: CreateDeveloperInput!
    $condition: ModelDeveloperConditionInput
  ) {
    createDeveloper(input: $input, condition: $condition) {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const updateDeveloper = /* GraphQL */ `
  mutation UpdateDeveloper(
    $input: UpdateDeveloperInput!
    $condition: ModelDeveloperConditionInput
  ) {
    updateDeveloper(input: $input, condition: $condition) {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const deleteDeveloper = /* GraphQL */ `
  mutation DeleteDeveloper(
    $input: DeleteDeveloperInput!
    $condition: ModelDeveloperConditionInput
  ) {
    deleteDeveloper(input: $input, condition: $condition) {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const createArchitect = /* GraphQL */ `
  mutation CreateArchitect(
    $input: CreateArchitectInput!
    $condition: ModelArchitectConditionInput
  ) {
    createArchitect(input: $input, condition: $condition) {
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
        }
        nextToken
      }
    }
  }
`;
export const updateArchitect = /* GraphQL */ `
  mutation UpdateArchitect(
    $input: UpdateArchitectInput!
    $condition: ModelArchitectConditionInput
  ) {
    updateArchitect(input: $input, condition: $condition) {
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
        }
        nextToken
      }
    }
  }
`;
export const deleteArchitect = /* GraphQL */ `
  mutation DeleteArchitect(
    $input: DeleteArchitectInput!
    $condition: ModelArchitectConditionInput
  ) {
    deleteArchitect(input: $input, condition: $condition) {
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
        }
        nextToken
      }
    }
  }
`;
export const createService = /* GraphQL */ `
  mutation CreateService(
    $input: CreateServiceInput!
    $condition: ModelServiceConditionInput
  ) {
    createService(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const updateService = /* GraphQL */ `
  mutation UpdateService(
    $input: UpdateServiceInput!
    $condition: ModelServiceConditionInput
  ) {
    updateService(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const deleteService = /* GraphQL */ `
  mutation DeleteService(
    $input: DeleteServiceInput!
    $condition: ModelServiceConditionInput
  ) {
    deleteService(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const createCommunity = /* GraphQL */ `
  mutation CreateCommunity(
    $input: CreateCommunityInput!
    $condition: ModelCommunityConditionInput
  ) {
    createCommunity(input: $input, condition: $condition) {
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
        }
        nextToken
      }
    }
  }
`;
export const updateCommunity = /* GraphQL */ `
  mutation UpdateCommunity(
    $input: UpdateCommunityInput!
    $condition: ModelCommunityConditionInput
  ) {
    updateCommunity(input: $input, condition: $condition) {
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
        }
        nextToken
      }
    }
  }
`;
export const deleteCommunity = /* GraphQL */ `
  mutation DeleteCommunity(
    $input: DeleteCommunityInput!
    $condition: ModelCommunityConditionInput
  ) {
    deleteCommunity(input: $input, condition: $condition) {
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
        }
        nextToken
      }
    }
  }
`;
export const createAmenity = /* GraphQL */ `
  mutation CreateAmenity(
    $input: CreateAmenityInput!
    $condition: ModelAmenityConditionInput
  ) {
    createAmenity(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const updateAmenity = /* GraphQL */ `
  mutation UpdateAmenity(
    $input: UpdateAmenityInput!
    $condition: ModelAmenityConditionInput
  ) {
    updateAmenity(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const deleteAmenity = /* GraphQL */ `
  mutation DeleteAmenity(
    $input: DeleteAmenityInput!
    $condition: ModelAmenityConditionInput
  ) {
    deleteAmenity(input: $input, condition: $condition) {
      id
      name
    }
  }
`;
export const createBuilding = /* GraphQL */ `
  mutation CreateBuilding(
    $input: CreateBuildingInput!
    $condition: ModelBuildingConditionInput
  ) {
    createBuilding(input: $input, condition: $condition) {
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
      amenities {
        items {
          id
          name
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
        userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        nextToken
      }
      userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const updateBuilding = /* GraphQL */ `
  mutation UpdateBuilding(
    $input: UpdateBuildingInput!
    $condition: ModelBuildingConditionInput
  ) {
    updateBuilding(input: $input, condition: $condition) {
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
      amenities {
        items {
          id
          name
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
        userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        nextToken
      }
      userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const deleteBuilding = /* GraphQL */ `
  mutation DeleteBuilding(
    $input: DeleteBuildingInput!
    $condition: ModelBuildingConditionInput
  ) {
    deleteBuilding(input: $input, condition: $condition) {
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
      amenities {
        items {
          id
          name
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
        userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        nextToken
      }
      userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const createUnit = /* GraphQL */ `
  mutation CreateUnit(
    $input: CreateUnitInput!
    $condition: ModelUnitConditionInput
  ) {
    createUnit(input: $input, condition: $condition) {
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
        amenities {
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
        userAccess {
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
      ameinties {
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
        userAccess {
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
        }
      }
      devIncentive
      images
      videos
      floorPlan
      marketingCollateral
      offeringMemorandum
      nickname
      userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const updateUnit = /* GraphQL */ `
  mutation UpdateUnit(
    $input: UpdateUnitInput!
    $condition: ModelUnitConditionInput
  ) {
    updateUnit(input: $input, condition: $condition) {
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
        amenities {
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
        userAccess {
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
      ameinties {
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
        userAccess {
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
        }
      }
      devIncentive
      images
      videos
      floorPlan
      marketingCollateral
      offeringMemorandum
      nickname
      userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const deleteUnit = /* GraphQL */ `
  mutation DeleteUnit(
    $input: DeleteUnitInput!
    $condition: ModelUnitConditionInput
  ) {
    deleteUnit(input: $input, condition: $condition) {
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
        amenities {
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
        userAccess {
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
      ameinties {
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
        userAccess {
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
        }
      }
      devIncentive
      images
      videos
      floorPlan
      marketingCollateral
      offeringMemorandum
      nickname
      userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const createDeal = /* GraphQL */ `
  mutation CreateDeal(
    $input: CreateDealInput!
    $condition: ModelDealConditionInput
  ) {
    createDeal(input: $input, condition: $condition) {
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
        amenities {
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
        userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
      userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const updateDeal = /* GraphQL */ `
  mutation UpdateDeal(
    $input: UpdateDealInput!
    $condition: ModelDealConditionInput
  ) {
    updateDeal(input: $input, condition: $condition) {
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
        amenities {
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
        userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
      userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const deleteDeal = /* GraphQL */ `
  mutation DeleteDeal(
    $input: DeleteDealInput!
    $condition: ModelDealConditionInput
  ) {
    deleteDeal(input: $input, condition: $condition) {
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
        amenities {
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
        userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
      userAccess {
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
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
          devIncentive
          images
          videos
          floorPlan
          marketingCollateral
          offeringMemorandum
          nickname
        }
        savedDeals {
          id
          active
          buyerRebate
          devIncentive
          dollarValues
        }
        alerts {
          id
          text
        }
        newsletter
      }
    }
  }
`;
export const createLead = /* GraphQL */ `
  mutation CreateLead(
    $input: CreateLeadInput!
    $condition: ModelLeadConditionInput
  ) {
    createLead(input: $input, condition: $condition) {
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
        userAccess {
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
        }
      }
      submissionDT
      offerAmount
    }
  }
`;
export const updateLead = /* GraphQL */ `
  mutation UpdateLead(
    $input: UpdateLeadInput!
    $condition: ModelLeadConditionInput
  ) {
    updateLead(input: $input, condition: $condition) {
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
        userAccess {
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
        }
      }
      submissionDT
      offerAmount
    }
  }
`;
export const deleteLead = /* GraphQL */ `
  mutation DeleteLead(
    $input: DeleteLeadInput!
    $condition: ModelLeadConditionInput
  ) {
    deleteLead(input: $input, condition: $condition) {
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
        userAccess {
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
        }
      }
      submissionDT
      offerAmount
    }
  }
`;
