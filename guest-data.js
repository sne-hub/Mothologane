const TABLES = [
  {
    "table": "Head Table",
    "number": null,
    "group": "Bride & Groom",
    "guests": [
      "Boitumelo Motshologane",
      "Unathi Chonco"
    ]
  },
  {
    "table": "Table 01",
    "number": "01",
    "group": "Chonco Family (Reserved)",
    "guests": [
      "Chonco Family 1",
      "Chonco Family 2",
      "Chonco Family 3",
      "Chonco Family 4",
      "Chonco Family 5",
      "Chonco Family 6",
      "Chonco Family 7",
      "Chonco Family 8",
      "Chonco Family 9",
      "Chonco Family 10"
    ]
  },
  {
    "table": "Table 02",
    "number": "02",
    "group": "Chonco Family (Reserved)",
    "guests": [
      "Chonco Family 11",
      "Chonco Family 12",
      "Chonco Family 13",
      "Chonco Family 14",
      "Chonco Family 15",
      "Chonco Family 16",
      "Chonco Family 17",
      "Chonco Family 18",
      "Chonco Family 19",
      "Chonco Family 20"
    ]
  },
  {
    "table": "Table 03",
    "number": "03",
    "group": "Chonco Family (Reserved)",
    "guests": [
      "Chonco Family 21",
      "Chonco Family 22",
      "Chonco Family 23",
      "Chonco Family 24",
      "Chonco Family 25",
      "Chonco Family 26",
      "Chonco Family 27",
      "Chonco Family 28",
      "Chonco Family 29",
      "Chonco Family 30"
    ]
  },
  {
    "table": "Table 04",
    "number": "04",
    "group": "Chonco Family (Reserved)",
    "guests": [
      "Chonco Family 31",
      "Chonco Family 32",
      "Chonco Family 33",
      "Chonco Family 34",
      "Chonco Family 35",
      "Chonco Family 36",
      "Chonco Family 37",
      "Chonco Family 38"
    ]
  },
  {
    "table": "Table 05",
    "number": "05",
    "group": "Moratwe Friends",
    "guests": [
      "Tokky Morolo",
      "Somo Molefi",
      "Plus-one of Somo Molefi",
      "Lindiwe Matlhabe",
      "Moabi Mathibe",
      "Mimi Mathibe",
      "Merriam Legana"
    ]
  },
  {
    "table": "Table 06",
    "number": "06",
    "group": "B2 & Thato Friends",
    "guests": [
      "Lerato Molefi",
      "Naledi Pooe",
      "Lazola Mabandla",
      "Angel Mathibe",
      "Michelle Mmope",
      "Mike Kekana",
      "Phuti Hanyane",
      "Wame Maphage"
    ]
  },
  {
    "table": "Table 07",
    "number": "07",
    "group": "Bridal Party",
    "guests": [
      "Maxine Sabeta",
      "Ashleigh Abrahams",
      "Panashe Geoffrey Sabeta",
      "Nagitta Koikanyang",
      "Ofentse Koikanyang",
      "Denise Kabugujjo",
      "Yedidia Muk'mar",
      "Judah Rashirai",
      "Vusumuzi Maquebela",
      "Avethandwa Abrahams"
    ]
  },
  {
    "table": "Table 08",
    "number": "08",
    "group": "Bridal Siblings & Partners",
    "guests": [
      "Tshepiso Chonco",
      "Phumelele Chonco",
      "Neo Matomane",
      "Thato Motshologane",
      "Moratwe Motshologane",
      "Moenyana Mautlane",
      "Weza Matomane",
      "Boitumelo Motshologane",
      "Mmenyana Maema"
    ]
  },
  {
    "table": "Table 09",
    "number": "09",
    "group": "Motshologane Elders",
    "guests": [
      "Queen Mogodi",
      "Tlhobogang Molefe",
      "Ntshwenyi Molefe",
      "Tshepang Molefe",
      "Masekolo Motshologane",
      "Nichodimus Motshologane",
      "Richard Mogorosi",
      "Mmaletsatsi Mogorosi",
      "Regina Molekwa",
      "Mapula Molefe"
    ]
  },
  {
    "table": "Table 10",
    "number": "10",
    "group": "Family Elders",
    "guests": [
      "Butiki Motshologane",
      "Plus-one of Butiki Motshologane",
      "Tshegofatso Mautlane",
      "Shima Rasego",
      "Maria Rasego",
      "Mpele Bokaba",
      "Mankhona Magodielo",
      "Tebogo Mautlane",
      "Enoch Zikalala"
    ]
  },
  {
    "table": "Table 11",
    "number": "11",
    "group": "Delegation",
    "guests": [
      "Thabang Mautlane",
      "Tshidi Mautlane",
      "Mmemme Maieane",
      "Motlatsi Maieane",
      "Lebogang Motshologane",
      "Jerita Motshologane",
      "Bono Moanakwena",
      "Titus Moanakwena",
      "Sello Motshologane",
      "Maletsatsi Motshologane"
    ]
  },
  {
    "table": "Table 12",
    "number": "12",
    "group": "Older Cousins",
    "guests": [
      "Kgomotsego Rasego",
      "Ofentse Rasego",
      "Kutlwano Rasego",
      "Nthabiseng Maseko",
      "Plus-one of Nthabiseng Maseko",
      "Lesego Molefe",
      "Plus-one of Lesego Molefe",
      "Miracle Maieane",
      "Olebogeng Moxhosana",
      "Simon Moxhosana"
    ]
  },
  {
    "table": "Table 13",
    "number": "13",
    "group": "Older Cousins & Neo Friends",
    "guests": [
      "Mosa Mefane",
      "Zinhle Dlamini",
      "Vusi Dlamini",
      "Tshegofatso Moanakwena",
      "Lerato Motshologane",
      "Plus-one of Lerato Motshologane",
      "Katlego Molekwa",
      "Mpolaeng Molefe",
      "Nancy Phetlha",
      "Tony Phetlha"
    ]
  },
  {
    "table": "Table 14",
    "number": "14",
    "group": "Younger Cousins",
    "guests": [
      "Dimpho Mautlane",
      "Kearabetswe Sealetsa",
      "Lesedi Mautlane",
      "Naledi Masopa",
      "Gabi Ramatlhape",
      "Tlotlego Ramatlhape",
      "Karabo Maieane",
      "Lungisa Moxhosana",
      "Thando Moxhosana",
      "Letlotlo Motshologane"
    ]
  },
  {
    "table": "Table 15",
    "number": "15",
    "group": "Matomane Family",
    "guests": [
      "Neo Molokwane",
      "Blessing Molokwane",
      "Judith Matomane",
      "Ndimi Matomane",
      "Wakhe Matomane",
      "Inzwi Matomane",
      "Langa Matomane",
      "Monwabisi Matomane",
      "Thuto Matomane",
      "Khanya Matomane"
    ]
  },
  {
    "table": "Table 16",
    "number": "16",
    "group": "Service Providers",
    "guests": [
      "Basia Motshologane",
      "Mosia Motshologane",
      "Service Provider 1",
      "Service Provider 2",
      "Service Provider 3",
      "Service Provider 4",
      "Service Provider 5",
      "Service Provider 6",
      "Service Provider 7",
      "Service Provider 8"
    ]
  },
  {
    "table": "Table 17",
    "number": "17",
    "group": "Service Providers",
    "guests": [
      "Service Provider 9",
      "Service Provider 10",
      "Service Provider 11",
      "Service Provider 12",
      "Service Provider 13",
      "Service Provider 14",
      "Service Provider 15",
      "Service Provider 16",
      "Service Provider 17",
      "Service Provider 18"
    ]
  }
];
