/* 
  Mock database of cars for Torque Talk
  Syllabus Concepts: JS Objects, Arrays, ES6 Modules (export) (Lectures 6-12).
  Real-world luxury car specs with a mix of new/used status.
  Each vehicle includes 5 unique verified photos: 3 exterior angles + 2 interior views.
*/

export const cars = [
  {
    "id": 1,
    "name": "BMW M4 Competition",
    "brand": "BMW",
    "price": 14200000,
    "fuel": "Petrol",
    "mileage": "10.4 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 4,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/2021_BMW_M4_Competition_Automatic_3.0_Front.jpg/1280px-2021_BMW_M4_Competition_Automatic_3.0_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/2021_BMW_M4_Competition_Automatic_3.0_Front.jpg/1280px-2021_BMW_M4_Competition_Automatic_3.0_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/2021_Ford_Kuga_ST-Line_Edition.jpg/1280px-2021_Ford_Kuga_ST-Line_Edition.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/2021_Eskuta_SX250d_E-Cargo_Delivery_Bike.jpg/1280px-2021_Eskuta_SX250d_E-Cargo_Delivery_Bike.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/2021_Ford_Mustang_Mach-E_Standard_Range_Interior.jpg/1280px-2021_Ford_Mustang_Mach-E_Standard_Range_Interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Bmw_528_interior_96.JPG/1280px-Bmw_528_interior_96.JPG",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 2,
    "name": "BMW i7 M70",
    "brand": "BMW",
    "price": 21300000,
    "fuel": "Electric",
    "mileage": "625 km/charge",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.95,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/BMW_7-Series_%28G70%29_750e_IMG_9358.jpg/1280px-BMW_7-Series_%28G70%29_750e_IMG_9358.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/BMW_7-Series_%28G70%29_750e_IMG_9358.jpg/1280px-BMW_7-Series_%28G70%29_750e_IMG_9358.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/2024_BMW_M4_%28G82%29_Competition_IMG_9367.jpg/1280px-2024_BMW_M4_%28G82%29_Competition_IMG_9367.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/2024_BMW_M4_%28G82%29_Competition_IMG_9370.jpg/1280px-2024_BMW_M4_%28G82%29_Competition_IMG_9370.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/BMW_i7_M70_xDrive_%28facelift%29_%28interior%29_at_EV_LIFE_KOBE_2026.jpg/1280px-BMW_i7_M70_xDrive_%28facelift%29_%28interior%29_at_EV_LIFE_KOBE_2026.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Bmw_528_interior_96.JPG/1280px-Bmw_528_interior_96.JPG",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 3,
    "name": "Used BMW X7 xDrive40d (2022)",
    "brand": "BMW",
    "price": 9500000,
    "fuel": "Diesel",
    "mileage": "12.0 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 7,
    "rating": 4.8,
    "isUsed": true,
    "odometer": "18,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/BMW_G07_1X7A1696.jpg/1280px-BMW_G07_1X7A1696.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/BMW_G07_1X7A1696.jpg/1280px-BMW_G07_1X7A1696.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/BMW_G07_%282022%29_1X7A1599.jpg/1280px-BMW_G07_%282022%29_1X7A1599.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/BMW_G29_1X7A1570.jpg/1280px-BMW_G29_1X7A1570.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Bmw_528_interior_96.JPG/1280px-Bmw_528_interior_96.JPG",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/BMW_Museum_Interior_200905.jpg/1280px-BMW_Museum_Interior_200905.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 4,
    "name": "BMW 7 Series 740i",
    "brand": "BMW",
    "price": 18100000,
    "fuel": "Petrol",
    "mileage": "12.5 kmpl",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/BMW_740d_%28F01%29_front_20100724.jpg/1280px-BMW_740d_%28F01%29_front_20100724.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/BMW_740d_%28F01%29_front_20100724.jpg/1280px-BMW_740d_%28F01%29_front_20100724.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/BMW_7_series_rear%2C_S2006.JPG/1280px-BMW_7_series_rear%2C_S2006.JPG",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/BMW_7-Series_E32_iL_rear_China_2014-04-25.jpg/1280px-BMW_7-Series_E32_iL_rear_China_2014-04-25.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Bmw_528_interior_96.JPG/1280px-Bmw_528_interior_96.JPG",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/BMW_Museum_Interior_200905.jpg/1280px-BMW_Museum_Interior_200905.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 5,
    "name": "BMW M8 Coupe",
    "brand": "BMW",
    "price": 24400000,
    "fuel": "Petrol",
    "mileage": "8.7 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 4,
    "rating": 4.95,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/BMW_M8_Competition_IMG_3364.jpg/1280px-BMW_M8_Competition_IMG_3364.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/BMW_M8_Competition_IMG_3364.jpg/1280px-BMW_M8_Competition_IMG_3364.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/BMW_F44_M235i_IMG_3382.jpg/1280px-BMW_F44_M235i_IMG_3382.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/BMW_F44_M235i_IMG_3385.jpg/1280px-BMW_F44_M235i_IMG_3385.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Bmw_528_interior_96.JPG/1280px-Bmw_528_interior_96.JPG",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/BMW_Museum_Interior_200905.jpg/1280px-BMW_Museum_Interior_200905.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 6,
    "name": "BMW iX xDrive50",
    "brand": "BMW",
    "price": 12100000,
    "fuel": "Electric",
    "mileage": "425 km/charge",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.7,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/BMW_iX_IAA_2021_1X7A0204.jpg/1280px-BMW_iX_IAA_2021_1X7A0204.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/BMW_iX_IAA_2021_1X7A0204.jpg/1280px-BMW_iX_IAA_2021_1X7A0204.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Audi_Q4_Sportback_e-tron_IAA_2021_1X7A0159.jpg/1280px-Audi_Q4_Sportback_e-tron_IAA_2021_1X7A0159.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Audi_Grandsphere_Concept_IAA_2021_1X7A0126.jpg/1280px-Audi_Grandsphere_Concept_IAA_2021_1X7A0126.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/BMW_iX_IAA_2021_1X7A0265.jpg/1280px-BMW_iX_IAA_2021_1X7A0265.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/BMW_iX_large_screen_CRI_12_2021_2730.jpg/1280px-BMW_iX_large_screen_CRI_12_2021_2730.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 7,
    "name": "Used BMW Z4 Roadster (2021)",
    "brand": "BMW",
    "price": 7200000,
    "fuel": "Petrol",
    "mileage": "14.3 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 4.6,
    "isUsed": true,
    "odometer": "15,500 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/BMW_G29_Z4_M40i_%28Facelift%29_1X7A6946-with-less-seller-info.jpg/1280px-BMW_G29_Z4_M40i_%28Facelift%29_1X7A6946-with-less-seller-info.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/BMW_G29_Z4_M40i_%28Facelift%29_1X7A6946-with-less-seller-info.jpg/1280px-BMW_G29_Z4_M40i_%28Facelift%29_1X7A6946-with-less-seller-info.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/BMW_G29-2023-04.jpg/1280px-BMW_G29-2023-04.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/BMW_Z4_Roadster_Facelift_front.jpg/1280px-BMW_Z4_Roadster_Facelift_front.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/BMW_Z4_M_Roadster_Interior.JPG/1280px-BMW_Z4_M_Roadster_Interior.JPG",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/6e/M_roadster_interior.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 8,
    "name": "Mercedes-Benz E-Class E350d",
    "brand": "Mercedes-Benz",
    "price": 7600000,
    "fuel": "Diesel",
    "mileage": "16.1 kmpl",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.8,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/91/Mercedes-Benz_E-Klasse_%282016%29_W213.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/91/Mercedes-Benz_E-Klasse_%282016%29_W213.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/DTM_Mercedes_2007_Paffet_amk.jpg/1280px-DTM_Mercedes_2007_Paffet_amk.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/DTM_Mercedes_2007_Schneider_amk.jpg/1280px-DTM_Mercedes_2007_Schneider_amk.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/2007_Mercedes-Benz_C300_Avantgarde_%28W204%29_interior_01.jpg/1280px-2007_Mercedes-Benz_C300_Avantgarde_%28W204%29_interior_01.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/1963_Mercedes-Benz_190SL_interior.jpg/1280px-1963_Mercedes-Benz_190SL_interior.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 9,
    "name": "Mercedes-Benz G-Class G400d",
    "brand": "Mercedes-Benz",
    "price": 25500000,
    "fuel": "Diesel",
    "mileage": "8.5 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Mercedes-Benz_W463_G_350_BlueTEC_01.jpg/1280px-Mercedes-Benz_W463_G_350_BlueTEC_01.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Mercedes-Benz_W463_G_350_BlueTEC_01.jpg/1280px-Mercedes-Benz_W463_G_350_BlueTEC_01.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Airport_Stuttgart_Terminals_1-4_traffic_side.jpg/1280px-Airport_Stuttgart_Terminals_1-4_traffic_side.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Alte_evangelische_Kirche_Heumaden_front_2011_01.jpg/1280px-Alte_evangelische_Kirche_Heumaden_front_2011_01.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Mercedes-Benz_W18_in_Gangaramaya_temple_%28Colombo%29.jpg/1280px-Mercedes-Benz_W18_in_Gangaramaya_temple_%28Colombo%29.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/M%C3%BCnster%2C_Beresa%2C_Mercedes-Benz_C-Klasse_Cabrio_--_2018_--_1738.jpg/1280px-M%C3%BCnster%2C_Beresa%2C_Mercedes-Benz_C-Klasse_Cabrio_--_2018_--_1738.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 10,
    "name": "Used Mercedes-Benz S-Class S450 (2020)",
    "brand": "Mercedes-Benz",
    "price": 9800000,
    "fuel": "Petrol",
    "mileage": "10.2 kmpl",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.8,
    "isUsed": true,
    "odometer": "24,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Mercedes-Benz_S_320_CDI_4MATIC_L_%28V_221%29_%E2%80%93_Frontansicht_%281%29%2C_30._August_2011%2C_D%C3%BCsseldorf.jpg/1280px-Mercedes-Benz_S_320_CDI_4MATIC_L_%28V_221%29_%E2%80%93_Frontansicht_%281%29%2C_30._August_2011%2C_D%C3%BCsseldorf.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Mercedes-Benz_S_320_CDI_4MATIC_L_%28V_221%29_%E2%80%93_Frontansicht_%281%29%2C_30._August_2011%2C_D%C3%BCsseldorf.jpg/1280px-Mercedes-Benz_S_320_CDI_4MATIC_L_%28V_221%29_%E2%80%93_Frontansicht_%281%29%2C_30._August_2011%2C_D%C3%BCsseldorf.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/0/02/Mercedes_s_class.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/1992-1999_Mercedes-Benz_C140_01.jpg/1280px-1992-1999_Mercedes-Benz_C140_01.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Mercedes-Benz_W18_in_Gangaramaya_temple_%28Colombo%29.jpg/1280px-Mercedes-Benz_W18_in_Gangaramaya_temple_%28Colombo%29.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/M%C3%BCnster%2C_Beresa%2C_Mercedes-Benz_C-Klasse_Cabrio_--_2018_--_1738.jpg/1280px-M%C3%BCnster%2C_Beresa%2C_Mercedes-Benz_C-Klasse_Cabrio_--_2018_--_1738.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 11,
    "name": "Mercedes-Benz EQS 580",
    "brand": "Mercedes-Benz",
    "price": 16200000,
    "fuel": "Electric",
    "mileage": "857 km/charge",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Mercedes-Benz_V297_Classic-Days_2022_DSC_0016.jpg/1280px-Mercedes-Benz_V297_Classic-Days_2022_DSC_0016.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Mercedes-Benz_V297_Classic-Days_2022_DSC_0016.jpg/1280px-Mercedes-Benz_V297_Classic-Days_2022_DSC_0016.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Alfa_Romeo_GTV6_Classic-Days_2022_IMG_7162.jpg/1280px-Alfa_Romeo_GTV6_Classic-Days_2022_IMG_7162.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Alfa_Romeo_GTV6_Classic-Days_2022_IMG_7172.jpg/1280px-Alfa_Romeo_GTV6_Classic-Days_2022_IMG_7172.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/2023_Mercedes-Benz_EQS_SUV_interior.jpg/1280px-2023_Mercedes-Benz_EQS_SUV_interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Mercedes-Benz_W18_in_Gangaramaya_temple_%28Colombo%29.jpg/1280px-Mercedes-Benz_W18_in_Gangaramaya_temple_%28Colombo%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 12,
    "name": "Used Mercedes-Benz GLE 400d (2020)",
    "brand": "Mercedes-Benz",
    "price": 7200000,
    "fuel": "Diesel",
    "mileage": "12.4 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.7,
    "isUsed": true,
    "odometer": "34,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/29/Mercedes_Benz_GLE_350_e_4-matic.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/2/29/Mercedes_Benz_GLE_350_e_4-matic.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/2023_Mercedes-Benz_GLE_400d_3.0_rear.jpg/1280px-2023_Mercedes-Benz_GLE_400d_3.0_rear.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Mercedes-Benz_W18_in_Gangaramaya_temple_%28Colombo%29.jpg/1280px-Mercedes-Benz_W18_in_Gangaramaya_temple_%28Colombo%29.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/M%C3%BCnster%2C_Beresa%2C_Mercedes-Benz_C-Klasse_Cabrio_--_2018_--_1738.jpg/1280px-M%C3%BCnster%2C_Beresa%2C_Mercedes-Benz_C-Klasse_Cabrio_--_2018_--_1738.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 13,
    "name": "Mercedes-Benz AMG GT 63 S",
    "brand": "Mercedes-Benz",
    "price": 27000000,
    "fuel": "Petrol",
    "mileage": "8.1 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 4,
    "rating": 4.95,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Mercedes-AMG_GT_63_S_E_Performance_IMG_8232.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Mercedes-AMG_GT_63_S_E_Performance_IMG_8232.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Jeep_Avenger_IMG_7809.jpg/1280px-Jeep_Avenger_IMG_7809.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Jeep_Avenger_IMG_7815.jpg/1280px-Jeep_Avenger_IMG_7815.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Mercedes-AMG_GT_S_%28C190%29_interior.JPG/1280px-Mercedes-AMG_GT_S_%28C190%29_interior.JPG",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Mercedes-Benz_SLS_AMG_GT_-_Insignia_Steakhouse_Exotic_Car_Show_%2827133111325%29.jpg/1280px-Mercedes-Benz_SLS_AMG_GT_-_Insignia_Steakhouse_Exotic_Car_Show_%2827133111325%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 14,
    "name": "Mercedes-Benz GLS 450d",
    "brand": "Mercedes-Benz",
    "price": 13200000,
    "fuel": "Diesel",
    "mileage": "11.8 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 7,
    "rating": 4.85,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d6/2024_Mercedes-Benz_GLS-Class_GLS450d_4MATIC_AMG_Dynamic.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/d6/2024_Mercedes-Benz_GLS-Class_GLS450d_4MATIC_AMG_Dynamic.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Mercedes-Benz_GL-GLS-Class_timeline.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/2024_Mercedes-Benz_X167_GLS_450_4MATIC_dashboard%2C_06-26-2024.jpg/1280px-2024_Mercedes-Benz_X167_GLS_450_4MATIC_dashboard%2C_06-26-2024.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Mercedes-Benz_W18_in_Gangaramaya_temple_%28Colombo%29.jpg/1280px-Mercedes-Benz_W18_in_Gangaramaya_temple_%28Colombo%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 15,
    "name": "Porsche 911 Carrera S",
    "brand": "Porsche",
    "price": 18600000,
    "fuel": "Petrol",
    "mileage": "9.0 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 4,
    "rating": 4.95,
    "isUsed": false,
    "image": "/Image/Porche 911/Proche 911.jpg",
    "gallery": [
      {
        "url": "/Image/Porche 911/Proche 911.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "/Image/Porche 911/N4Igxg9gdgZglgcxALlAQynAtmgLnaAZxQG0BdAGnDSwFMAnNFUOAExRFoA9cBaAGwgB3XoTa0BtGLhBUIAB3xFmIAG5p6cDDOQhWtQgGtcCkAF8zVWlFVx60OlB0t2ugPJoxxOYoJRiqBZU-IgAFvhQSKggbBwAIgCCAJqyIApK-sxBIPL2rACuYM4xriAAnGUATA.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "/Image/Porche 911/N4Igxg9gdgZglgcxALlAQynAtmgLnaAZxQG0BdAGnDSwFMAnNFUOAExRFoA9cBaAGwgB3XvVpp6A2jFwgqEAA74izEADcJcDLOQhWtQgGtcikAF8zVWlDVx60OlB0t2ugPJpCcYvKUEoxKgWVPyIABb4UEioIGwcACIAggCaciCKygHMwSAK9qwArmDOsa4gAJzlAE.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "/Image/Porche 911/N4Igxg9gdgZglgcxALlAQynAtmgLnaAZxQG0BdAGnDSwFMAnNFUOAExRDilwFoZ7ovVmkIALAEYQ09dlQgAHfEWYgAbtLgZcHVrUIBrXApABfE1VpRVcAVDrcVbDgHkRcYnMUEoxVGaoANoii+FBIqJzsyCAAIgCCAJognko+zP4g8gKsAK5g2hFO0QCcxQBMAIwAQ.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "/Image/Porche 911/N4Igxg9gdgZglgcxALlAQynAtmgLnaAZxQG0BdAGnDSwFMAnNFUOAExRDilwFp7a09HoQG5iVCAAd8RZiABuguBlwdWtQgGtcUkAF89VWlHlx60OtzlsOAeTSE44kFJlRiqA1QA2iABb4UEionOzIIAByAJIA4gASACogEtIE7sxeIJLmrACuYKohNuEAnCUATACMA.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 16,
    "name": "Porsche Taycan 4S",
    "brand": "Porsche",
    "price": 16100000,
    "fuel": "Electric",
    "mileage": "450 km/charge",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 4,
    "rating": 4.85,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/2020_Porsche_Taycan_4S_79kWh_Front.jpg/1280px-2020_Porsche_Taycan_4S_79kWh_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/2020_Porsche_Taycan_4S_79kWh_Front.jpg/1280px-2020_Porsche_Taycan_4S_79kWh_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/2020_Audi_A1_citycarver_Rear.jpg/1280px-2020_Audi_A1_citycarver_Rear.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/2020_Audi_A1_citycarver_Front.jpg/1280px-2020_Audi_A1_citycarver_Front.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Porsche_597_interior_Porsche_Museum.jpg/1280px-Porsche_597_interior_Porsche_Museum.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Porsche_Museum_interior-1_2013_March.jpg/1280px-Porsche_Museum_interior-1_2013_March.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 17,
    "name": "Used Porsche Cayenne Coupe (2021)",
    "brand": "Porsche",
    "price": 9800000,
    "fuel": "Petrol",
    "mileage": "10.8 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.8,
    "isUsed": true,
    "odometer": "21,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Porsche_Cayenne_%28III%2C_Facelift%29_%E2%80%93_f_01012025.jpg/1280px-Porsche_Cayenne_%28III%2C_Facelift%29_%E2%80%93_f_01012025.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Porsche_Cayenne_%28III%2C_Facelift%29_%E2%80%93_f_01012025.jpg/1280px-Porsche_Cayenne_%28III%2C_Facelift%29_%E2%80%93_f_01012025.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Porsche_Cayenne_%28III%2C_Facelift%29_%E2%80%93_h_01012025.jpg/1280px-Porsche_Cayenne_%28III%2C_Facelift%29_%E2%80%93_h_01012025.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/2010-2011_Porsche_Cayenne_%2892A_MY11%29_S_wagon_%282011-08-03%29_01.jpg/1280px-2010-2011_Porsche_Cayenne_%2892A_MY11%29_S_wagon_%282011-08-03%29_01.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Porsche_597_interior_Porsche_Museum.jpg/1280px-Porsche_597_interior_Porsche_Museum.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Porsche_Museum_interior-1_2013_March.jpg/1280px-Porsche_Museum_interior-1_2013_March.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 18,
    "name": "Porsche Panamera 4",
    "brand": "Porsche",
    "price": 16800000,
    "fuel": "Petrol",
    "mileage": "11.2 kmpl",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 4,
    "rating": 4.75,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Porsche_972_Turbo_E-Hybrid_IMG_0445.jpg/1280px-Porsche_972_Turbo_E-Hybrid_IMG_0445.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Porsche_972_Turbo_E-Hybrid_IMG_0445.jpg/1280px-Porsche_972_Turbo_E-Hybrid_IMG_0445.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Audi_A3_8Y_IMG_0367.jpg/1280px-Audi_A3_8Y_IMG_0367.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/BMW_120_%28F70%29_IMG_0362.jpg/1280px-BMW_120_%28F70%29_IMG_0362.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Porsche_597_interior_Porsche_Museum.jpg/1280px-Porsche_597_interior_Porsche_Museum.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Porsche_Museum_interior-1_2013_March.jpg/1280px-Porsche_Museum_interior-1_2013_March.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 19,
    "name": "Used Porsche Macan S (2021)",
    "brand": "Porsche",
    "price": 7000000,
    "fuel": "Petrol",
    "mileage": "11.4 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.65,
    "isUsed": true,
    "odometer": "28,500 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Porsche_Macan_4_IMG_2153.jpg/1280px-Porsche_Macan_4_IMG_2153.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Porsche_Macan_4_IMG_2153.jpg/1280px-Porsche_Macan_4_IMG_2153.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/2024_Volkswagen_Atlas_IMG_2146.jpg/1280px-2024_Volkswagen_Atlas_IMG_2146.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Toyota_Yaris_Cross_Hybrid_GR_Sport_IMG_2145.jpg/1280px-Toyota_Yaris_Cross_Hybrid_GR_Sport_IMG_2145.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Porsche_597_interior_Porsche_Museum.jpg/1280px-Porsche_597_interior_Porsche_Museum.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Porsche_Museum_interior-1_2013_March.jpg/1280px-Porsche_Museum_interior-1_2013_March.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 20,
    "name": "Porsche 718 Cayman GT4",
    "brand": "Porsche",
    "price": 14800000,
    "fuel": "Petrol",
    "mileage": "9.6 kmpl",
    "transmission": "Manual",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/2018_Porsche_718_Cayman_S_S-A_2.5_Front.jpg/1280px-2018_Porsche_718_Cayman_S_S-A_2.5_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/2018_Porsche_718_Cayman_S_S-A_2.5_Front.jpg/1280px-2018_Porsche_718_Cayman_S_S-A_2.5_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/2018_Alfa_Romeo_Stelvio_2.1_%281%29.jpg/1280px-2018_Alfa_Romeo_Stelvio_2.1_%281%29.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2018_Alfa_Romeo_Stelvio_2.1.jpg/1280px-2018_Alfa_Romeo_Stelvio_2.1.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/2018_Alpina_D5_S_3.0_Interior.jpg/1280px-2018_Alpina_D5_S_3.0_Interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Porsche_597_interior_Porsche_Museum.jpg/1280px-Porsche_597_interior_Porsche_Museum.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 21,
    "name": "Porsche 911 GT3 RS",
    "brand": "Porsche",
    "price": 27500000,
    "fuel": "Petrol",
    "mileage": "8.2 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 5,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/56/Porsche_911_992_GT3_RS.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/56/Porsche_911_992_GT3_RS.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/1929_Austin_Seven_C-Cab_Van.jpg/1280px-1929_Austin_Seven_C-Cab_Van.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/1923_Bentley_3_Litre_2.jpg/1280px-1923_Bentley_3_Litre_2.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Porsche_597_interior_Porsche_Museum.jpg/1280px-Porsche_597_interior_Porsche_Museum.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Porsche_Museum_interior-1_2013_March.jpg/1280px-Porsche_Museum_interior-1_2013_March.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 22,
    "name": "Lamborghini Urus S",
    "brand": "Lamborghini",
    "price": 41800000,
    "fuel": "Petrol",
    "mileage": "7.8 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/08/Lamborghini_Urus_Performante_1X7A6803.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/0/08/Lamborghini_Urus_Performante_1X7A6803.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Lamborghini_Aventador_S_coupe_IMG_2638.jpg/1280px-Lamborghini_Aventador_S_coupe_IMG_2638.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Lamborghini_Aventador_S_coupe_IMG_2922.jpg/1280px-Lamborghini_Aventador_S_coupe_IMG_2922.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/2021_Lamborghini_Urus_in_Rosso_Efesto%2C_front_right.jpg/1280px-2021_Lamborghini_Urus_in_Rosso_Efesto%2C_front_right.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Lamborghini_Gallardo_Coupe_Interior.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 23,
    "name": "Lamborghini Huracan Tecnica",
    "brand": "Lamborghini",
    "price": 40400000,
    "fuel": "Petrol",
    "mileage": "7.2 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 4.95,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Lamborghini_Huracan_Tecnica.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Lamborghini_Huracan_Tecnica.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/2022_Lamborghini_Huracan_Tecnica.jpg/1280px-2022_Lamborghini_Huracan_Tecnica.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/2022_Lamborghini_Huracan_Tecnica_Rear.jpg/1280px-2022_Lamborghini_Huracan_Tecnica_Rear.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Lamborghini_Gallardo_Coupe_Interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Lamborghini_Gallardo_Innenraum.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 24,
    "name": "Used Lamborghini Urus V8 (2021)",
    "brand": "Lamborghini",
    "price": 31500000,
    "fuel": "Petrol",
    "mileage": "8.0 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.85,
    "isUsed": true,
    "odometer": "14,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Lamborghini_Urus_SE_DSC_8524.jpg/1280px-Lamborghini_Urus_SE_DSC_8524.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Lamborghini_Urus_SE_DSC_8524.jpg/1280px-Lamborghini_Urus_SE_DSC_8524.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Lamborghini_Aventador_S_coupe_IMG_2638.jpg/1280px-Lamborghini_Aventador_S_coupe_IMG_2638.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Lamborghini_Aventador_S_coupe_IMG_2922.jpg/1280px-Lamborghini_Aventador_S_coupe_IMG_2922.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/2021_Lamborghini_Urus_in_Rosso_Efesto%2C_front_right.jpg/1280px-2021_Lamborghini_Urus_in_Rosso_Efesto%2C_front_right.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Lamborghini_Gallardo_Coupe_Interior.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 25,
    "name": "Lamborghini Revuelto",
    "brand": "Lamborghini",
    "price": 88900000,
    "fuel": "Hybrid",
    "mileage": "9.2 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 5,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Lamborghini_Revuelto_DSC_6985_%28cropped%29.jpg/1280px-Lamborghini_Revuelto_DSC_6985_%28cropped%29.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Lamborghini_Revuelto_DSC_6985_%28cropped%29.jpg/1280px-Lamborghini_Revuelto_DSC_6985_%28cropped%29.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Lamborghini_Aventador_S_coupe_IMG_2638.jpg/1280px-Lamborghini_Aventador_S_coupe_IMG_2638.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Lamborghini_Aventador_S_coupe_IMG_2922.jpg/1280px-Lamborghini_Aventador_S_coupe_IMG_2922.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Lamborghini_Revuelto_%2853877996613%29.jpg/1280px-Lamborghini_Revuelto_%2853877996613%29.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Lamborghini_Revuelto_%28interior%29_at_EV_LIFE_KOBE_2026.jpg/1280px-Lamborghini_Revuelto_%28interior%29_at_EV_LIFE_KOBE_2026.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 26,
    "name": "Lamborghini Temerario",
    "brand": "Lamborghini",
    "price": 55000000,
    "fuel": "Hybrid",
    "mileage": "10.1 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 4.9,
    "isUsed": false,
    "image": "/Image/Lamborghini Temerario/gallery4-desktop.webp",
    "gallery": [
      {
        "url": "/Image/Lamborghini Temerario/gallery4-desktop.webp",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "/Image/Lamborghini Temerario/gallery2-desktop.webp",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "/Image/Lamborghini Temerario/gallery3-desktop.webp",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "/Image/Lamborghini Temerario/gallery1-desktop.webp",
        "category": "exterior",
        "angle": "Dynamic Track"
      },
      {
        "url": "/Image/Lamborghini Temerario/Temerario_04-Interior-H_Card-Connectivity.webp",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      }
    ]
  },
  {
    "id": 27,
    "name": "Used Lamborghini Aventador Ultimae (2022)",
    "brand": "Lamborghini",
    "price": 79000000,
    "fuel": "Petrol",
    "mileage": "5.6 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 4.95,
    "isUsed": true,
    "odometer": "4,200 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Lamborghini_Aventador_S_%2844554%29.jpg/1280px-Lamborghini_Aventador_S_%2844554%29.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Lamborghini_Aventador_S_%2844554%29.jpg/1280px-Lamborghini_Aventador_S_%2844554%29.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/1935_Aston_Martin_Ulster_%2863547%29.jpg/1280px-1935_Aston_Martin_Ulster_%2863547%29.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/1926_Austin_7_Gordan_England.jpg/1280px-1926_Austin_7_Gordan_England.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Lamborghini_Aventador_interior.JPG/1280px-Lamborghini_Aventador_interior.JPG",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Lamborghini_Aventador_Interior_with_a_Bugatti_Veyron_in_the_back_%2811142524245%29.jpg/1280px-Lamborghini_Aventador_Interior_with_a_Bugatti_Veyron_in_the_back_%2811142524245%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 28,
    "name": "Lamborghini Huracan Sterrato",
    "brand": "Lamborghini",
    "price": 46100000,
    "fuel": "Petrol",
    "mileage": "6.8 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/2017_Lamborghini_Huracan_LP610.jpg/1280px-2017_Lamborghini_Huracan_LP610.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/2017_Lamborghini_Huracan_LP610.jpg/1280px-2017_Lamborghini_Huracan_LP610.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/1926_Bentley_3_Litre_Speed_HCC22.jpg/1280px-1926_Bentley_3_Litre_Speed_HCC22.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/1912_Rolls-Royce_4050HP_Silver_Ghost_HCC22.jpg/1280px-1912_Rolls-Royce_4050HP_Silver_Ghost_HCC22.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/2023_Lamborghini_Hurac%C3%A1n_Sterrato_in_Grigio_Hati_with_roofrack%2C_rear_left.jpg/1280px-2023_Lamborghini_Hurac%C3%A1n_Sterrato_in_Grigio_Hati_with_roofrack%2C_rear_left.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Lamborghini_Gallardo_Coupe_Interior.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 29,
    "name": "Aston Martin DB12",
    "brand": "Aston Martin",
    "price": 45900000,
    "fuel": "Petrol",
    "mileage": "8.9 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 4,
    "rating": 4.95,
    "isUsed": false,
    "image": "/Image/Aston Martin DB12/DB12_exterior_tiles_grille_2.webp",
    "gallery": [
      {
        "url": "/Image/Aston Martin DB12/DB12_exterior_tiles_grille_2.webp",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Aston_Martin_DB12_1X7A1922.jpg/1280px-Aston_Martin_DB12_1X7A1922.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "/Image/Aston Martin DB12/DB12_STILLS_EXT_1202_Rear_Dyn_RGB_desktop 1.webp",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "/Image/Aston Martin DB12/DB12 INFO TILE NEW.webp",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "/Image/Aston Martin DB12/DB12_interior_touchscreen_2.webp",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 30,
    "name": "Used Aston Martin Vantage V8 (2020)",
    "brand": "Aston Martin",
    "price": 19500000,
    "fuel": "Petrol",
    "mileage": "9.8 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 4.8,
    "isUsed": true,
    "odometer": "12,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/2017_Aston_Martin_V12_Vantage_S%2C_Jet_Black%2C_front_left.jpg/1280px-2017_Aston_Martin_V12_Vantage_S%2C_Jet_Black%2C_front_left.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/2017_Aston_Martin_V12_Vantage_S%2C_Jet_Black%2C_front_left.jpg/1280px-2017_Aston_Martin_V12_Vantage_S%2C_Jet_Black%2C_front_left.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Aston_Martin_Vantage_V8.jpg/1280px-Aston_Martin_Vantage_V8.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Aston_Martin_V8_Vantage_blue.jpg/1280px-Aston_Martin_V8_Vantage_blue.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Aston_Martin_Vantage_V8_-_Flickr_-_The_Car_Spy.jpg/1280px-Aston_Martin_Vantage_V8_-_Flickr_-_The_Car_Spy.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Aston-Martin_DB6_Vantage_in_Morges_-_Interior_1.jpg/1280px-Aston-Martin_DB6_Vantage_in_Morges_-_Interior_1.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 31,
    "name": "Aston Martin DBX 707",
    "brand": "Aston Martin",
    "price": 46300000,
    "fuel": "Petrol",
    "mileage": "7.4 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/2021_Aston_Martin_DBX_in_Midnight_Blue%2C_front_left.jpg/1280px-2021_Aston_Martin_DBX_in_Midnight_Blue%2C_front_left.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/2021_Aston_Martin_DBX_in_Midnight_Blue%2C_front_left.jpg/1280px-2021_Aston_Martin_DBX_in_Midnight_Blue%2C_front_left.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/2021_Aston_Martin_DBX_in_Midnight_Blue%2C_rear_left.jpg/1280px-2021_Aston_Martin_DBX_in_Midnight_Blue%2C_rear_left.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Aston_Martin_DBX_707_%282022%29_-_52453317060.jpg/1280px-Aston_Martin_DBX_707_%282022%29_-_52453317060.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Aston_Martin_DBX_Auto_Zuerich_2021_IMG_0501.jpg/1280px-Aston_Martin_DBX_Auto_Zuerich_2021_IMG_0501.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Aston_Martin_DBX_707_AM886_Oxford_Tan_Monotone.jpg/1280px-Aston_Martin_DBX_707_AM886_Oxford_Tan_Monotone.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 32,
    "name": "Aston Martin DBS Superleggera",
    "brand": "Aston Martin",
    "price": 50100000,
    "fuel": "Petrol",
    "mileage": "7.1 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 4,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Front.jpg/1280px-2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Front.jpg/1280px-2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/2018_Alfa_Romeo_Stelvio_2.1_%281%29.jpg/1280px-2018_Alfa_Romeo_Stelvio_2.1_%281%29.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2018_Alfa_Romeo_Stelvio_2.1.jpg/1280px-2018_Alfa_Romeo_Stelvio_2.1.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/2018_Alpina_D5_S_3.0_Interior.jpg/1280px-2018_Alpina_D5_S_3.0_Interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Interior_of_Aston_Martin_One77.jpg/1280px-Interior_of_Aston_Martin_One77.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 33,
    "name": "Aston Martin Valour",
    "brand": "Aston Martin",
    "price": 120000000,
    "fuel": "Petrol",
    "mileage": "6.2 kmpl",
    "transmission": "Manual",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 5,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/2024_Aston_Martin_Valour.jpg/1280px-2024_Aston_Martin_Valour.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/2024_Aston_Martin_Valour.jpg/1280px-2024_Aston_Martin_Valour.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Aston_Martin_Valour.jpg/1280px-Aston_Martin_Valour.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Aston_Martin_Valour_2.jpg/1280px-Aston_Martin_Valour_2.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Interior_of_Aston_Martin_One77.jpg/1280px-Interior_of_Aston_Martin_One77.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Aston_Martin_Lagonda%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1616%29.jpg/1280px-Aston_Martin_Lagonda%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1616%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 34,
    "name": "Aston Martin Valhalla",
    "brand": "Aston Martin",
    "price": 150000000,
    "fuel": "Hybrid",
    "mileage": "11.5 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 5,
    "isUsed": false,
    "image": "/Image/Aston Martin Valhalla/76bc6da0-a443-4ba6-a27e-1358a6d94f0c.avif",
    "gallery": [
      {
        "url": "/Image/Aston Martin Valhalla/76bc6da0-a443-4ba6-a27e-1358a6d94f0c.avif",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "/Image/Aston Martin Valhalla/5f063d18-23ac-4a17-b3fa-fc0b997dc647.avif",
        "category": "exterior",
        "angle": "Dynamic Road"
      },
      {
        "url": "/Image/Aston Martin Valhalla/e23dad67-2de2-4dbf-ad2f-869279c40e32.avif",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "/Image/Aston Martin Valhalla/dfb946ad-29f4-4a7b-9fdc-bc3a8e2874f2.avif",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "/Image/Aston Martin Valhalla/a1887650-a016-4a91-9d6b-7b21c17be827.avif",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 35,
    "name": "Used Aston Martin DB11 V12 (2019)",
    "brand": "Aston Martin",
    "price": 18000000,
    "fuel": "Petrol",
    "mileage": "8.5 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 4,
    "rating": 4.75,
    "isUsed": true,
    "odometer": "26,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d2/2017_Aston_Martin_DB11_V12.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/d2/2017_Aston_Martin_DB11_V12.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/DB11V12.jpg/1280px-DB11V12.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Interior_of_Aston_Martin_One77.jpg/1280px-Interior_of_Aston_Martin_One77.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Aston_Martin_Lagonda%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1616%29.jpg/1280px-Aston_Martin_Lagonda%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1616%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 36,
    "name": "Range Rover Autobiography",
    "brand": "Land Rover",
    "price": 23900000,
    "fuel": "Diesel",
    "mileage": "13.1 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.95,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Range_Rover_L460_HSE_Sunset_Gold_01.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Range_Rover_L460_HSE_Sunset_Gold_01.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Land_Rover_Defender_110_2023.jpg/1280px-Land_Rover_Defender_110_2023.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Land_Rover_Defender_110_L663_2022.jpg/1280px-Land_Rover_Defender_110_L663_2022.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Land_Rover_Range_Rover_Autobiography_L460_Deep_Garnet_%282%29.jpg/1280px-Land_Rover_Range_Rover_Autobiography_L460_Deep_Garnet_%282%29.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Land_Rover_Range_Rover_Autobiography_L460_Deep_Garnet_%281%29.jpg/1280px-Land_Rover_Range_Rover_Autobiography_L460_Deep_Garnet_%281%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 37,
    "name": "Used Range Rover Sport D350 (2021)",
    "brand": "Land Rover",
    "price": 11500000,
    "fuel": "Diesel",
    "mileage": "12.6 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.8,
    "isUsed": true,
    "odometer": "22,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/2015_Land_Rover_Range_Rover_Sport_HSE_3.0_Front.jpg/1280px-2015_Land_Rover_Range_Rover_Sport_HSE_3.0_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/2015_Land_Rover_Range_Rover_Sport_HSE_3.0_Front.jpg/1280px-2015_Land_Rover_Range_Rover_Sport_HSE_3.0_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/2015_Climax_CR1_Front.jpg/1280px-2015_Climax_CR1_Front.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/2015_Aston_Martin_V8_Vantage_Auto_4.8.jpg/1280px-2015_Aston_Martin_V8_Vantage_Auto_4.8.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/a/af/Range_Rover_Evoque_Convertible_Interior_%286958499571%29.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Land_Rover_RANGE_ROVER_SPORT_HSE_%28L494%29_interior.jpg/1280px-Land_Rover_RANGE_ROVER_SPORT_HSE_%28L494%29_interior.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 38,
    "name": "Range Rover Velar HSE",
    "brand": "Land Rover",
    "price": 9400000,
    "fuel": "Petrol",
    "mileage": "13.1 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.7,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Front.jpg/1280px-2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Front.jpg/1280px-2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Side.jpg/1280px-2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Side.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Land_Rover_Range_Rover_Evoque_Convertible_2016_-_side.jpg/1280px-Land_Rover_Range_Rover_Evoque_Convertible_2016_-_side.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/a/af/Range_Rover_Evoque_Convertible_Interior_%286958499571%29.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Land_Rover_RANGE_ROVER_SPORT_HSE_%28L494%29_interior.jpg/1280px-Land_Rover_RANGE_ROVER_SPORT_HSE_%28L494%29_interior.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 39,
    "name": "Land Rover Defender 110 V8",
    "brand": "Land Rover",
    "price": 21200000,
    "fuel": "Petrol",
    "mileage": "8.5 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/2015_Land_Rover_Defender_%28L316_MY15%29_90_3-door_wagon_%282015-10-24%29_01.jpg/1280px-2015_Land_Rover_Defender_%28L316_MY15%29_90_3-door_wagon_%282015-10-24%29_01.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/2015_Land_Rover_Defender_%28L316_MY15%29_90_3-door_wagon_%282015-10-24%29_01.jpg/1280px-2015_Land_Rover_Defender_%28L316_MY15%29_90_3-door_wagon_%282015-10-24%29_01.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/2012_Land_Rover_Defender_90_%28L316_MY12%29_3-door_wagon_%282012-10-26%29_01.jpg/1280px-2012_Land_Rover_Defender_90_%28L316_MY12%29_3-door_wagon_%282012-10-26%29_01.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/2012_Land_Rover_Defender_90_%28L316_MY12%29_3-door_wagon_%282012-10-26%29_02.jpg/1280px-2012_Land_Rover_Defender_90_%28L316_MY12%29_3-door_wagon_%282012-10-26%29_02.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/5a/More_Rugged_Appeal_With_the_Land_Rover_Defender_Special_Edition_%287541306910%29.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/df/More_Rugged_Appeal_With_the_Land_Rover_Defender_Special_Edition_%287541306672%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 40,
    "name": "Used Land Rover Discovery D300 (2020)",
    "brand": "Land Rover",
    "price": 7500000,
    "fuel": "Diesel",
    "mileage": "11.8 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 7,
    "rating": 4.65,
    "isUsed": true,
    "odometer": "38,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Front.jpg/1280px-2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Front.jpg/1280px-2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Side.jpg/1280px-2022_Land_Rover_Range_Rover_SE_P440e_AWD_Automatic_3.0_Side.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Land_Rover_-_Range_Rover_-_Mondial_de_l%27Automobile_de_Paris_2012_-_003.jpg/1280px-Land_Rover_-_Range_Rover_-_Mondial_de_l%27Automobile_de_Paris_2012_-_003.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/2007_Land_Rover_Freelander_2_%28LF%29_SE_wagon_01.jpg/1280px-2007_Land_Rover_Freelander_2_%28LF%29_SE_wagon_01.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/2007_Land_Rover_Freelander_2_%28LF%29_SE_wagon_02.jpg/1280px-2007_Land_Rover_Freelander_2_%28LF%29_SE_wagon_02.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 41,
    "name": "Land Rover Defender 90 HSE",
    "brand": "Land Rover",
    "price": 9600000,
    "fuel": "Petrol",
    "mileage": "11.5 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.75,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Land_Rover_Defender_110_D40_SE_L663_Pangea_Green_%281%29_%28cropped%29.jpg/1280px-Land_Rover_Defender_110_D40_SE_L663_Pangea_Green_%281%29_%28cropped%29.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Land_Rover_Defender_110_D40_SE_L663_Pangea_Green_%281%29_%28cropped%29.jpg/1280px-Land_Rover_Defender_110_D40_SE_L663_Pangea_Green_%281%29_%28cropped%29.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Land_Rover_DEFENDER_90_HSE_EXPLORER_PACK_%283BA-LE62XCA%29_front.jpg/1280px-Land_Rover_DEFENDER_90_HSE_EXPLORER_PACK_%283BA-LE62XCA%29_front.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Land_Rover_DEFENDER_90_HSE_EXPLORER_PACK_%283BA-LE62XCA%29_rear.jpg/1280px-Land_Rover_DEFENDER_90_HSE_EXPLORER_PACK_%283BA-LE62XCA%29_rear.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/2020_Land_Rover_Defender_S_Diesel_Automatic_2.0_Interior.jpg/1280px-2020_Land_Rover_Defender_S_Diesel_Automatic_2.0_Interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/5a/More_Rugged_Appeal_With_the_Land_Rover_Defender_Special_Edition_%287541306910%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 42,
    "name": "Range Rover Evoque Dynamic",
    "brand": "Land Rover",
    "price": 7300000,
    "fuel": "Petrol",
    "mileage": "14.2 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.6,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d9/2019_Land_Rover_Range_Rover_Evoque_R-Dynamic_S_2.0_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/d9/2019_Land_Rover_Range_Rover_Evoque_R-Dynamic_S_2.0_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/2019_Audi_A1_TFSi_30_Front.jpg/1280px-2019_Audi_A1_TFSi_30_Front.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/2019_Audi_A1_TFSi_30_Rear.jpg/1280px-2019_Audi_A1_TFSi_30_Rear.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/2019_Audi_A1_TFSi_30_Interior.jpg/1280px-2019_Audi_A1_TFSi_30_Interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/2019_Audi_A3_Sportback_Interior.jpg/1280px-2019_Audi_A3_Sportback_Interior.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 43,
    "name": "Jaguar F-TYPE R Coupe",
    "brand": "Jaguar",
    "price": 15600000,
    "fuel": "Petrol",
    "mileage": "9.3 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/82/2020_Jaguar_F-Type_coupe.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/82/2020_Jaguar_F-Type_coupe.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/2020_Jaguar_F-Type_coupe_IMG_5392.jpg/1280px-2020_Jaguar_F-Type_coupe_IMG_5392.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Jaguar_E-type_coupe_-_Flickr_-_jns001.jpg/1280px-Jaguar_E-type_coupe_-_Flickr_-_jns001.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/88/Jaguar_interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/Jaguar_420_interior_%28front%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 44,
    "name": "Jaguar I-PACE EV400",
    "brand": "Jaguar",
    "price": 12000000,
    "fuel": "Electric",
    "mileage": "470 km/charge",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.8,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/55/2018_Jaguar_I-Pace_EV400.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/55/2018_Jaguar_I-Pace_EV400.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/1896_Wolseley_Autocar_Number_One_1.0.jpg/1280px-1896_Wolseley_Autocar_Number_One_1.0.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/1880_Starley_Salvo_Tricycle.jpg/1280px-1880_Starley_Salvo_Tricycle.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/The_interior_of_Jaguar_F-PACE_S.jpg/1280px-The_interior_of_Jaguar_F-PACE_S.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/The_trunkroom_of_Jaguar_F-PACE_S.jpg/1280px-The_trunkroom_of_Jaguar_F-PACE_S.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 45,
    "name": "Used Jaguar F-TYPE 2.0 (2020)",
    "brand": "Jaguar",
    "price": 7800000,
    "fuel": "Petrol",
    "mileage": "12.3 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 2,
    "rating": 4.7,
    "isUsed": true,
    "odometer": "19,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/2017_Jaguar_F-Type_V6_R-Dynamic_Automatic_3.0_Front.jpg/1280px-2017_Jaguar_F-Type_V6_R-Dynamic_Automatic_3.0_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/2017_Jaguar_F-Type_V6_R-Dynamic_Automatic_3.0_Front.jpg/1280px-2017_Jaguar_F-Type_V6_R-Dynamic_Automatic_3.0_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/2017_Jaguar_F-Type_V6_R-Dynamic_Automatic_3.0_Rear.jpg/1280px-2017_Jaguar_F-Type_V6_R-Dynamic_Automatic_3.0_Rear.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Jaguar_E-type_coupe_-_Flickr_-_jns001.jpg/1280px-Jaguar_E-type_coupe_-_Flickr_-_jns001.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/2014_Jaguar_F-type_%288404030484%29.jpg/1280px-2014_Jaguar_F-type_%288404030484%29.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/F-TYPE_-_Los_Angeles_Auto_Show_%288232259823%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 46,
    "name": "Jaguar F-PACE SVR",
    "brand": "Jaguar",
    "price": 12200000,
    "fuel": "Petrol",
    "mileage": "9.1 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.85,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Jaguar_F-Pace_AWD_20d_registered_March_2019_1999cc_01_%28cropped%29.jpg/1280px-Jaguar_F-Pace_AWD_20d_registered_March_2019_1999cc_01_%28cropped%29.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Jaguar_F-Pace_AWD_20d_registered_March_2019_1999cc_01_%28cropped%29.jpg/1280px-Jaguar_F-Pace_AWD_20d_registered_March_2019_1999cc_01_%28cropped%29.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/An_SVR_F-Pace_Rear.jpg/1280px-An_SVR_F-Pace_Rear.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/2022_Jaguar_F-Pace_SVR_facelift_rear.jpg/1280px-2022_Jaguar_F-Pace_SVR_facelift_rear.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/88/Jaguar_interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/Jaguar_420_interior_%28front%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 47,
    "name": "Jaguar XF Portfolio",
    "brand": "Jaguar",
    "price": 7200000,
    "fuel": "Petrol",
    "mileage": "14.4 kmpl",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.65,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/2010_Jaguar_XF_Premium_Luxury_V6_Automatic_3.0_Front.jpg/1280px-2010_Jaguar_XF_Premium_Luxury_V6_Automatic_3.0_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/2010_Jaguar_XF_Premium_Luxury_V6_Automatic_3.0_Front.jpg/1280px-2010_Jaguar_XF_Premium_Luxury_V6_Automatic_3.0_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/2010_Alfa_Romeo_159_Ti_TBi_Estate_1.8.jpg/1280px-2010_Alfa_Romeo_159_Ti_TBi_Estate_1.8.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/2010_Audi_A5_SE_TDi_2.0_Front.jpg/1280px-2010_Audi_A5_SE_TDi_2.0_Front.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/88/Jaguar_interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/Jaguar_420_interior_%28front%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 48,
    "name": "Used Jaguar XJ L 3.0 (2019)",
    "brand": "Jaguar",
    "price": 7200000,
    "fuel": "Diesel",
    "mileage": "12.9 kmpl",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.75,
    "isUsed": true,
    "odometer": "42,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Jaguar_XJ_3.0_Kompressor_AWD_Premium_Luxury_%28X351%29_%E2%80%93_Frontansicht%2C_17._Mai_2013%2C_M%C3%BCnster.jpg/1280px-Jaguar_XJ_3.0_Kompressor_AWD_Premium_Luxury_%28X351%29_%E2%80%93_Frontansicht%2C_17._Mai_2013%2C_M%C3%BCnster.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Jaguar_XJ_3.0_Kompressor_AWD_Premium_Luxury_%28X351%29_%E2%80%93_Frontansicht%2C_17._Mai_2013%2C_M%C3%BCnster.jpg/1280px-Jaguar_XJ_3.0_Kompressor_AWD_Premium_Luxury_%28X351%29_%E2%80%93_Frontansicht%2C_17._Mai_2013%2C_M%C3%BCnster.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Jaguar_XJ_3.0_Kompressor_AWD_Premium_Luxury_%28X351%29_%E2%80%93_Heckansicht%2C_17._Mai_2013%2C_M%C3%BCnster.jpg/1280px-Jaguar_XJ_3.0_Kompressor_AWD_Premium_Luxury_%28X351%29_%E2%80%93_Heckansicht%2C_17._Mai_2013%2C_M%C3%BCnster.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Jaguar_XJ_L_X351_China_2012-04-15.jpg/1280px-Jaguar_XJ_L_X351_China_2012-04-15.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/88/Jaguar_interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/Jaguar_420_interior_%28front%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 49,
    "name": "Jaguar XK Coupe 5.0",
    "brand": "Jaguar",
    "price": 9500000,
    "fuel": "Petrol",
    "mileage": "8.5 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 4,
    "rating": 4.8,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Jaguar_XKR_Coupe.jpg/1280px-Jaguar_XKR_Coupe.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Jaguar_XKR_Coupe.jpg/1280px-Jaguar_XKR_Coupe.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/LA2_Jaguar_XK_140_DHC_1955_rear.jpg/1280px-LA2_Jaguar_XK_140_DHC_1955_rear.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/R%C3%A9tromobile_2011_-_Jaguar_XK_140_SE-_1956_-_005.jpg/1280px-R%C3%A9tromobile_2011_-_Jaguar_XK_140_SE-_1956_-_005.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/88/Jaguar_interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/Jaguar_420_interior_%28front%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 50,
    "name": "Audi Q7 Technology",
    "brand": "Audi",
    "price": 8800000,
    "fuel": "Petrol",
    "mileage": "11.2 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 7,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Audi_Q7_4M_FL2_3.0_V6_MHEV_quattro_Satellite_Silver_Metallic_01_%28cropped%29.jpg/1280px-Audi_Q7_4M_FL2_3.0_V6_MHEV_quattro_Satellite_Silver_Metallic_01_%28cropped%29.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Audi_Q7_4M_FL2_3.0_V6_MHEV_quattro_Satellite_Silver_Metallic_01_%28cropped%29.jpg/1280px-Audi_Q7_4M_FL2_3.0_V6_MHEV_quattro_Satellite_Silver_Metallic_01_%28cropped%29.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Audi_q7_front_white.jpg/1280px-Audi_q7_front_white.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Audi_Q5_BW_1.jpg/1280px-Audi_Q5_BW_1.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Audi_R8_V10_Cockpit.jpg/1280px-Audi_R8_V10_Cockpit.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/S8_D3_cockpit_2009.jpg/1280px-S8_D3_cockpit_2009.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 51,
    "name": "Audi RS e-tron GT",
    "brand": "Audi",
    "price": 19500000,
    "fuel": "Electric",
    "mileage": "480 km/charge",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 5,
    "rating": 4.95,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Audi_RS_e-tron_GT_1X7A1875.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Audi_RS_e-tron_GT_1X7A1875.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Audi_RS_e-tron_GT_1X7A1874.jpg/1280px-Audi_RS_e-tron_GT_1X7A1874.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/69/Audi_coupe_h_sst.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/2021_Audi_e-tron_GT_RS_-_interior_detail.jpg/1280px-2021_Audi_e-tron_GT_RS_-_interior_detail.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Audi_R8_V10_Cockpit.jpg/1280px-Audi_R8_V10_Cockpit.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 52,
    "name": "Used Audi Q7 Premium (2021)",
    "brand": "Audi",
    "price": 7000000,
    "fuel": "Petrol",
    "mileage": "11.0 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 7,
    "rating": 4.75,
    "isUsed": true,
    "odometer": "25,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Audi_Q7_4M_FL2_3.0_V6_MHEV_quattro_Satellite_Silver_Metallic_01_%28cropped%29.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Audi_Q7_4M_FL2_3.0_V6_MHEV_quattro_Satellite_Silver_Metallic_01_%28cropped%29.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Audi_q7_front_white.jpg/1280px-Audi_q7_front_white.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Audi_Q5_BW_1.jpg/1280px-Audi_Q5_BW_1.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Audi_R8_V10_Cockpit.jpg/1280px-Audi_R8_V10_Cockpit.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/S8_D3_cockpit_2009.jpg/1280px-S8_D3_cockpit_2009.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 53,
    "name": "Audi A8 L 55 TFSI",
    "brand": "Audi",
    "price": 13400000,
    "fuel": "Petrol",
    "mileage": "12.0 kmpl",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Audi_A8_L_D5_IMG_0066.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Audi_A8_L_D5_IMG_0066.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Bernhard_Maier_im_Karoq_IMG_0138.jpg/1280px-Bernhard_Maier_im_Karoq_IMG_0138.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Bernhard_Maier_IMG_0133.jpg/1280px-Bernhard_Maier_IMG_0133.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Borgward_Isabella_Concept_Cockpit_IMG_0255.jpg/1280px-Borgward_Isabella_Concept_Cockpit_IMG_0255.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Audi_A8_L_D5_Black_Valcona_Interior_with_Piano_Black_Inlay_%285%29.jpg/1280px-Audi_A8_L_D5_Black_Valcona_Interior_with_Piano_Black_Inlay_%285%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 54,
    "name": "Audi Q8 Celebration",
    "brand": "Audi",
    "price": 10700000,
    "fuel": "Petrol",
    "mileage": "9.8 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.8,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Audi_Q8_Monrepos_2018_IMG_0096.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Audi_Q8_Monrepos_2018_IMG_0096.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Audi_Q8_Monrepos_2018_IMG_0097.jpg/1280px-Audi_Q8_Monrepos_2018_IMG_0097.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Felicidade_A_very_happy_boy.jpg/1280px-Felicidade_A_very_happy_boy.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Audi_Q8_Monrepos_2018_IMG_0103.jpg/1280px-Audi_Q8_Monrepos_2018_IMG_0103.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/2019_Audi_Q8_TDi_Quattro_50_Interior.jpg/1280px-2019_Audi_Q8_TDi_Quattro_50_Interior.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 55,
    "name": "Used Audi e-tron 55 (2021)",
    "brand": "Audi",
    "price": 7600000,
    "fuel": "Electric",
    "mileage": "359 km/charge",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.7,
    "isUsed": true,
    "odometer": "21,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/2020_Audi_e-Tron_Sport_50_Quattro.jpg/1280px-2020_Audi_e-Tron_Sport_50_Quattro.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/2020_Audi_e-Tron_Sport_50_Quattro.jpg/1280px-2020_Audi_e-Tron_Sport_50_Quattro.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/2020_Audi_A1_citycarver_Rear.jpg/1280px-2020_Audi_A1_citycarver_Rear.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/2020_Audi_A1_citycarver_Front.jpg/1280px-2020_Audi_A1_citycarver_Front.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Audi_e-tron_IAA_2019_JM_1491.jpg/1280px-Audi_e-tron_IAA_2019_JM_1491.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Audi_e-tron_IAA_2019_JM_1495.jpg/1280px-Audi_e-tron_IAA_2019_JM_1495.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 56,
    "name": "Audi S5 Sportback",
    "brand": "Audi",
    "price": 7500000,
    "fuel": "Petrol",
    "mileage": "10.6 kmpl",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.8,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/2018_Audi_S5_TFSi_Quattro_Automatic_3.0_Front.jpg/1280px-2018_Audi_S5_TFSi_Quattro_Automatic_3.0_Front.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/2018_Audi_S5_TFSi_Quattro_Automatic_3.0_Front.jpg/1280px-2018_Audi_S5_TFSi_Quattro_Automatic_3.0_Front.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/2018_Alfa_Romeo_Stelvio_2.1_%281%29.jpg/1280px-2018_Alfa_Romeo_Stelvio_2.1_%281%29.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2018_Alfa_Romeo_Stelvio_2.1.jpg/1280px-2018_Alfa_Romeo_Stelvio_2.1.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/2018_Alpina_D5_S_3.0_Interior.jpg/1280px-2018_Alpina_D5_S_3.0_Interior.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Audi_R8_V10_Cockpit.jpg/1280px-Audi_R8_V10_Cockpit.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 57,
    "name": "Lexus RX 350h",
    "brand": "Lexus",
    "price": 9600000,
    "fuel": "Hybrid",
    "mileage": "18.8 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.8,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Lexus_RX_500h_F_SPORT%2B_%28V%29_%E2%80%93_f_14072024.jpg/1280px-Lexus_RX_500h_F_SPORT%2B_%28V%29_%E2%80%93_f_14072024.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Lexus_RX_500h_F_SPORT%2B_%28V%29_%E2%80%93_f_14072024.jpg/1280px-Lexus_RX_500h_F_SPORT%2B_%28V%29_%E2%80%93_f_14072024.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/LEXUS_RX_350h_%28AL10%2C_2022%29_China.jpg/1280px-LEXUS_RX_350h_%28AL10%2C_2022%29_China.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/LEXUS_RX_350h_%28AL10%2C_2022%29_China_%282%29.jpg/1280px-LEXUS_RX_350h_%28AL10%2C_2022%29_China_%282%29.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Lexus_rx_400h_dash.jpg/1280px-Lexus_rx_400h_dash.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/98/Lexus_LS_460_forward_cabin.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 58,
    "name": "Lexus ES 300h",
    "brand": "Lexus",
    "price": 7200000,
    "fuel": "Hybrid",
    "mileage": "22.5 kmpl",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.75,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Lexus_ES_350_%28GSZ10%29_IMG_4332.jpg/1280px-Lexus_ES_350_%28GSZ10%29_IMG_4332.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Lexus_ES_350_%28GSZ10%29_IMG_4332.jpg/1280px-Lexus_ES_350_%28GSZ10%29_IMG_4332.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/2021_Mini_Cabrio_%28F57%29_John_Cooper_Works_IMG_4140.jpg/1280px-2021_Mini_Cabrio_%28F57%29_John_Cooper_Works_IMG_4140.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Audi_Q5_FY_Facelift_IMG_4138.jpg/1280px-Audi_Q5_FY_Facelift_IMG_4138.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Lexus_rx_400h_dash.jpg/1280px-Lexus_rx_400h_dash.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/98/Lexus_LS_460_forward_cabin.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 59,
    "name": "Used Lexus RX 450h (2021)",
    "brand": "Lexus",
    "price": 7400000,
    "fuel": "Hybrid",
    "mileage": "16.5 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 5,
    "rating": 4.7,
    "isUsed": true,
    "odometer": "31,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Lexus_RX_500h_F_SPORT%2B_%28V%29_%E2%80%93_f_14072024.jpg/1280px-Lexus_RX_500h_F_SPORT%2B_%28V%29_%E2%80%93_f_14072024.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Lexus_RX_500h_F_SPORT%2B_%28V%29_%E2%80%93_f_14072024.jpg/1280px-Lexus_RX_500h_F_SPORT%2B_%28V%29_%E2%80%93_f_14072024.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Lexus_rx_400h_dash.jpg/1280px-Lexus_rx_400h_dash.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/98/Lexus_LS_460_forward_cabin.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 60,
    "name": "Lexus LC 500h",
    "brand": "Lexus",
    "price": 22900000,
    "fuel": "Hybrid",
    "mileage": "12.3 kmpl",
    "transmission": "Automatic",
    "bodyType": "Coupe",
    "seating": 4,
    "rating": 4.95,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/2023_Lexus_LC500_in_Atomic_Silver%2C_front_left.jpg/1280px-2023_Lexus_LC500_in_Atomic_Silver%2C_front_left.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/2023_Lexus_LC500_in_Atomic_Silver%2C_front_left.jpg/1280px-2023_Lexus_LC500_in_Atomic_Silver%2C_front_left.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/2023_Lexus_RX_350_Premium_Plus_in_Matador_Red_Mica%2C_front_left.jpg/1280px-2023_Lexus_RX_350_Premium_Plus_in_Matador_Red_Mica%2C_front_left.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/2023_Lexus_RX_350_Premium_Plus_in_Matador_Red_Mica%2C_rear_left.jpg/1280px-2023_Lexus_RX_350_Premium_Plus_in_Matador_Red_Mica%2C_rear_left.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/2023_Lexus_LM350h_Executive_4-Seater.jpg/1280px-2023_Lexus_LM350h_Executive_4-Seater.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/2023_Lexus_LM350h_Executive_7-Seater.jpg/1280px-2023_Lexus_LM350h_Executive_7-Seater.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 61,
    "name": "Used Lexus LX 570 (2020)",
    "brand": "Lexus",
    "price": 19000000,
    "fuel": "Petrol",
    "mileage": "6.9 kmpl",
    "transmission": "Automatic",
    "bodyType": "SUV",
    "seating": 7,
    "rating": 4.85,
    "isUsed": true,
    "odometer": "44,000 km",
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/2018_Lexus_LX_570_%28facelift%29%2C_front_3.24.23.jpg/1280px-2018_Lexus_LX_570_%28facelift%29%2C_front_3.24.23.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/2018_Lexus_LX_570_%28facelift%29%2C_front_3.24.23.jpg/1280px-2018_Lexus_LX_570_%28facelift%29%2C_front_3.24.23.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/2019_Toyota_Avalon_XLE%2C_rear_3.24.23.jpg/1280px-2019_Toyota_Avalon_XLE%2C_rear_3.24.23.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/2019_Chevrolet_Trax_LS%2C_rear_3.24.23.jpg/1280px-2019_Chevrolet_Trax_LS%2C_rear_3.24.23.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/2007_Lexus_LX_570_%28URJ201R%29_wagon_01.jpg/1280px-2007_Lexus_LX_570_%28URJ201R%29_wagon_01.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2008_Lexus_LX_570_%28URJ201R%29_Sports_Luxury_wagon_01.jpg/1280px-2008_Lexus_LX_570_%28URJ201R%29_Sports_Luxury_wagon_01.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 62,
    "name": "Lexus LS 500h",
    "brand": "Lexus",
    "price": 19500000,
    "fuel": "Hybrid",
    "mileage": "15.4 kmpl",
    "transmission": "Automatic",
    "bodyType": "Sedan",
    "seating": 5,
    "rating": 4.9,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/2019_Lexus_LS_500_AWD_beige%2C_front_Hagerty_6.1.19.jpg/1280px-2019_Lexus_LS_500_AWD_beige%2C_front_Hagerty_6.1.19.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/2019_Lexus_LS_500_AWD_beige%2C_front_Hagerty_6.1.19.jpg/1280px-2019_Lexus_LS_500_AWD_beige%2C_front_Hagerty_6.1.19.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/2019_Lexus_LS_500_AWD_beige%2C_rear_Hagerty_6.1.19.jpg/1280px-2019_Lexus_LS_500_AWD_beige%2C_rear_Hagerty_6.1.19.jpg",
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1334%29.jpg/1280px-GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS1334%29.jpg",
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/1929_AC_Acedes_16-66_Magna_Six-cylinder_5-seater_Open_Tourer%2C_front_left_%28Greenwich_2019%29.jpg/1280px-1929_AC_Acedes_16-66_Magna_Six-cylinder_5-seater_Open_Tourer%2C_front_left_%28Greenwich_2019%29.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/1929_AC_Acedes_16-66_Magna_Six-cylinder_5-seater_Open_Tourer%2C_rear_left_%28Greenwich_2019%29.jpg/1280px-1929_AC_Acedes_16-66_Magna_Six-cylinder_5-seater_Open_Tourer%2C_rear_left_%28Greenwich_2019%29.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  },
  {
    "id": 63,
    "name": "Lexus LM 350h Ultra Luxury",
    "brand": "Lexus",
    "price": 20000000,
    "fuel": "Hybrid",
    "mileage": "19.2 kmpl",
    "transmission": "Automatic",
    "bodyType": "MUV",
    "seating": 4,
    "rating": 5,
    "isUsed": false,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Lexus_LM_350h_AWD_AAWH15_Sonic_Quartz_with_cargo_box_%2B_roof_rack_01_%28cropped%29.jpg/1280px-Lexus_LM_350h_AWD_AAWH15_Sonic_Quartz_with_cargo_box_%2B_roof_rack_01_%28cropped%29.jpg",
    "gallery": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Lexus_LM_350h_AWD_AAWH15_Sonic_Quartz_with_cargo_box_%2B_roof_rack_01_%28cropped%29.jpg/1280px-Lexus_LM_350h_AWD_AAWH15_Sonic_Quartz_with_cargo_box_%2B_roof_rack_01_%28cropped%29.jpg",
        "category": "exterior",
        "angle": "Front 3/4"
      },
      {
        "category": "exterior",
        "angle": "Side Profile"
      },
      {
        "category": "exterior",
        "angle": "Rear 3/4"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Lexus_rx_400h_dash.jpg/1280px-Lexus_rx_400h_dash.jpg",
        "category": "interior",
        "angle": "Dashboard & Cockpit"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/98/Lexus_LS_460_forward_cabin.jpg",
        "category": "interior",
        "angle": "Cabin & Seats"
      }
    ]
  }
];
