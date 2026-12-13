const RECORDS = [
  {
    "id": 1,
    "date": "2026-06-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "complaintsboard.com",
    "url": "https://www.complaintsboard.com/jt-express-my-parcel-tag-as-unsuccessfull-delivery-due-to-turned-off-phone-thats-not-true-my-phone-is-open-all-the-time-no-received-call-nor-text-c2014466"
  },
  {
    "id": 2,
    "date": "2026-06-09",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "complaintsboard.com",
    "url": "https://www.complaintsboard.com/jt-country-feed-take-action-to-your-worker-c2014287"
  },
  {
    "id": 3,
    "date": "2025-12-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "complaintsboard.com",
    "url": "https://www.complaintsboard.com/jt-express-complaint-courier-rowel-pepito-marked-parcel-delivered-but-left-it-at-guard-house-without-my-consent-c2004858"
  },
  {
    "id": 4,
    "date": "2025-07-07",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "complaintsboard.com",
    "url": "https://www.complaintsboard.com/jt-express-b132718#c1993939"
  },
  {
    "id": 5,
    "date": "2025-06-04",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "complaintsboard.com",
    "url": "https://www.complaintsboard.com/jt-express-b132718#c1992422"
  },
  {
    "id": 6,
    "date": "2024-07-10",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "complaintsboard.com",
    "url": "https://www.complaintsboard.com/jt-express-b132718#c1971313"
  },
  {
    "id": 7,
    "date": "2024-06-09",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "complaintsboard.com",
    "url": "https://www.complaintsboard.com/jt-express-b132718#c1969028"
  },
  {
    "id": 8,
    "date": "2024-03-10",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "complaintsboard.com",
    "url": "https://www.complaintsboard.com/jt-express-scam-parcel-c1948576"
  },
  {
    "id": 9,
    "date": "2024-01-23",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "complaintsboard.com",
    "url": "https://www.complaintsboard.com/jt-express-b132718/page/2#c1932046"
  },
  {
    "id": 10,
    "date": "2023-12-05",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "complaintsboard.com",
    "url": "https://www.complaintsboard.com/jt-express-b132718/page/2#c1923763"
  },
  {
    "id": 11,
    "date": "2025-11-23",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 12,
    "date": "2025-10-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 13,
    "date": "2025-09-15",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 14,
    "date": "2025-09-02",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 15,
    "date": "2025-09-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 16,
    "date": "2025-08-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 17,
    "date": "2025-08-16",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 18,
    "date": "2025-08-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 19,
    "date": "2025-05-20",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 20,
    "date": "2025-04-03",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 21,
    "date": "2026-11-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 22,
    "date": "2026-11-03",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 23,
    "date": "2026-10-31",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 24,
    "date": "2026-10-24",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 25,
    "date": "2026-09-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 26,
    "date": "2026-08-24",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 27,
    "date": "2026-08-15",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 28,
    "date": "2026-08-04",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 29,
    "date": "2026-07-23",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 30,
    "date": "2026-06-13",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 31,
    "date": "2026-06-10",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 32,
    "date": "2026-05-30",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 33,
    "date": "2026-05-27",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 34,
    "date": "2026-05-13",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 35,
    "date": "2026-05-09",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 36,
    "date": "2026-04-21",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph"
  },
  {
    "id": 37,
    "date": "2026-04-18",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 38,
    "date": "2026-04-12",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 39,
    "date": "2026-04-05",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 40,
    "date": "2026-03-29",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 41,
    "date": "2026-03-20",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 42,
    "date": "2026-03-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 43,
    "date": "2026-02-28",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 44,
    "date": "2026-02-18",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 45,
    "date": "2026-02-10",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 46,
    "date": "2026-01-30",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 47,
    "date": "2026-01-22",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 48,
    "date": "2026-01-15",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 49,
    "date": "2026-01-04",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 50,
    "date": "2025-12-28",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 51,
    "date": "2025-12-18",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 52,
    "date": "2025-12-08",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 53,
    "date": "2025-11-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 54,
    "date": "2025-11-14",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 55,
    "date": "2025-10-30",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 56,
    "date": "2025-10-18",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 57,
    "date": "2025-10-05",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "trustpilot.com",
    "url": "https://www.trustpilot.com/review/jtexpress.ph"
  },
  {
    "id": 58,
    "date": "2026-11-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=1#:~:text=Until%20now%20wala%20pa%20yung%20parcel"
  },
  {
    "id": 59,
    "date": "2026-11-03",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=1#:~:text=On%20October%2022%2C%202026%2C%20I%20received"
  },
  {
    "id": 60,
    "date": "2026-10-24",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=1#:~:text=Return%20na%20NGA%20wla%20man%20Lang"
  },
  {
    "id": 61,
    "date": "2026-08-15",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=1#:~:text=Hindi%20ko%20na%20receive%20Yung%20parcel"
  },
  {
    "id": 62,
    "date": "2026-08-04",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=1#:~:text=My%20order%20has%20been%20deliver%20but"
  },
  {
    "id": 63,
    "date": "2026-07-23",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=2#:~:text=Delivered%20but%20not%20received"
  },
  {
    "id": 64,
    "date": "2026-06-13",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=2#:~:text=Delivered%20item%20is%20not%20what%20we"
  },
  {
    "id": 65,
    "date": "2026-05-30",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=2#:~:text=1%20day%20attempt%20lang"
  },
  {
    "id": 66,
    "date": "2026-05-27",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=3#:~:text=I%20never%20cancel%20my%20order%20never"
  },
  {
    "id": 67,
    "date": "2026-05-13",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=3#:~:text=Your%20riders%20Sabanal%20and%20Casquejo%20are"
  },
  {
    "id": 68,
    "date": "2026-05-09",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=3#:~:text=Matagal%20ma%20deliver%20at%20hindi%20pa"
  },
  {
    "id": 69,
    "date": "2026-04-24",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=4#:~:text=Did%20not%20received%20the%20item"
  },
  {
    "id": 70,
    "date": "2026-04-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=5#:~:text=Late%20delivery-it%E2%80%99s%20been%203days%20already"
  },
  {
    "id": 71,
    "date": "2026-04-08",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=5#:~:text=Your%20admin%20staff%20at%20MAMPANG%20JNT"
  },
  {
    "id": 72,
    "date": "2026-04-06",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=5#:~:text=Wala%20pa%20ang%20delivery"
  },
  {
    "id": 73,
    "date": "2026-02-19",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=7#:~:text=The%20rider%2C%20Ivan%20Comendador%2C%20attempted%20to"
  },
  {
    "id": 74,
    "date": "2026-02-18",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=7#:~:text=THE%20DELIVERER%20RANG%20ME%20AND%20TEXTED"
  },
  {
    "id": 75,
    "date": "2026-02-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=7#:~:text=Paki%20ayos%20naman%20ng%20service%20nyo%2C"
  },
  {
    "id": 76,
    "date": "2026-02-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=7#:~:text=ive%20waited%20for%20so%20long%20for"
  },
  {
    "id": 77,
    "date": "2026-02-10",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=7#:~:text=May%20parcel%20bag%20was%20open%20and"
  },
  {
    "id": 78,
    "date": "2026-02-08",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=7#:~:text=My%20union%20bank%20card%20is%20forwarded"
  },
  {
    "id": 79,
    "date": "2026-02-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=8#:~:text=Item%20delivered%20na%20nakalagay%20feb%201."
  },
  {
    "id": 80,
    "date": "2026-01-29",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=8#:~:text=The%20seller%20shipped%20my%20parcel%20on"
  },
  {
    "id": 81,
    "date": "2026-01-23",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=8#:~:text=Wala%20nadeliver%20ang%20parcel%20sa%20among"
  },
  {
    "id": 82,
    "date": "2026-01-14",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=8#:~:text=There%20was%20no%20attempt%20to%20deliver"
  },
  {
    "id": 83,
    "date": "2026-01-12",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=8#:~:text=Has%20not%20arrived"
  },
  {
    "id": 84,
    "date": "2026-01-11",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=9#:~:text=J%26T%20rh3%20branch%20de%20mazenod%20ave%2C"
  },
  {
    "id": 85,
    "date": "2026-01-02",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=9#:~:text=Delayed%20delivery.%20Unsuccesfull%20kuno%20kasi%20wala"
  },
  {
    "id": 86,
    "date": "2025-12-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=9#:~:text=Hello%20jnt%20Daanbantayan%2C%2C%20saan%20na%20Yung"
  },
  {
    "id": 87,
    "date": "2025-12-21",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=10#:~:text=0%20update%20and%20delayed%20shipping%20order"
  },
  {
    "id": 88,
    "date": "2025-12-20",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=10#:~:text=My%20parcel%20was%20never%20attempted%20to"
  },
  {
    "id": 89,
    "date": "2025-12-19",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=10#:~:text=This%20delivery%20rider%20is%20not%20serious"
  },
  {
    "id": 90,
    "date": "2025-12-17",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=10#:~:text=Super%20delay%20delivery%20ng%20jnt%20grabe"
  },
  {
    "id": 91,
    "date": "2025-12-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=10#:~:text=Took%2010%20days%20to%20have%20it"
  },
  {
    "id": 92,
    "date": "2025-12-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=10#:~:text=Good%20pm%20po%2011%20days%20na"
  },
  {
    "id": 93,
    "date": "2025-12-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=11#:~:text=Till%20now%2010%20days%20na%20di"
  },
  {
    "id": 94,
    "date": "2025-11-27",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=12#:~:text=Subrang%20delay%20po.%20Una%20to%20get"
  },
  {
    "id": 95,
    "date": "2025-11-19",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=12#:~:text=JNT%20is%20the%20WORST%21%21%21%21%20My%20parcel"
  },
  {
    "id": 96,
    "date": "2025-11-16",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=12#:~:text=Hindi%20kmi%20nagrerequest%20ng%20change%20of"
  },
  {
    "id": 97,
    "date": "2025-10-06",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=13#:~:text=Had%20my%20order%20on%20Sept%2028%2C"
  },
  {
    "id": 98,
    "date": "2025-10-02",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=14#:~:text=Hope%20Bacolod%20Bacolod%20will%20give%20update"
  },
  {
    "id": 99,
    "date": "2025-09-28",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=14#:~:text=Cancel%20by%20rider"
  },
  {
    "id": 100,
    "date": "2025-09-15",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=14#:~:text=hindi%20ko%20pa%20na%20received%20ang"
  },
  {
    "id": 101,
    "date": "2025-09-08",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=15#:~:text=why%20my%20parcel%20cancelled%20without%20my"
  },
  {
    "id": 102,
    "date": "2025-09-08",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=15#:~:text=If%20I%20can%20give%20a%200"
  },
  {
    "id": 103,
    "date": "2025-09-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=15#:~:text=For%20Mr.%20OCW_Gerald%20R.%20Endgada%20of"
  },
  {
    "id": 104,
    "date": "2025-08-31",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=15#:~:text=paano%20po%20yan%201%20time%20contact"
  },
  {
    "id": 105,
    "date": "2025-08-27",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=15#:~:text=Yesterday%2C%20August%2026%2C%202025%2C%20I%20received"
  },
  {
    "id": 106,
    "date": "2025-08-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=16#:~:text=Despite%20the%20correct%20address%20being%20clearly"
  },
  {
    "id": 107,
    "date": "2025-08-21",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=16#:~:text=Arnel%20Polistico%20does%20not%20really%20delivering"
  },
  {
    "id": 108,
    "date": "2025-08-17",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=16#:~:text=I%20had%20a%20problem/concern%20if%20your"
  },
  {
    "id": 109,
    "date": "2025-08-16",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=16#:~:text=The%20driver%20claims%20that%20he%20attempted"
  },
  {
    "id": 110,
    "date": "2025-08-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=16#:~:text=Hanggang%20ngayon%20po%20wala%20pa%20Ang"
  },
  {
    "id": 111,
    "date": "2025-08-07",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=16#:~:text=The%20delivery%20rider%20was%20extremely%20rude."
  },
  {
    "id": 112,
    "date": "2025-08-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=16#:~:text=Super%20delayed%20package%20naipadala%20nung%20July"
  },
  {
    "id": 113,
    "date": "2025-07-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=17#:~:text=update%20status%20is%20super%20delay"
  },
  {
    "id": 114,
    "date": "2025-07-24",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=18#:~:text=Your%20rider%20%2Chindi%20man%20lng%20tumatwag%2C"
  },
  {
    "id": 115,
    "date": "2025-07-22",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=18#:~:text=Hindi%20ko%20po%20na%20recieve%20yung"
  },
  {
    "id": 116,
    "date": "2025-07-17",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=18#:~:text=Very%20slow%20on%20processing%20delivery"
  },
  {
    "id": 117,
    "date": "2025-07-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=18#:~:text=Subject%3A%20Complaint%20Regarding%20Rejected%20Parcel%20Without"
  },
  {
    "id": 118,
    "date": "2025-06-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=19#:~:text=wala%20man%20lang%20update%20kung%20ano"
  },
  {
    "id": 119,
    "date": "2025-06-22",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=19#:~:text=Isang%20buong%20araw%20pa%20ito%20sa"
  },
  {
    "id": 120,
    "date": "2025-06-17",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=19#:~:text=Mabagal%20yung%20pag%20deliver%20niyo%20%F0%9F%A4%AC"
  },
  {
    "id": 121,
    "date": "2025-06-17",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=19#:~:text=I%20am%20very%20dissappointed%20the%20driver"
  },
  {
    "id": 122,
    "date": "2025-06-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=20#:~:text=Mabagal%20ang%20usad%20ng%20pag%20deliver"
  },
  {
    "id": 123,
    "date": "2025-06-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=20#:~:text=Mabagal%20I%20deliver%20ang%20parcel"
  },
  {
    "id": 124,
    "date": "2025-06-13",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=20#:~:text=Pick%20an%20honest%20rider%2C%20because%20what"
  },
  {
    "id": 125,
    "date": "2025-06-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=20#:~:text=Grabi%20ka%20delay%20Ang%20mga%20parcel"
  },
  {
    "id": 126,
    "date": "2025-06-08",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=21#:~:text=very%20slow%20delivery"
  },
  {
    "id": 127,
    "date": "2025-05-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=21#:~:text=DELIVERY%20TOO%20SLOW.%20CUSTOMER%20SERVICE%20is"
  },
  {
    "id": 128,
    "date": "2025-05-20",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=21#:~:text=ITEM%20DELIVERED%20IS%20A%20SCAM%20ITEM"
  },
  {
    "id": 129,
    "date": "2025-05-17",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=22#:~:text=my%20parcel%20is%20late%20%2C%20akala"
  },
  {
    "id": 130,
    "date": "2025-05-17",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=22#:~:text=SHOUT%20OUT%20TO%20J%26T%20EXPRESS%20IN"
  },
  {
    "id": 131,
    "date": "2025-05-10",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=22#:~:text=This%20rider%20canceled%20my%20item%20without"
  },
  {
    "id": 132,
    "date": "2025-04-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=22#:~:text=Poor%20Delivery%20Experience%2C%20the%20parcel%20was"
  },
  {
    "id": 133,
    "date": "2025-04-11",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=23#:~:text=Ang%20tagal%20na%20ng%20parcel%20ko"
  },
  {
    "id": 134,
    "date": "2025-04-03",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=23#:~:text=Slow%20delivery%20/%20not%20approachable%20/"
  },
  {
    "id": 135,
    "date": "2025-02-27",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=24#:~:text=sana%20hino%20hold%20nyo%20muna%20payment"
  },
  {
    "id": 136,
    "date": "2025-02-08",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=24#:~:text=Delivery%20driver%20didn%27t%20try%20to%20contact"
  },
  {
    "id": 137,
    "date": "2025-02-07",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=24#:~:text=Delivery%20rider%20Meynard%20Aures%20from%20Buraurn"
  },
  {
    "id": 138,
    "date": "2025-02-01",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=24#:~:text=Until%20now%20my%20parcel%20is%20delay%2C"
  },
  {
    "id": 139,
    "date": "2025-02-01",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=24#:~:text=How%20come%20j%26t%20let%20fraud%20seller"
  },
  {
    "id": 140,
    "date": "2025-01-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=24#:~:text=pano%20ko%20ba%20to%20marerefund.%20This"
  },
  {
    "id": 141,
    "date": "2025-01-24",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=25#:~:text=Slow%20as%20fuck"
  },
  {
    "id": 142,
    "date": "2025-01-21",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=25#:~:text=it%27s%20been%202%20days%20since%20my"
  },
  {
    "id": 143,
    "date": "2025-01-20",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=25#:~:text=Kindly%20seminar%20more%20your%20riders%20or"
  },
  {
    "id": 144,
    "date": "2025-01-11",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=25#:~:text=Until%20now%20Jan.11%2C%202025%20wala%20pa"
  },
  {
    "id": 145,
    "date": "2024-12-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=27#:~:text=bakit%20tagal%20ihatid"
  },
  {
    "id": 146,
    "date": "2024-12-10",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=27#:~:text=Cinancel%20ng%20rider%20ung%20order%20ko"
  },
  {
    "id": 147,
    "date": "2024-12-03",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=27#:~:text=Mostly%20my%20packages%20was%20delivered%20within"
  },
  {
    "id": 148,
    "date": "2024-12-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=27#:~:text=Why%20have%20I%20not%20received%20my"
  },
  {
    "id": 149,
    "date": "2024-11-30",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=28#:~:text=Packages%20should%20be%20delivered%20on%20time%21"
  },
  {
    "id": 150,
    "date": "2024-11-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=28#:~:text=Delivery%20Rider%20was%20really%20unprofessional.%20Shouting"
  },
  {
    "id": 151,
    "date": "2024-11-27",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=28#:~:text=My%20parcel%20arrived%20at%20the%20warehouse"
  },
  {
    "id": 152,
    "date": "2024-11-26",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=28#:~:text=the%20delivery%20says%20that%20it%20is"
  },
  {
    "id": 153,
    "date": "2024-11-26",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=28#:~:text=Akala%20namin%203-6%20days%20lang%20bkit"
  },
  {
    "id": 154,
    "date": "2024-11-15",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=29#:~:text=Scam%20parcel%20ayaw%20pabalik%20sa%20hub"
  },
  {
    "id": 155,
    "date": "2024-11-10",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=29#:~:text=My%20package%20already%20departed%20from%20PULILAN"
  },
  {
    "id": 156,
    "date": "2024-10-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=30#:~:text=Masyadong%20mahina%20tagal%20umabot%20sa%20parcel"
  },
  {
    "id": 157,
    "date": "2024-10-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=30#:~:text=been%20same%20place%209%20days%20no"
  },
  {
    "id": 158,
    "date": "2024-10-24",
    "category": "Damaged Parcels",
    "original": "Damaged Parcel",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=30#:~:text=Dumating%20sa%20akin%20ang%20parcel%20ko"
  },
  {
    "id": 159,
    "date": "2024-10-19",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=30#:~:text=Hindi%20ang%20order%20ko%20ang%20Laman"
  },
  {
    "id": 160,
    "date": "2024-10-19",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=31#:~:text=rider%20calls%20at%20the%20late%20time"
  },
  {
    "id": 161,
    "date": "2024-10-06",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=31#:~:text=ayaw%20sumagot%20ng%20rider%20nag%20block"
  },
  {
    "id": 162,
    "date": "2024-10-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=31#:~:text=Aware%20naman%20po%20siguro%20ang%20mga"
  },
  {
    "id": 163,
    "date": "2024-09-30",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=31#:~:text=I%20did%20not%20receive%20any%20text"
  },
  {
    "id": 164,
    "date": "2024-09-19",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=32#:~:text=Wala%20pa%20parcel%20ko%20hanggang%20ngayon"
  },
  {
    "id": 165,
    "date": "2024-09-17",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=32#:~:text=The%20parcel%20in%20in%20the%20delivery"
  },
  {
    "id": 166,
    "date": "2024-09-17",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=32#:~:text=The%20parcel%20already%20arrived%20early%20but"
  },
  {
    "id": 167,
    "date": "2024-09-11",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=33#:~:text=I%20need%20j%26t%20cooperation%20im%20a"
  },
  {
    "id": 168,
    "date": "2024-09-09",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=33#:~:text=Need%20na%20namin%20makuha%20Yung%20parcel"
  },
  {
    "id": 169,
    "date": "2024-09-04",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=33#:~:text=May%20I%20know%20the%20name%20and"
  },
  {
    "id": 170,
    "date": "2024-08-31",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=34#:~:text=PLEASE%20REMIND%20YOUR%20RIDER%20TO%20FIND"
  },
  {
    "id": 171,
    "date": "2024-08-24",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=34#:~:text=Ung%20parcel%20ko%20cancelled%20by%20delivery"
  },
  {
    "id": 172,
    "date": "2024-08-19",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=34#:~:text=Tagal%20ng%20Delivery%20nyo%21%20Bayad%20nko"
  },
  {
    "id": 173,
    "date": "2024-08-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=35#:~:text=Nag%20delivery%20unsuccessful%20kahit%20di%20naman"
  },
  {
    "id": 174,
    "date": "2024-08-08",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=35#:~:text=%2C%20hinintay%20ko%20yung%20parcel%20ko"
  },
  {
    "id": 175,
    "date": "2024-08-06",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=35#:~:text=Irresponsible%20rider%2C%20can%20someone%20help%20me"
  },
  {
    "id": 176,
    "date": "2024-08-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=36#:~:text=The%20assigned%20delivery%20was%20unresponsive%20to"
  },
  {
    "id": 177,
    "date": "2024-07-21",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=36#:~:text=Nag%20POD%20agad%20ang%20rider%20dapat"
  },
  {
    "id": 178,
    "date": "2024-07-01",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=37#:~:text=Your%20delivery%20Rider%20is%20not%20attempt"
  },
  {
    "id": 179,
    "date": "2024-06-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=38#:~:text=Wala%20pa%20na%20recieve%20until%20now.."
  },
  {
    "id": 180,
    "date": "2024-06-21",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=38#:~:text=Ang%20bagal%20ng%20delivery%2C%20specially%20for"
  },
  {
    "id": 181,
    "date": "2024-05-28",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=40#:~:text=I%20have%20not%20received%20my%20item."
  },
  {
    "id": 182,
    "date": "2024-05-27",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=40#:~:text=MY%20PARCEL%20WAS%20NOT%20DELIVERED%20AND"
  },
  {
    "id": 183,
    "date": "2024-05-21",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=41#:~:text=I%20have%20complained%20Benito%20Comedia%20delivery"
  },
  {
    "id": 184,
    "date": "2024-05-19",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=41#:~:text=To%20JNT%20OF%20MALUSO%20I%20express"
  },
  {
    "id": 185,
    "date": "2024-05-16",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=41#:~:text=Hi%20po%2C%2C%2C%20bakit%20po%20Hindi%20Ako"
  },
  {
    "id": 186,
    "date": "2024-05-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=41#:~:text=Very%20bad%20rider%20Cansancio%20Marcelino.%20He"
  },
  {
    "id": 187,
    "date": "2024-05-13",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=42#:~:text=It%20says%20that%20I%20was%20unreachable"
  },
  {
    "id": 188,
    "date": "2024-05-09",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=42#:~:text=Ang%20tagal%20ng%20delivery"
  },
  {
    "id": 189,
    "date": "2024-05-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=42#:~:text=J%26T%20Boac%20Branch%20sent%20message%20regarding"
  },
  {
    "id": 190,
    "date": "2024-05-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=43#:~:text=The%20courier%20did%20not%20call%20but"
  },
  {
    "id": 191,
    "date": "2024-04-21",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=43#:~:text=Baka%20pwede%20niyo%20pong%20pagsabihan%20ung"
  },
  {
    "id": 192,
    "date": "2024-04-21",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=43#:~:text=Delivered%20n%20pero%20hindi%20ko%20na"
  },
  {
    "id": 193,
    "date": "2024-04-21",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=43#:~:text=I%20did%20not%20received%20may%20parcel"
  },
  {
    "id": 194,
    "date": "2024-04-15",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=43#:~:text=the%20packaging%20of%20the%20parcel%20delivered"
  },
  {
    "id": 195,
    "date": "2024-04-10",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=44#:~:text=Ginamit%20ng%20scammer%20ang%20J%26T%2024/7EYESPYCAMERA"
  },
  {
    "id": 196,
    "date": "2024-04-08",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=45#:~:text=Why%20the%20fuck%20would%20they%20call"
  },
  {
    "id": 197,
    "date": "2024-04-06",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=45#:~:text=Mali%20un%20size%20at%20kulay%20need"
  },
  {
    "id": 198,
    "date": "2024-03-20",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=46#:~:text=Fake%20parcel%21%20Double%20parcel%20ang%20nangyari%2C"
  },
  {
    "id": 199,
    "date": "2024-03-20",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=46#:~:text=How%20could%20there%20are%20double%20parcel"
  },
  {
    "id": 200,
    "date": "2024-03-15",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=46#:~:text=I%20got%20a%20wrong%20item%20but"
  },
  {
    "id": 201,
    "date": "2024-03-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=47#:~:text=J%26T%20DELIVERY%21TN%3A%20971552747139%20Rider%3ARomark%20Hernandez%2C639566775670.%20For"
  },
  {
    "id": 202,
    "date": "2024-03-06",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=47#:~:text=Scammer%20friendly%20ang%20j%26t"
  },
  {
    "id": 203,
    "date": "2024-02-24",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=49#:~:text=Naka%20ilang%20padeliver%20na%20ako%20pero"
  },
  {
    "id": 204,
    "date": "2024-02-22",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=49#:~:text=Hindi%20binigay%20sakin%20yung%20item%20ko"
  },
  {
    "id": 205,
    "date": "2024-02-20",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=50#:~:text=SANA%20SA%20MISMONG%20UMORDER%20MAG%20REACH"
  },
  {
    "id": 206,
    "date": "2024-02-19",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=50#:~:text=Matagal%20mag%20deliver%20Ng%20package"
  },
  {
    "id": 207,
    "date": "2024-02-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=50#:~:text=Rider%20Damas%2C%20Jerry%20S.%20%280945548894%29%20is"
  },
  {
    "id": 208,
    "date": "2024-02-12",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=51#:~:text=I%20hate%20Anton%20Sarail%20F%2C%20he"
  },
  {
    "id": 209,
    "date": "2024-02-09",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=52#:~:text=i%20am%20a%20seller%20and%20i"
  },
  {
    "id": 210,
    "date": "2024-01-31",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=53#:~:text=I%20have%20filed%20for%20refund%20last"
  },
  {
    "id": 211,
    "date": "2024-01-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=54#:~:text=Your%20riders%20are%20rude%20parcel%20is"
  },
  {
    "id": 212,
    "date": "2024-01-24",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=54#:~:text=bag.o%20pa%20gali%20ag%20aruganti%20na."
  },
  {
    "id": 213,
    "date": "2024-01-22",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=54#:~:text=3%20days%20na%20po%20Yung%20item"
  },
  {
    "id": 214,
    "date": "2024-01-16",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=55#:~:text=Just%20like%20Carla%2C%20rider%20texted%20he"
  },
  {
    "id": 215,
    "date": "2024-01-07",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=56#:~:text=Grabe%20napaka%20tamad%20ng%20rider%20jusko%21"
  },
  {
    "id": 216,
    "date": "2024-01-06",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=56#:~:text=Bkit%20hind%20pa%20na%20deliver%20Ang"
  },
  {
    "id": 217,
    "date": "2024-01-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=56#:~:text=Bullshit%2C%20till%20now%20no%20refund%20made"
  },
  {
    "id": 218,
    "date": "2024-01-04",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=56#:~:text=My%20parcel%20lost%20in%20Cabanatuan%20Branch"
  },
  {
    "id": 219,
    "date": "2024-01-04",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=57#:~:text=Lagi%20nila%20kina%20cancel%20yong%20order"
  },
  {
    "id": 220,
    "date": "2023-12-30",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=57#:~:text=Next%20time%20try%20to%20actually%20deliver"
  },
  {
    "id": 221,
    "date": "2023-12-29",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=57#:~:text=I%20suggest%20to%20carefully%20screen%20your"
  },
  {
    "id": 222,
    "date": "2023-12-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=58#:~:text=Late%20and%20why%20need%20to%20call"
  },
  {
    "id": 223,
    "date": "2023-12-27",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=58#:~:text=Did%20not%20receive%20my%20item%20but"
  },
  {
    "id": 224,
    "date": "2023-12-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=58#:~:text=kung%20araw%20ng%20delivery%20e%20deliver"
  },
  {
    "id": 225,
    "date": "2023-12-22",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=58#:~:text=Hindi%20dinedilever%20yung%20parcel%20ko%20ilang"
  },
  {
    "id": 226,
    "date": "2023-12-21",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=59#:~:text=the%20rider%20is%20not%20responding%20my"
  },
  {
    "id": 227,
    "date": "2023-12-21",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=59#:~:text=Grabi%20noon%203-4%20days%20lang%20received"
  },
  {
    "id": 228,
    "date": "2023-12-18",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=60#:~:text=Why%20rts%20my%20order"
  },
  {
    "id": 229,
    "date": "2023-12-11",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=61#:~:text=Wrong%20item%2C%20to%20Refund%2C%20why%20u"
  },
  {
    "id": 230,
    "date": "2023-12-07",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=61#:~:text=Ino%20auto%20cancel%20Ng%20rider"
  },
  {
    "id": 231,
    "date": "2023-12-01",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=62#:~:text=Wla%20gediliver%20akong%20parcel%20%2C%20daun"
  },
  {
    "id": 232,
    "date": "2023-11-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=62#:~:text=Ilang%20araw%20na%20nakastay%20ang%20parcel"
  },
  {
    "id": 233,
    "date": "2023-11-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=62#:~:text=Napakabagal%20ng%20delivery.%20Ilang%20araw%20nang"
  },
  {
    "id": 234,
    "date": "2023-11-26",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=63#:~:text=The%20delivery%20said%20attempt%20was%20unsuccesful"
  },
  {
    "id": 235,
    "date": "2023-11-26",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=63#:~:text=Always%20delayed%20to%20deliver.%20Lagi%20nastuck"
  },
  {
    "id": 236,
    "date": "2023-11-25",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=63#:~:text=Gusto%20ko%20po%20sana%20ipahatid%20sa"
  },
  {
    "id": 237,
    "date": "2023-11-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=63#:~:text=di%20ko%20nareceive%20yung%20item%20peru"
  },
  {
    "id": 238,
    "date": "2023-11-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=63#:~:text=my%20item%20has%20a%20delivered%20status"
  },
  {
    "id": 239,
    "date": "2023-11-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=64#:~:text=Very%20bad%20.%20Marami%20Ako%20order"
  },
  {
    "id": 240,
    "date": "2023-11-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=64#:~:text=So%20bagal%20ng%20delivery"
  },
  {
    "id": 241,
    "date": "2023-11-19",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=66#:~:text=Bagal%20ng%20delivery%20ninyu%20almost%203weeks"
  },
  {
    "id": 242,
    "date": "2023-11-18",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=66#:~:text=Need%20re%20training%20for%20unethical%20rider"
  },
  {
    "id": 243,
    "date": "2023-11-15",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=66#:~:text=J%26T%20DELIVERY%21TN%3A%20631397910331%20Rider%3ABryan%20Mascarinas%2C09214474593.%20Report"
  },
  {
    "id": 244,
    "date": "2023-11-10",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=68#:~:text=J%26T%20Pambujan%20is%20being%20infuriating%21%21%20They"
  },
  {
    "id": 245,
    "date": "2023-11-09",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=68#:~:text=I%20gave%20poor%20rating%20because%20I"
  },
  {
    "id": 246,
    "date": "2023-11-05",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=69#:~:text=wrong%20item%20delivery...sana%20marefund%20ko%20to"
  },
  {
    "id": 247,
    "date": "2023-11-02",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=69#:~:text=bakit%20na%20return%20yung%20order%20ko%2C"
  },
  {
    "id": 248,
    "date": "2023-11-01",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=70#:~:text=what%20time%20or%20days%20to%20deliver"
  },
  {
    "id": 249,
    "date": "2023-11-01",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=70#:~:text=how%20many%20days%20to%20delever%20my"
  },
  {
    "id": 250,
    "date": "2023-10-19",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=72#:~:text=First%20Time%20po%20kaming%20na%20scam"
  },
  {
    "id": 251,
    "date": "2023-10-18",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=72#:~:text=Missing%20my%20parcel%20sending%20oct%2012"
  },
  {
    "id": 252,
    "date": "2023-10-17",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=72#:~:text=Yung%20parcel%20ko%20dineliver%20nila%20ng"
  },
  {
    "id": 253,
    "date": "2023-10-07",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=74#:~:text=Sobrang%20delayed%20na"
  },
  {
    "id": 254,
    "date": "2023-10-06",
    "category": "Damaged Parcels",
    "original": "Damaged Parcel",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=74#:~:text=Item%20is%20broken%20-%20PLEASE%20REPLACE."
  },
  {
    "id": 255,
    "date": "2023-10-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=74#:~:text=Palaging%20un%20successful%20delivery%20eh%20di"
  },
  {
    "id": 256,
    "date": "2023-10-01",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=74#:~:text=Poor%20customer%20service%2C%20napaka%20sinungaki%20g"
  },
  {
    "id": 257,
    "date": "2023-09-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=75#:~:text=Super%20delay%20delivery."
  },
  {
    "id": 258,
    "date": "2023-09-24",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=75#:~:text=all%20due%20respect%20sir/maam%20apaka%20walang"
  },
  {
    "id": 259,
    "date": "2023-09-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=77#:~:text=Pwede%20malaman%20yong%20sender%20sa%20tracking"
  },
  {
    "id": 260,
    "date": "2023-09-08",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=77#:~:text=Matagal%20na%20stock%20sa%20cabuyao"
  },
  {
    "id": 261,
    "date": "2023-09-08",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=78#:~:text=J%26T%27s%20practice%20of%20simply%20calling%20the"
  },
  {
    "id": 262,
    "date": "2023-09-04",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=78#:~:text=3%20months%20n%20wala%20prin%20ung"
  },
  {
    "id": 263,
    "date": "2023-09-01",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=78#:~:text=One%20of%20the%20rider%20here%20in"
  },
  {
    "id": 264,
    "date": "2023-08-31",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=79#:~:text=It%27s%20been%205%20days%20since%20my"
  },
  {
    "id": 265,
    "date": "2023-08-31",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=79#:~:text=Tamad%20ang%20inyong%20potang%20inang%20rider"
  },
  {
    "id": 266,
    "date": "2023-08-30",
    "category": "Damaged Parcels",
    "original": "Damaged Parcel",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=79#:~:text=Poor%20handling%20and%20the%20box%20is"
  },
  {
    "id": 267,
    "date": "2023-08-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=79#:~:text=Nakapawalang%20kwenta%20yung%20serbisyo%20nang%20j"
  },
  {
    "id": 268,
    "date": "2023-08-29",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=79#:~:text=Diba%20po%20nagtetext%20kayo%20na%20e"
  },
  {
    "id": 269,
    "date": "2023-08-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=79#:~:text=Wala%20Po%20akong%20mare%20receive%20ma"
  },
  {
    "id": 270,
    "date": "2023-08-26",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=80#:~:text=Napakatagal%20ng%20deliver%20..%20estimated%2023-25"
  },
  {
    "id": 271,
    "date": "2023-08-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=80#:~:text=My%20packages%20are%20being%20bounced%20back"
  },
  {
    "id": 272,
    "date": "2023-08-24",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=80#:~:text=Wrong%20Item%20delivered%2C%20I%20contacted%20immediately"
  },
  {
    "id": 273,
    "date": "2023-08-22",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=81#:~:text=still%20not%20yet%20recieve%20my%20parcel...and"
  },
  {
    "id": 274,
    "date": "2023-08-16",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=82#:~:text=Ayaw%20e%20deliver%20ni%20John%20Catan"
  },
  {
    "id": 275,
    "date": "2023-08-16",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=82#:~:text=Mabagal%20sobra%20ang%20proseso%20ilang%20days"
  },
  {
    "id": 276,
    "date": "2023-08-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=82#:~:text=Sobrang%20bagal%20nang%20deliveries%20ilang%20araw"
  },
  {
    "id": 277,
    "date": "2023-08-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=82#:~:text=Napaka%20bagal%20talaga%20ilang%20days%20na"
  },
  {
    "id": 278,
    "date": "2023-08-11",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=83#:~:text=I%27m%20still%20waiting%20to%20received%20my"
  },
  {
    "id": 279,
    "date": "2023-08-11",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=83#:~:text=My%20package%20was%20out%20for%20delivery"
  },
  {
    "id": 280,
    "date": "2023-08-11",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=83#:~:text=Poor%20delivery%20some%20of%20your%20delivery"
  },
  {
    "id": 281,
    "date": "2023-08-10",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=84#:~:text=Rider%20is%20very%20rude.%20Tried%20to"
  },
  {
    "id": 282,
    "date": "2023-08-10",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=84#:~:text=Scammer%20si%20dealer%20mario%20d%27boro%20ang"
  },
  {
    "id": 283,
    "date": "2023-08-07",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=84#:~:text=Fake%20delivery%20tagging%20twice"
  },
  {
    "id": 284,
    "date": "2023-08-07",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=84#:~:text=Very%20late%20delivery%21"
  },
  {
    "id": 285,
    "date": "2023-08-06",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=85#:~:text=The%20delivery%20was%20unsuccessful%20due%20to"
  },
  {
    "id": 286,
    "date": "2023-08-06",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=85#:~:text=Why%20didn%27t%20you%20deliver%20my%20parcel%3F"
  },
  {
    "id": 287,
    "date": "2023-08-05",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=85#:~:text=Early%20shipment%27%20dapat%20hindi%20dadali%20pa"
  },
  {
    "id": 288,
    "date": "2023-08-03",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=87#:~:text=4%20days%20on%20transit%20sa%20Cebu"
  },
  {
    "id": 289,
    "date": "2023-08-03",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=87#:~:text=If%20I%20could%20rate%20the%20parcel"
  },
  {
    "id": 290,
    "date": "2023-08-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=87#:~:text=I%20didn%27t%20receive%20my%20order.%20Ask"
  },
  {
    "id": 291,
    "date": "2023-08-01",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=88#:~:text=Pls.%20Contact%20the%20seller%20if%20the"
  },
  {
    "id": 292,
    "date": "2023-07-30",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=89#:~:text=last%20july%2022%20pa%20departed%20parcel"
  },
  {
    "id": 293,
    "date": "2023-07-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=89#:~:text=It%27s%20been%205%20days%20no%20update"
  },
  {
    "id": 294,
    "date": "2023-07-26",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=90#:~:text=It%27s%20more%20than%20a%20week%20yet"
  },
  {
    "id": 295,
    "date": "2023-07-24",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=91#:~:text=The%20package%20was%20not%20delivered%2C%20although"
  },
  {
    "id": 296,
    "date": "2023-07-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=91#:~:text=It%27s%20take%203%20days%20bago%20mag"
  },
  {
    "id": 297,
    "date": "2023-07-22",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=92#:~:text=The%20order%20attempt%20to%20deliver%20was"
  },
  {
    "id": 298,
    "date": "2023-07-19",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=92#:~:text=Need%20to%20refund%20may%20money%20due"
  },
  {
    "id": 299,
    "date": "2023-07-18",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=92#:~:text=the%20delivery%20is%20very%20slow.%20so"
  },
  {
    "id": 300,
    "date": "2023-07-16",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=93#:~:text=I%20never%20received%20my%20parcel%21%20I%27d"
  },
  {
    "id": 301,
    "date": "2023-07-16",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=93#:~:text=Sobrang%20bagal%20grabi%2C%20nagtataka%20lang%20kasi"
  },
  {
    "id": 302,
    "date": "2023-07-15",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=93#:~:text=ang%20aking%20order%20ay%20boxer%20brief"
  },
  {
    "id": 303,
    "date": "2023-07-13",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=94#:~:text=the%20driver%20did%20not%20text%20or"
  },
  {
    "id": 304,
    "date": "2023-07-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=94#:~:text=Arrive%20na%20in%20cebu%20city%20ng"
  },
  {
    "id": 305,
    "date": "2023-07-11",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=95#:~:text=Ang%20tagal%20Ng%20delivery%2C%20laging%20error%2C"
  },
  {
    "id": 306,
    "date": "2023-07-09",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=95#:~:text=No%20update%20ang%20rider%20ng%20j%26t"
  },
  {
    "id": 307,
    "date": "2023-07-09",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=95#:~:text=Ang%20rider%20po%20dito%20sa%20j%26t"
  },
  {
    "id": 308,
    "date": "2023-06-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=97#:~:text=Tagal%20ng%20delivery"
  },
  {
    "id": 309,
    "date": "2023-06-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=97#:~:text=Ang%20tagal%20dumating%20nung%206/12/2023%20ko"
  },
  {
    "id": 310,
    "date": "2023-06-27",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=97#:~:text=FUCKEN%20delivery%20currier%2C%20you%20did%20not"
  },
  {
    "id": 311,
    "date": "2023-06-27",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=97#:~:text=As%20I%20check%20on%20the%20tracking"
  },
  {
    "id": 312,
    "date": "2023-06-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=98#:~:text=report%20ko%20lang%20yung%20delivery%20man"
  },
  {
    "id": 313,
    "date": "2023-06-23",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=98#:~:text=Tumawag%20din%20or%20magtxt%20sa%20customer"
  },
  {
    "id": 314,
    "date": "2023-06-22",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=98#:~:text=I%20contacted%20the%20rider%20after%20a"
  },
  {
    "id": 315,
    "date": "2023-06-22",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=98#:~:text=way%20klaro%20mudeliver%2C%20sayup%20pa%20gud"
  },
  {
    "id": 316,
    "date": "2023-06-22",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=98#:~:text=pls%20letr%20text%20us%20early%20in"
  },
  {
    "id": 317,
    "date": "2023-06-20",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=99#:~:text=The%20Rider%20was%20So%20Rude...%20Why"
  },
  {
    "id": 318,
    "date": "2023-06-18",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=99#:~:text=Why%20u%20cannot%20deliver%20to%20my"
  },
  {
    "id": 319,
    "date": "2023-06-18",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=99#:~:text=Ang%20tagal%20dumating%20nasa%20legazpi%20na"
  },
  {
    "id": 320,
    "date": "2023-06-17",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=99#:~:text=Not%20delivered%20i%20send%20msg%20to"
  },
  {
    "id": 321,
    "date": "2023-06-17",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=99#:~:text=ANG%20TAGAL%20MAKA%20RATING%2C%20NASA%20LEGAZPI"
  },
  {
    "id": 322,
    "date": "2023-06-15",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=100#:~:text=Di%20macontact%20yung%20rider%20tapos%20nreturn"
  },
  {
    "id": 323,
    "date": "2023-06-12",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=101#:~:text=ang%20Tagal%20ng%20delivery%20at%20confusing"
  },
  {
    "id": 324,
    "date": "2023-06-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=101#:~:text=THE%20RIDER%20DID%20NOT%20SEND%20ME"
  },
  {
    "id": 325,
    "date": "2023-06-07",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=102#:~:text=J%26T%20DELIVERY%21TN%3A%20820042749062%20Rider%3AOrtiz%20John%20Rey%2C639356564249."
  },
  {
    "id": 326,
    "date": "2023-06-07",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=102#:~:text=My%20parcel%20was%20not%20delivered.%20The"
  },
  {
    "id": 327,
    "date": "2023-06-06",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=102#:~:text=Lazy%20rider.i%20don%27t%20receive%20any%20call"
  },
  {
    "id": 328,
    "date": "2023-06-06",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=102#:~:text=SHOUT%20OUT%20SA%20RIDER%20TL%20ARNEL"
  },
  {
    "id": 329,
    "date": "2023-06-03",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=103#:~:text=Very%20poor%20on%20Delivery%20shipping%20of"
  },
  {
    "id": 330,
    "date": "2023-06-02",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=103#:~:text=Super%20tagal%20dumating%20ng%20parcel%2C%20nauunahan"
  },
  {
    "id": 331,
    "date": "2023-05-31",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=103#:~:text=Im%20waiting%20a%20reply%20from%20you"
  },
  {
    "id": 332,
    "date": "2023-05-30",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=104#:~:text=If%20the%20scheduled%20rider%20is%20absent%2C"
  },
  {
    "id": 333,
    "date": "2023-05-29",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=104#:~:text=the%20parcel.i%20received%20is%20not%20the"
  },
  {
    "id": 334,
    "date": "2023-05-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=104#:~:text=I%20did%20not%20receive%20my%20parcel"
  },
  {
    "id": 335,
    "date": "2023-05-21",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=105#:~:text=I%20didn%E2%80%99t%20even%20received%20a%20phone"
  },
  {
    "id": 336,
    "date": "2023-05-21",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=106#:~:text=Always%20multiple%20attempts%20without%20calling%20to"
  },
  {
    "id": 337,
    "date": "2023-05-21",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=106#:~:text=Very%20poor%20how%20many%20my%20times"
  },
  {
    "id": 338,
    "date": "2023-05-18",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=107#:~:text=I%20had%20my%20complain%20re%3A%20seller"
  },
  {
    "id": 339,
    "date": "2023-05-17",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=107#:~:text=today%20is%20the%20delivery%20but%20still"
  },
  {
    "id": 340,
    "date": "2023-05-16",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=108#:~:text=Your%20delivery%20man%20is%20lazy%20that"
  },
  {
    "id": 341,
    "date": "2023-05-15",
    "category": "Damaged Parcels",
    "original": "Damaged Parcel",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=108#:~:text=Nowadays%20experiencing%20bad%20service%20from%20J%26T-"
  },
  {
    "id": 342,
    "date": "2023-05-12",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=108#:~:text=The%20delivery%20rider%20did%20not%20call"
  },
  {
    "id": 343,
    "date": "2023-05-09",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=109#:~:text=it%27s%20been%20too%20long%20to%20deliver"
  },
  {
    "id": 344,
    "date": "2023-05-09",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=109#:~:text=JnT%20Bongao%20didnt%20deliver%20my%20parcel"
  },
  {
    "id": 345,
    "date": "2023-05-09",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=109#:~:text=We%20order%20because%20we%20badly%20want"
  },
  {
    "id": 346,
    "date": "2023-05-09",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=109#:~:text=THIS%20IS%20SELLER.%20WHY%20DO%20YOUR"
  },
  {
    "id": 347,
    "date": "2023-05-08",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=110#:~:text=No%20message%20or%20call%20from%20J%26T."
  },
  {
    "id": 348,
    "date": "2023-05-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=110#:~:text=Kc%20hanggang%20mgayon%20wala%20pa%20ang"
  },
  {
    "id": 349,
    "date": "2023-05-04",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=110#:~:text=Di%20man%20lang%20nag%20attempt%20yung"
  },
  {
    "id": 350,
    "date": "2023-05-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=111#:~:text=This%20Mr.%20Ronelo%20Regodos%2C%20a%20rider"
  },
  {
    "id": 351,
    "date": "2023-05-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=111#:~:text=Laging%20di%20dinedeliver%20parcel%20namin.%20Costumer"
  },
  {
    "id": 352,
    "date": "2023-05-03",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=111#:~:text=Paki%20palitan%20ang%20rider%20na%20si"
  },
  {
    "id": 353,
    "date": "2023-05-03",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=111#:~:text=Paki%20palitan%20ang%20delivery%20ng%20mga"
  },
  {
    "id": 354,
    "date": "2023-05-03",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=111#:~:text=Bakit%20palaging%20nka%20unsuccessful%20delivery%20attempt"
  },
  {
    "id": 355,
    "date": "2023-05-03",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=111#:~:text=Didn%27t%20recieved%20parcel%20but%20indicated%20order"
  },
  {
    "id": 356,
    "date": "2023-05-01",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=112#:~:text=The%20estimated%20delivery%20date%20for%20my"
  },
  {
    "id": 357,
    "date": "2023-04-30",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=112#:~:text=Slow%20to%20deliver"
  },
  {
    "id": 358,
    "date": "2023-04-30",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=113#:~:text=The%20courier%20Manuel%20Borela%20indicated%20on"
  },
  {
    "id": 359,
    "date": "2023-04-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=113#:~:text=I%20tried%20to%20call%20ther%20delivery"
  },
  {
    "id": 360,
    "date": "2023-04-27",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=113#:~:text=Rescheduled%20by%20customer%2C%20hinde%20ko%20naman"
  },
  {
    "id": 361,
    "date": "2023-04-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=114#:~:text=No%20one%20call%20me%20but%20the"
  },
  {
    "id": 362,
    "date": "2023-04-24",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=114#:~:text=My%20parcel%20still%20w%20j%20nt"
  },
  {
    "id": 363,
    "date": "2023-04-24",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=114#:~:text=Almost%203%20days%20na%20but%20until"
  },
  {
    "id": 364,
    "date": "2023-04-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=114#:~:text=Wala%20pa%20dn%20yung%20parcel%20ko%2C"
  },
  {
    "id": 365,
    "date": "2023-04-19",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=115#:~:text=Last%20week%20pa%20po%20yung%20isa"
  },
  {
    "id": 366,
    "date": "2023-04-18",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=115#:~:text=I%20did%20not%20received%20my%20parcel."
  },
  {
    "id": 367,
    "date": "2023-04-15",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=116#:~:text=Satisfaction%20Level%20should%20have%20a%200"
  },
  {
    "id": 368,
    "date": "2023-04-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=116#:~:text=Misrouted%20delayed%20matutong%20magbasa%20ng%20address"
  },
  {
    "id": 369,
    "date": "2023-04-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=116#:~:text=Because%20I%20can%27t%20accept%20my%20order"
  },
  {
    "id": 370,
    "date": "2023-04-12",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=116#:~:text=The%20parcel%20was%20not%20delivered%20after"
  },
  {
    "id": 371,
    "date": "2023-04-08",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=117#:~:text=Doesn%27t%20call%2C%20doesn%27t%20text%20and%20has"
  },
  {
    "id": 372,
    "date": "2023-04-06",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=117#:~:text=The%20corier%20not%20good%20why%20u"
  },
  {
    "id": 373,
    "date": "2023-04-06",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=117#:~:text=4days%20na%20wala%20pa%20ang%20parcel"
  },
  {
    "id": 374,
    "date": "2023-04-05",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=118#:~:text=Delivery%20guy%20didn%27t%20text%20or%20call"
  },
  {
    "id": 375,
    "date": "2023-04-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=118#:~:text=Nung%20pag%20track%20ko%20out%20for"
  },
  {
    "id": 376,
    "date": "2023-04-05",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=118#:~:text=Nong%20nag%20track%20Ako%20Ng%20parcel"
  },
  {
    "id": 377,
    "date": "2023-04-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=118#:~:text=hinde%20man%20lng%20nag%20attempt%20hanapin"
  },
  {
    "id": 378,
    "date": "2023-03-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=119#:~:text=Untrue%20statement%20from%20J%26T.%20I%20stayed"
  },
  {
    "id": 379,
    "date": "2023-03-25",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=119#:~:text=Missing%20parcel%2C%20wrong%20recepient"
  },
  {
    "id": 380,
    "date": "2023-03-24",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=119#:~:text=Make%20your%20deliveries%20as%20fast%20as"
  },
  {
    "id": 381,
    "date": "2023-03-22",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=120#:~:text=Wrong%20item%20po%20na%20deliver"
  },
  {
    "id": 382,
    "date": "2023-03-18",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=120#:~:text=The%20rider%20did%20not%20even%20bother"
  },
  {
    "id": 383,
    "date": "2023-03-12",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=121#:~:text=Di%20man%20lang%20mg%20tawag%20ang"
  },
  {
    "id": 384,
    "date": "2023-03-11",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=121#:~:text=di%20ma%20contact%20yung%20rider%20marc"
  },
  {
    "id": 385,
    "date": "2023-03-09",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=122#:~:text=My%20order%20is%20suppose%20to%20be"
  },
  {
    "id": 386,
    "date": "2023-03-01",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=123#:~:text=My%20birthday%20honestly%20depended%20on%20this"
  },
  {
    "id": 387,
    "date": "2023-02-28",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=123#:~:text=You%20basically%20lost%20our%20parcel%20that"
  },
  {
    "id": 388,
    "date": "2023-02-22",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=123#:~:text=Very%20poor%20process%20of%20delivery.%20Even"
  },
  {
    "id": 389,
    "date": "2023-02-22",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=124#:~:text=Super%20pangit%20na%20ng%20j%26t.%20Napaka"
  },
  {
    "id": 390,
    "date": "2023-02-13",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=124#:~:text=The%20rider%27s%20first%20attempt%20to%20deliver"
  },
  {
    "id": 391,
    "date": "2023-02-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=124#:~:text=ANG%20UNANG%20RIDER%20NA%20NG%20DELIVER"
  },
  {
    "id": 392,
    "date": "2023-02-04",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=124#:~:text=Hindi%20naman%20natawag%20sakin%20ang%20rider"
  },
  {
    "id": 393,
    "date": "2023-02-03",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=124#:~:text=sana%20po%20Hindi%20na%20ganito%20na"
  },
  {
    "id": 394,
    "date": "2023-01-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=124#:~:text=So%20much%20Delayed"
  },
  {
    "id": 395,
    "date": "2023-01-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=124#:~:text=Very%20Poor%21%21%21%21%21%21%21%21%21%20Very%20disappointing%21%21%21%21%21%21%21%21%21%21%21%21%21%21%20Parcels%20just"
  },
  {
    "id": 396,
    "date": "2023-01-27",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=125#:~:text=sana%20kung%20hindi%20man%20lang%20madelivered"
  },
  {
    "id": 397,
    "date": "2023-01-17",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=125#:~:text=Not%20follow%20the%20days%20of%20delivery"
  },
  {
    "id": 398,
    "date": "2023-01-17",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=125#:~:text=Not%20follow%20the%20delivery%20days%20to"
  },
  {
    "id": 399,
    "date": "2023-01-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=125#:~:text=slow%20delivery%20action"
  },
  {
    "id": 400,
    "date": "2023-01-09",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=125#:~:text=Wala%20kwenta%20naka%20ilang%20tawag%20n"
  },
  {
    "id": 401,
    "date": "2023-01-09",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=125#:~:text=They%20just%20don%27t%20deliver%2C%20and%20lie"
  },
  {
    "id": 402,
    "date": "2023-01-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=126#:~:text=Out%20for%20delivery%20but%20not%20delivered"
  },
  {
    "id": 403,
    "date": "2023-01-02",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=126#:~:text=Inyuhang%20rider%20mag%20bout2%20ug%20re"
  },
  {
    "id": 404,
    "date": "2023-01-02",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=126#:~:text=Mabagal%20ang%20service%20hangang%20ngayon%20wala"
  },
  {
    "id": 405,
    "date": "2022-12-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=126#:~:text=Please%20provide%20a%20working%20number%20for"
  },
  {
    "id": 406,
    "date": "2022-12-27",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=126#:~:text=Mapapa%20MURA%20ka%20sa%20bagal%20Ng"
  },
  {
    "id": 407,
    "date": "2022-12-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=127#:~:text=Ang%20tagal%20ng%20parcel%20inorder%20nga"
  },
  {
    "id": 408,
    "date": "2022-12-22",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=127#:~:text=never%20received%20phone%20call%20or%20message"
  },
  {
    "id": 409,
    "date": "2022-12-17",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=127#:~:text=The%20parcel%20was%20already%20marked%20%2Creceived"
  },
  {
    "id": 410,
    "date": "2022-11-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=128#:~:text=I%20placed%20and%20paid%20for%207"
  },
  {
    "id": 411,
    "date": "2022-08-20",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=130#:~:text=Waiting%20po%20sa%20order%20ko"
  },
  {
    "id": 412,
    "date": "2022-08-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=130#:~:text=Its%20been%205%20days%20but%20my"
  },
  {
    "id": 413,
    "date": "2022-07-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=131#:~:text=Subrang%20bagal%20NYU%20mag%20process%20yawa"
  },
  {
    "id": 414,
    "date": "2022-07-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=131#:~:text=3%20days%20today%20wala%20pa%20din"
  },
  {
    "id": 415,
    "date": "2022-07-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=132#:~:text=sobrang%20bagal%20ng%20delivery"
  },
  {
    "id": 416,
    "date": "2022-07-22",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=132#:~:text=Buyer%20is%20unreachble%20pero%20natatawag%20ako"
  },
  {
    "id": 417,
    "date": "2026-07-18",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=2#:~:text=Pls%20returned%20my%20items%20para%20maibalik"
  },
  {
    "id": 418,
    "date": "2026-06-10",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=2#:~:text=Ang%20bahay%20namin%20gilid%20lang%20ng"
  },
  {
    "id": 419,
    "date": "2026-05-06",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=4#:~:text=good%20has%20been%20prepared%20asap%20but"
  },
  {
    "id": 420,
    "date": "2026-04-21",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=4#:~:text=My%20parcel%20delivery%20got%20re-schedule%20without"
  },
  {
    "id": 421,
    "date": "2026-04-18",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=4#:~:text=Hanggang%20ngayon%20hindi%20ko%20pa%20natatanggap"
  },
  {
    "id": 422,
    "date": "2026-03-20",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=5#:~:text=About%20My%20parcel"
  },
  {
    "id": 423,
    "date": "2026-03-16",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=6#:~:text=Ur%20delivery%20rider%20by%20d%20name"
  },
  {
    "id": 424,
    "date": "2026-03-16",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=6#:~:text=Ur%20delivery%20rider%20have%20difficulty%20in"
  },
  {
    "id": 425,
    "date": "2026-03-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=6#:~:text=Why%20until%20now%20no%20parcel%20deliver"
  },
  {
    "id": 426,
    "date": "2026-02-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=7#:~:text=Item%20fallow%20up%20delivery%20."
  },
  {
    "id": 427,
    "date": "2026-02-06",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=7#:~:text=Bad%20service%2C%20un%20professional"
  },
  {
    "id": 428,
    "date": "2026-01-30",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=8#:~:text=Yr%20riders%20are%20mostly%20not%20competent"
  },
  {
    "id": 429,
    "date": "2026-01-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=8#:~:text=How%20to%20return%20my%20order"
  },
  {
    "id": 430,
    "date": "2026-01-22",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=8#:~:text=I%20send%20my%20all%20boxes%20together"
  },
  {
    "id": 431,
    "date": "2025-12-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=9#:~:text=My%20parcel%20arrived%20Dec.%2021%2C%202025"
  },
  {
    "id": 432,
    "date": "2025-12-21",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=10#:~:text=In%20some%20cirrcumstances%2C%20the%20rider%20must"
  },
  {
    "id": 433,
    "date": "2025-12-21",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=10#:~:text=My%20parcel%20is%20out%20of%20delivery"
  },
  {
    "id": 434,
    "date": "2025-12-12",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=11#:~:text=Until%20now%20my%20parcel%20did%20not"
  },
  {
    "id": 435,
    "date": "2025-12-10",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=11#:~:text=No%20update%20about%20my%20parcel%20since"
  },
  {
    "id": 436,
    "date": "2025-12-03",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=11#:~:text=Did%20not%20receive%20my%20parcel"
  },
  {
    "id": 437,
    "date": "2025-11-27",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=12#:~:text=Yung%20parcel%20ko%20una%20is%20to"
  },
  {
    "id": 438,
    "date": "2025-11-23",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=12#:~:text=My%20order%20track%20records%20said%20that"
  },
  {
    "id": 439,
    "date": "2025-10-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=12#:~:text=It%20is%20stated%20that%20today%20would"
  },
  {
    "id": 440,
    "date": "2025-10-22",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=13#:~:text=Parcel%20didn%27t%20arrive%2C%20it%20has%20been"
  },
  {
    "id": 441,
    "date": "2025-10-18",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=13#:~:text=FRAUD%20ITEM%20PLS%20RETURN%20CALL%2009176349852"
  },
  {
    "id": 442,
    "date": "2025-10-07",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=13#:~:text=Any%2C%20update%20kung%20nasaan%20na%20Ang"
  },
  {
    "id": 443,
    "date": "2025-09-22",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=14#:~:text=Almost%202%20months%20d%20dumating%20from"
  },
  {
    "id": 444,
    "date": "2025-09-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=15#:~:text=I%20DIDNT%20RECEIVE%20THE%20PARCEL%20%2C"
  },
  {
    "id": 445,
    "date": "2025-08-12",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=16#:~:text=Tapulan%20sakto%20akong%20adress%20gibutang%20di"
  },
  {
    "id": 446,
    "date": "2025-07-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=18#:~:text=Hindi%20nila%20dniliver%20ang%20aking%20parcel"
  },
  {
    "id": 447,
    "date": "2025-06-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=19#:~:text=Improve%20and%20consideration%20for%20early%20delivery"
  },
  {
    "id": 448,
    "date": "2025-06-22",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=19#:~:text=My%20package%20did%20not%20arrive%20and"
  },
  {
    "id": 449,
    "date": "2025-06-18",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=19#:~:text=pa%20balik2%20yung%20item%20from%20catbalogan"
  },
  {
    "id": 450,
    "date": "2025-06-16",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=20#:~:text=yung%20parcel%20ku%20po%20sa%20ibang"
  },
  {
    "id": 451,
    "date": "2025-04-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=22#:~:text=My%20order%20keeps%20coming%20back%20at"
  },
  {
    "id": 452,
    "date": "2025-04-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=22#:~:text=I%20wanna%20know%20when%20are%20you"
  },
  {
    "id": 453,
    "date": "2025-03-30",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=23#:~:text=Haven%27t%20received%20yet%20my%20order%20with"
  },
  {
    "id": 454,
    "date": "2025-02-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=24#:~:text=My%20parcel%20is%20like%20a%20ping"
  },
  {
    "id": 455,
    "date": "2025-02-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=24#:~:text=not%20deliver%20and%20the%20raider%20told"
  },
  {
    "id": 456,
    "date": "2025-01-24",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=24#:~:text=you%20returned%20the%20package%20without%20contacting"
  },
  {
    "id": 457,
    "date": "2025-01-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=25#:~:text=Its%20long%20time%20from%20dec%2028"
  },
  {
    "id": 458,
    "date": "2024-12-30",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=25#:~:text=Some%20of%20the%20riders%20assigned%20in"
  },
  {
    "id": 459,
    "date": "2024-12-27",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=25#:~:text=Walang%20response%20and%20delivery%20driver%20di"
  },
  {
    "id": 460,
    "date": "2024-12-18",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=26#:~:text=Asikasuhin%20agad%20mga%20deliveries%20at%20Hindi"
  },
  {
    "id": 461,
    "date": "2024-12-18",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=26#:~:text=its%20for%20xmas%20party%20its%20way"
  },
  {
    "id": 462,
    "date": "2024-12-16",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=26#:~:text=My%20parcel%20was%20delivered%20to%20a"
  },
  {
    "id": 463,
    "date": "2024-12-11",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=27#:~:text=How%20can%20we%20contact%20the%20rider"
  },
  {
    "id": 464,
    "date": "2024-12-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=27#:~:text=very%20poor%20delivery%20speed"
  },
  {
    "id": 465,
    "date": "2024-12-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=27#:~:text=I%20havent%20receive%20my%20parcel%20from"
  },
  {
    "id": 466,
    "date": "2024-11-26",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=28#:~:text=d%20na%20makita%20sa%20tracking%20ang"
  },
  {
    "id": 467,
    "date": "2024-11-19",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=28#:~:text=Pabalik%20balik%20nalang%20parcel%20ko%20from"
  },
  {
    "id": 468,
    "date": "2024-11-19",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=29#:~:text=bakit%20pabalik%20balik%20ang%20parcel%20ko"
  },
  {
    "id": 469,
    "date": "2024-11-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=29#:~:text=I%20have%20the%20same%20courier%20but"
  },
  {
    "id": 470,
    "date": "2024-11-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=29#:~:text=Paki%20check%20po%20Yung%20rider%20nyo"
  },
  {
    "id": 471,
    "date": "2024-10-03",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=31#:~:text=Sa%20sunod%20turukon%20niyo%20address%20bag-o"
  },
  {
    "id": 472,
    "date": "2024-09-13",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=33#:~:text=Hindi%20naibigay%20ang%20parcel..%20Bumalik%20n"
  },
  {
    "id": 473,
    "date": "2024-09-09",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=33#:~:text=You%20provide%20me%20clear%20name%20and"
  },
  {
    "id": 474,
    "date": "2024-08-02",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=35#:~:text=Not%20yet%20delivered....told%20rider%20yesterday%20to"
  },
  {
    "id": 475,
    "date": "2024-07-30",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=36#:~:text=The%20delivery%20person%20was%20not%20responsive"
  },
  {
    "id": 476,
    "date": "2024-07-28",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=36#:~:text=Your%20riders%20should%20call%20or%20text"
  },
  {
    "id": 477,
    "date": "2024-07-28",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=36#:~:text=Binalik%20sa%20office%20kasi%20dw%20malaki"
  },
  {
    "id": 478,
    "date": "2024-07-08",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=37#:~:text=Incorrect%20Item%20please%20help%20us%20to"
  },
  {
    "id": 479,
    "date": "2024-07-07",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=37#:~:text=Paki%20delever%20sa%20tamang%20oras%20.."
  },
  {
    "id": 480,
    "date": "2024-07-04",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=37#:~:text=Need%20to%20get%20the%20parcel%20but"
  },
  {
    "id": 481,
    "date": "2024-07-03",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=37#:~:text=the%20parcels%20takes%20too%20long%20to"
  },
  {
    "id": 482,
    "date": "2024-06-20",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=38#:~:text=The%20rider%20felix%20rasco%20did%20not"
  },
  {
    "id": 483,
    "date": "2024-06-18",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=39#:~:text=Your%20rider%20Cristian%20Romero%20is%20not"
  },
  {
    "id": 484,
    "date": "2024-06-14",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=39#:~:text=Please%20kindly%20check%20your%20rider%20Georgie"
  },
  {
    "id": 485,
    "date": "2024-06-13",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=39#:~:text=What%20kind%20of%20riders%20are%20you%3F"
  },
  {
    "id": 486,
    "date": "2024-05-31",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=40#:~:text=Why%20you%20return%20it%20back%20my"
  },
  {
    "id": 487,
    "date": "2024-05-22",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=40#:~:text=They%20should%20deliver%20the%20parcel%20even"
  },
  {
    "id": 488,
    "date": "2024-05-22",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=40#:~:text=Package%20was%20never%20delivered%2C%20he%20told"
  },
  {
    "id": 489,
    "date": "2024-05-19",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=41#:~:text=Here%20in%20Jnt%20maluso%20they%20didn%27t"
  },
  {
    "id": 490,
    "date": "2024-05-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=41#:~:text=Order%20ko%20po%20na%20nanggaling%20dyan"
  },
  {
    "id": 491,
    "date": "2024-05-13",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=42#:~:text=No%20updates%20from%20Courier%20the%20item"
  },
  {
    "id": 492,
    "date": "2024-04-25",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=43#:~:text=The%20rider%20name%20PRESLY%20MAMAC%20DID"
  },
  {
    "id": 493,
    "date": "2024-04-15",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=44#:~:text=Bakit%20ayaw%20ihatid%20ang%20parcel%20in"
  },
  {
    "id": 494,
    "date": "2024-04-06",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=45#:~:text=Size%20ska%20kulay%20mali%20un%20rider"
  },
  {
    "id": 495,
    "date": "2024-04-06",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=45#:~:text=Mali%20size%20at%20kulay"
  },
  {
    "id": 496,
    "date": "2024-04-06",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=45#:~:text=Need%20ko%20Ng%20reply%20nyo%201795"
  },
  {
    "id": 497,
    "date": "2024-03-21",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=46#:~:text=Hello%20sa%20rider%20na%20si%20KENNETH"
  },
  {
    "id": 498,
    "date": "2024-03-18",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=46#:~:text=hindi%20ko%20na%20recieved%20yong%20parcel%2C"
  },
  {
    "id": 499,
    "date": "2024-03-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=47#:~:text=Your%20rider%20Ocwelizabethbernales%20with%20a%20phone"
  },
  {
    "id": 500,
    "date": "2024-03-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=48#:~:text=Failed%20to%20deliver%20estimated%20date%20of"
  },
  {
    "id": 501,
    "date": "2024-02-28",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=48#:~:text=Rider%20doesn%27t%20delivered%20in%20the%20right"
  },
  {
    "id": 502,
    "date": "2024-02-23",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=49#:~:text=I%20already%20told%20the%20delivery%20man"
  },
  {
    "id": 503,
    "date": "2024-02-20",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=50#:~:text=Hello%20po%2C%20Nascam%20po%20ako.%20pwede"
  },
  {
    "id": 504,
    "date": "2024-02-06",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=52#:~:text=Packages%20delivery%20thru%20your%20company%20doesn%27t"
  },
  {
    "id": 505,
    "date": "2024-02-01",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=52#:~:text=I%20didnt%20receive%20any%20orders%20but"
  },
  {
    "id": 506,
    "date": "2024-01-26",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=53#:~:text=Pakibalik%20ang%20order%20ko%20qla%20akong"
  },
  {
    "id": 507,
    "date": "2024-01-26",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=53#:~:text=Why%20reject%20my%20order.%20Im%20waithing"
  },
  {
    "id": 508,
    "date": "2024-01-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=54#:~:text=Nag%20return%20item%20ang%20mama%20ko"
  },
  {
    "id": 509,
    "date": "2024-01-23",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=54#:~:text=Please%20help%20me%20get%20back%20my"
  },
  {
    "id": 510,
    "date": "2024-01-21",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=54#:~:text=Please%20po%20pakiayos%20na%20po%20ng"
  },
  {
    "id": 511,
    "date": "2023-12-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=57#:~:text=It%20should%20be%20for%20delivery%20not"
  },
  {
    "id": 512,
    "date": "2023-12-20",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=59#:~:text=May%20modus%20na%20nagdedeliver%20na%20tig"
  },
  {
    "id": 513,
    "date": "2023-12-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=60#:~:text=QR%20code%20not%20found%2C%20please%20make"
  },
  {
    "id": 514,
    "date": "2023-12-07",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=61#:~:text=very%20poor%20delivery%20service%20pala%20desisyon"
  },
  {
    "id": 515,
    "date": "2023-12-03",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=62#:~:text=Already%20arrived%20Agno%20early%20but%20never"
  },
  {
    "id": 516,
    "date": "2023-11-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=62#:~:text=tamad%20yng%20rider...magdeliver"
  },
  {
    "id": 517,
    "date": "2023-11-26",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=63#:~:text=The%20parcel%20wasnt%20yet%20recieved%20and"
  },
  {
    "id": 518,
    "date": "2023-11-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=63#:~:text=bakit%20po%20ganun%20d%20pa%20natanggap"
  },
  {
    "id": 519,
    "date": "2023-11-20",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=65#:~:text=Yung%20nagdedeliver%20imbis%20na%20nagbigay%20kami"
  },
  {
    "id": 520,
    "date": "2023-11-20",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=65#:~:text=J%26t%20Tacloban%20calling%20for%20your%20attention%2C"
  },
  {
    "id": 521,
    "date": "2023-11-19",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=66#:~:text=can%20i%20request%20copy%20of%20confirmation"
  },
  {
    "id": 522,
    "date": "2023-11-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=67#:~:text=I%20hate%20it.%20Miss%20when%20the"
  },
  {
    "id": 523,
    "date": "2023-10-29",
    "category": "Damaged Parcels",
    "original": "Damaged Parcel",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=70#:~:text=Care%20less%20and%20the%20rider%20also"
  },
  {
    "id": 524,
    "date": "2023-10-29",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=70#:~:text=Di%20daw%20madedeliver%20yung%20parcel%20ko"
  },
  {
    "id": 525,
    "date": "2023-10-26",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=71#:~:text=Walang%20txt%20or%20call%20sa%20parcel"
  },
  {
    "id": 526,
    "date": "2023-10-24",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=71#:~:text=WRONG%20DELIVERY%20GEN%20SET%20ANG%20DUMATING"
  },
  {
    "id": 527,
    "date": "2023-10-14",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=72#:~:text=Unfortunately%2C%20when%20the%20delivery%20was%20made%2C"
  },
  {
    "id": 528,
    "date": "2023-10-11",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=73#:~:text=long%20time%20deliver%20better%20lalamove%20or"
  },
  {
    "id": 529,
    "date": "2023-10-11",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=73#:~:text=The%20item%20that%20i%20got%20is"
  },
  {
    "id": 530,
    "date": "2023-10-02",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=74#:~:text=Rider%27s%20didn%27t%20deliver%20the%20parcel%20on"
  },
  {
    "id": 531,
    "date": "2023-09-29",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=74#:~:text=1st%20attemp%20delivery..binalik%20agad%20ni%20rider"
  },
  {
    "id": 532,
    "date": "2023-09-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=75#:~:text=your%20delivery%20rider%20is%20very%20liar"
  },
  {
    "id": 533,
    "date": "2023-09-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=75#:~:text=RIDER%20SHOULD%20DELIVER%20THE%20PARCEL%20ACCORDINGLY."
  },
  {
    "id": 534,
    "date": "2023-09-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=77#:~:text=Kindly%20deliver%20the%20package%20immediately%20if"
  },
  {
    "id": 535,
    "date": "2023-09-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=78#:~:text=Courier%20does%20not%20make%20a%20physical"
  },
  {
    "id": 536,
    "date": "2023-09-01",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=78#:~:text=Until%20now%2C%20I%20did%20not%20yet"
  },
  {
    "id": 537,
    "date": "2023-08-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=80#:~:text=Parcel%20is%20not%20yet%20delivered%21"
  },
  {
    "id": 538,
    "date": "2023-08-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=80#:~:text=my%20order%20hasn%27t%20been%20delivered%20yet"
  },
  {
    "id": 539,
    "date": "2023-08-19",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=81#:~:text=item%20reported%20delivered%20but%20no%20one"
  },
  {
    "id": 540,
    "date": "2023-08-17",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=81#:~:text=Plgi%20nlng%20akong%20nwwln%20ng%20parcel%2C"
  },
  {
    "id": 541,
    "date": "2023-08-16",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=82#:~:text=Ang%20Sabi%20na%2015%20dadating%20parcel"
  },
  {
    "id": 542,
    "date": "2023-08-06",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=85#:~:text=There%20was%20no%20update%20that%20it"
  },
  {
    "id": 543,
    "date": "2023-08-03",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=87#:~:text=mr%20kevin%20matulac%20refuse%20to%20deliver"
  },
  {
    "id": 544,
    "date": "2023-07-31",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=88#:~:text=I%20cannot%20track%20my%20parcel%20until"
  },
  {
    "id": 545,
    "date": "2023-07-31",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=88#:~:text=hindi%20naman%20po%20ako%20tinawagan%20nung"
  },
  {
    "id": 546,
    "date": "2023-07-31",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=88#:~:text=I%20haven%E2%80%99t%20receive%20my%20item%20and"
  },
  {
    "id": 547,
    "date": "2023-07-31",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=88#:~:text=Hind%20na%20dedeliver%20ang%20aking%20order"
  },
  {
    "id": 548,
    "date": "2023-07-29",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=89#:~:text=Rider%20must%20call%20and%20TXT%20the"
  },
  {
    "id": 549,
    "date": "2023-07-26",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=90#:~:text=bakit%20hindi%20gumagalaw%20ang%20parcel%20%3F"
  },
  {
    "id": 550,
    "date": "2023-07-26",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=90#:~:text=Hindi%20nagagalaw%20Ang%20parcel%20ko..Nung%20Isang"
  },
  {
    "id": 551,
    "date": "2023-07-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=90#:~:text=J%20and%20T%20refused%20to%20deliver"
  },
  {
    "id": 552,
    "date": "2023-07-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=91#:~:text=Does%20not%20notify%20customer%2C%20not%20even"
  },
  {
    "id": 553,
    "date": "2023-07-25",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=91#:~:text=Nextime%20sa%20kung%20sino%20talaga%20ang"
  },
  {
    "id": 554,
    "date": "2023-07-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=91#:~:text=Worst%20delivery%20courier%20took%20so%20long"
  },
  {
    "id": 555,
    "date": "2023-07-23",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=91#:~:text=Their%20delivery%20took%20so%20long%20that"
  },
  {
    "id": 556,
    "date": "2023-07-22",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=92#:~:text=please%20call%20the%20customer%20if%20you"
  },
  {
    "id": 557,
    "date": "2023-07-14",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=94#:~:text=Kaylangan%20po%20naming%20ibalik%20and%20item"
  },
  {
    "id": 558,
    "date": "2023-07-06",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=96#:~:text=Tanga%20yun%20rider%20hindi%20daw%20mahanap"
  },
  {
    "id": 559,
    "date": "2023-07-05",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=96#:~:text=Grabe%20yung%20parcel%20ko.%20From%20Tagum%2C"
  },
  {
    "id": 560,
    "date": "2023-06-22",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=98#:~:text=The%20rider%20didn%27t%20deliver%20my%20parcel%2C"
  },
  {
    "id": 561,
    "date": "2023-06-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=100#:~:text=No%20update%20on%20my%20parcel%20sent"
  },
  {
    "id": 562,
    "date": "2023-06-14",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=101#:~:text=I%20didn%27t%20reschedule%20my%20order.%20The"
  },
  {
    "id": 563,
    "date": "2023-06-13",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=101#:~:text=Naedliver%20sa%20ibang%20tao%20ang%20item"
  },
  {
    "id": 564,
    "date": "2023-06-04",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=103#:~:text=Rider%20na%20nagdesisyon%20na%20naka%20vacation"
  },
  {
    "id": 565,
    "date": "2023-05-30",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=104#:~:text=The%20delivery%20personel%20is%20marked%20unsuccessfully"
  },
  {
    "id": 566,
    "date": "2023-05-30",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=104#:~:text=Walang%20parcel%20na%20dumating%20sa%20akin."
  },
  {
    "id": 567,
    "date": "2023-05-30",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=104#:~:text=Walang%20order%20na%20dumating%20po%20sa"
  },
  {
    "id": 568,
    "date": "2023-05-26",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=105#:~:text=They%20should%20dwliver%20it%20on%20time%21"
  },
  {
    "id": 569,
    "date": "2023-05-25",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=105#:~:text=You%20should%20call%20the%20buyers%20before"
  },
  {
    "id": 570,
    "date": "2023-05-21",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=106#:~:text=Panu%20nangyari%20na%20ang%20status%20ng"
  },
  {
    "id": 571,
    "date": "2023-05-20",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=106#:~:text=Sinabing%20delivered%20at%20narecieved%20n%20ung"
  },
  {
    "id": 572,
    "date": "2023-05-20",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=106#:~:text=Mali%20ang%20items%20na%20pinadala%20ng"
  },
  {
    "id": 573,
    "date": "2023-05-17",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=107#:~:text=its%20been%20already%202%20week%20and"
  },
  {
    "id": 574,
    "date": "2023-05-16",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=107#:~:text=Package%20already%20arrived%20in%20Kabacan%20%28where"
  },
  {
    "id": 575,
    "date": "2023-05-16",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=107#:~:text=Service%3A%20Kevin%20Dela%20Cruz%20Phone%20Numbe%3A"
  },
  {
    "id": 576,
    "date": "2023-05-15",
    "category": "Lost or Missing Parcels",
    "original": "Lost / Missing Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=108#:~:text=Its%20been%20months%20and%20our%20parcel"
  },
  {
    "id": 577,
    "date": "2023-05-15",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=108#:~:text=Naka%20indicate%20na%20customer%20is%20not"
  },
  {
    "id": 578,
    "date": "2023-05-13",
    "category": "Returned Parcels",
    "original": "Returned Parcels",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=108#:~:text=I%20was%20talking%20to%20delivery%20rider"
  },
  {
    "id": 579,
    "date": "2023-05-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=109#:~:text=Nakakatawa%20naman%20po%20yan%20problematic%20wala"
  },
  {
    "id": 580,
    "date": "2023-05-08",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=110#:~:text=Please%20CONTACT%20me%20first%20so%20i"
  },
  {
    "id": 581,
    "date": "2023-05-06",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=110#:~:text=Dapat%20ptinatawgaan%20muna%20customer%20before%20maglagay"
  },
  {
    "id": 582,
    "date": "2023-05-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=110#:~:text=Parcel%20destination%20must%20be%20checked%20wisely"
  },
  {
    "id": 583,
    "date": "2023-05-03",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=111#:~:text=It%20already%20may%20and%20my%20parcel"
  },
  {
    "id": 584,
    "date": "2023-05-03",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=111#:~:text=no%20parcel%20recieved%20but%20it%27s%20already"
  },
  {
    "id": 585,
    "date": "2023-05-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=111#:~:text=Send.%20Q%20ang%20parcel%20to%20Victoria"
  },
  {
    "id": 586,
    "date": "2023-05-01",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=112#:~:text=Kulang%20ng%20is%20ang%20items%20ang"
  },
  {
    "id": 587,
    "date": "2023-05-01",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=112#:~:text=The%20estimated%20delivery%20for%20my%20parcel"
  },
  {
    "id": 588,
    "date": "2023-04-16",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=115#:~:text=pakibilisan%20deliver%20over%20due%20na"
  },
  {
    "id": 589,
    "date": "2023-04-16",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=115#:~:text=I%20waited%20for%20my%20parcel%20today"
  },
  {
    "id": 590,
    "date": "2023-04-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=116#:~:text=I%20need%20my%20order%20today%20and"
  },
  {
    "id": 591,
    "date": "2023-04-12",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=116#:~:text=jnt%20san%20ildefonso%20anu%20n%20ngyrii"
  },
  {
    "id": 592,
    "date": "2023-04-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=118#:~:text=Hindi%20okay%20ang%20service%20as%20well"
  },
  {
    "id": 593,
    "date": "2023-04-02",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=118#:~:text=Did%20not%20receive%20any%20calls%20or"
  },
  {
    "id": 594,
    "date": "2023-03-26",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=119#:~:text=Second%20lie%20from%20J%26T.%20I%20am"
  },
  {
    "id": 595,
    "date": "2023-03-15",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=120#:~:text=Delivery%20says%20customer%20is%20not%20around"
  },
  {
    "id": 596,
    "date": "2023-03-13",
    "category": "Damaged Parcels",
    "original": "Damaged Parcel",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=121#:~:text=The%20item%20are%20not%20functioning.%20Nagcomplaint"
  },
  {
    "id": 597,
    "date": "2023-03-07",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=122#:~:text=An%20updated%20info%20of%20where%20my"
  },
  {
    "id": 598,
    "date": "2023-03-07",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=122#:~:text=Tracking%20my%20parcel"
  },
  {
    "id": 599,
    "date": "2023-03-07",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=122#:~:text=You%20cant%20deliver%20it%20on%20time"
  },
  {
    "id": 600,
    "date": "2023-03-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=122#:~:text=Pls.%20Call%20the%20customer%20before%20the"
  },
  {
    "id": 601,
    "date": "2023-03-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=123#:~:text=Did%20not%20receive%20any%20call%20or"
  },
  {
    "id": 602,
    "date": "2023-03-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=123#:~:text=Not%20been%20deliver"
  },
  {
    "id": 603,
    "date": "2023-02-28",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=123#:~:text=Negative%20behaviour%20of%20delivery%20/%20delaying"
  },
  {
    "id": 604,
    "date": "2023-02-25",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=123#:~:text=improve%20your%20system%20of%20delivery%20and"
  },
  {
    "id": 605,
    "date": "2023-02-04",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=124#:~:text=Coz%20until%20now%20may%20package%20only"
  },
  {
    "id": 606,
    "date": "2023-01-19",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=125#:~:text=Since%20December%20til%20now%20nd%20pa"
  },
  {
    "id": 607,
    "date": "2023-01-08",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=125#:~:text=mali%20Ang%20dine%20deliver%2Ctas%20Ang%20Mahal"
  },
  {
    "id": 608,
    "date": "2023-01-01",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=126#:~:text=Saan%20na%20parcel%20ko%20%2C%20dapat"
  },
  {
    "id": 609,
    "date": "2022-12-22",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=127#:~:text=Never%20reach%20our%20place%20but%20put"
  },
  {
    "id": 610,
    "date": "2022-12-15",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=127#:~:text=A%20lot%20of%20time%20deliver%20the"
  },
  {
    "id": 611,
    "date": "2022-12-14",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=127#:~:text=May%20parcel%20send%209%20%2Cthe%20sender"
  },
  {
    "id": 612,
    "date": "2022-12-11",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=127#:~:text=Mga%20courier%20nyu%20tamad%20di%20manlang"
  },
  {
    "id": 613,
    "date": "2022-08-03",
    "category": "Wrong Parcel Delivered",
    "original": "Wrong Item Received",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=130#:~:text=Mali%20po%20Yung%20itim%20na%20dumating"
  },
  {
    "id": 614,
    "date": "2022-07-22",
    "category": "Inaccurate Delivery Statuses",
    "original": "False Delivery Status",
    "source": "philtracking.com",
    "url": "https://philtracking.com/reviews/jtph?page=132#:~:text=tracking%20says%20%22customer%20is%20not%20around%22"
  },
  {
    "id": 615,
    "date": "2026-10-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "play.google.com",
    "url": "https://play.google.com/store/apps/details?id=com.jtexpress.PhClient&hl=en&gl=ph#:~:text=App%20wise%20-%20useless%2C%20barely%20lets"
  },
  {
    "id": 616,
    "date": "2026-10-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "play.google.com",
    "url": "https://play.google.com/store/apps/details?id=com.jtexpress.PhClient&hl=en&gl=ph#:~:text=The%20pouch%20option%20drop%20down%20is"
  },
  {
    "id": 617,
    "date": "2026-10-05",
    "category": "Delayed Deliveries",
    "original": "Delayed Deliveries",
    "source": "play.google.com",
    "url": "https://play.google.com/store/apps/details?id=com.jtexpress.PhClient&hl=en&gl=ph#:~:text=It%20has%20been%20a%20week%20and"
  }
];
