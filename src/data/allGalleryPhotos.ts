export type GalleryCategory =
  | 'Wedding'
  | 'Flower Decoration'
  | 'Catering'
  | 'Mehandi'
  | 'Light Music & DJ'
  | 'Special Entry & Effects';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  location: string;
  image: string;
}

export const ALL_GALLERY_ITEMS: GalleryItem[] = [
  {
    "id": "wedding-01",
    "title": "Wedding & Muhurtham Moment #01",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-01.webp"
  },
  {
    "id": "wedding-02",
    "title": "Wedding & Muhurtham Moment #02",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-02.webp"
  },
  {
    "id": "wedding-03",
    "title": "Wedding & Muhurtham Moment #03",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-03.webp"
  },
  {
    "id": "wedding-04",
    "title": "Wedding & Muhurtham Moment #04",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-04.webp"
  },
  {
    "id": "wedding-05",
    "title": "Wedding & Muhurtham Moment #05",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-05.webp"
  },
  {
    "id": "wedding-06",
    "title": "Wedding & Muhurtham Moment #06",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-06.webp"
  },
  {
    "id": "wedding-07",
    "title": "Wedding & Muhurtham Moment #07",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-07.webp"
  },
  {
    "id": "wedding-08",
    "title": "Wedding & Muhurtham Moment #08",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-08.webp"
  },
  {
    "id": "wedding-09",
    "title": "Wedding & Muhurtham Moment #09",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-09.webp"
  },
  {
    "id": "wedding-10",
    "title": "Wedding & Muhurtham Moment #10",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-10.webp"
  },
  {
    "id": "wedding-11",
    "title": "Wedding & Muhurtham Moment #11",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-11.webp"
  },
  {
    "id": "wedding-12",
    "title": "Wedding & Muhurtham Moment #12",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-12.webp"
  },
  {
    "id": "wedding-13",
    "title": "Wedding & Muhurtham Moment #13",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-13.webp"
  },
  {
    "id": "wedding-14",
    "title": "Wedding & Muhurtham Moment #14",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-14.webp"
  },
  {
    "id": "wedding-15",
    "title": "Wedding & Muhurtham Moment #15",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-15.webp"
  },
  {
    "id": "wedding-16",
    "title": "Wedding & Muhurtham Moment #16",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-16.webp"
  },
  {
    "id": "wedding-17",
    "title": "Wedding & Muhurtham Moment #17",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-17.webp"
  },
  {
    "id": "wedding-18",
    "title": "Wedding & Muhurtham Moment #18",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-18.webp"
  },
  {
    "id": "wedding-19",
    "title": "Wedding & Muhurtham Moment #19",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-19.webp"
  },
  {
    "id": "wedding-20",
    "title": "Wedding & Muhurtham Moment #20",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-20.webp"
  },
  {
    "id": "wedding-21",
    "title": "Wedding & Muhurtham Moment #21",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-21.webp"
  },
  {
    "id": "wedding-22",
    "title": "Wedding & Muhurtham Moment #22",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-22.webp"
  },
  {
    "id": "wedding-23",
    "title": "Wedding & Muhurtham Moment #23",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-23.webp"
  },
  {
    "id": "wedding-24",
    "title": "Wedding & Muhurtham Moment #24",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-24.webp"
  },
  {
    "id": "wedding-25",
    "title": "Wedding & Muhurtham Moment #25",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-25.webp"
  },
  {
    "id": "wedding-26",
    "title": "Wedding & Muhurtham Moment #26",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-26.webp"
  },
  {
    "id": "wedding-27",
    "title": "Wedding & Muhurtham Moment #27",
    "category": "Wedding",
    "location": "Davangere",
    "image": "/images/wedding-27.webp"
  },
  {
    "id": "flower-01",
    "title": "Floral Stage & Mandapa Decor #01",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-01.webp"
  },
  {
    "id": "flower-02",
    "title": "Floral Stage & Mandapa Decor #02",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-02.webp"
  },
  {
    "id": "flower-03",
    "title": "Floral Stage & Mandapa Decor #03",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-03.webp"
  },
  {
    "id": "flower-04",
    "title": "Floral Stage & Mandapa Decor #04",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-04.webp"
  },
  {
    "id": "flower-05",
    "title": "Floral Stage & Mandapa Decor #05",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-05.webp"
  },
  {
    "id": "flower-06",
    "title": "Floral Stage & Mandapa Decor #06",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-06.webp"
  },
  {
    "id": "flower-07",
    "title": "Floral Stage & Mandapa Decor #07",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-07.webp"
  },
  {
    "id": "flower-08",
    "title": "Floral Stage & Mandapa Decor #08",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-08.webp"
  },
  {
    "id": "flower-09",
    "title": "Floral Stage & Mandapa Decor #09",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-09.webp"
  },
  {
    "id": "flower-10",
    "title": "Floral Stage & Mandapa Decor #10",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-10.webp"
  },
  {
    "id": "flower-11",
    "title": "Floral Stage & Mandapa Decor #11",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-11.webp"
  },
  {
    "id": "flower-12",
    "title": "Floral Stage & Mandapa Decor #12",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-12.webp"
  },
  {
    "id": "flower-13",
    "title": "Floral Stage & Mandapa Decor #13",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-13.webp"
  },
  {
    "id": "flower-14",
    "title": "Floral Stage & Mandapa Decor #14",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-14.webp"
  },
  {
    "id": "flower-15",
    "title": "Floral Stage & Mandapa Decor #15",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-15.webp"
  },
  {
    "id": "flower-16",
    "title": "Floral Stage & Mandapa Decor #16",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-16.webp"
  },
  {
    "id": "flower-17",
    "title": "Floral Stage & Mandapa Decor #17",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-17.webp"
  },
  {
    "id": "flower-18",
    "title": "Floral Stage & Mandapa Decor #18",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-18.webp"
  },
  {
    "id": "flower-19",
    "title": "Floral Stage & Mandapa Decor #19",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-19.webp"
  },
  {
    "id": "flower-20",
    "title": "Floral Stage & Mandapa Decor #20",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-20.webp"
  },
  {
    "id": "flower-21",
    "title": "Floral Stage & Mandapa Decor #21",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-21.webp"
  },
  {
    "id": "flower-22",
    "title": "Floral Stage & Mandapa Decor #22",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-22.webp"
  },
  {
    "id": "flower-23",
    "title": "Floral Stage & Mandapa Decor #23",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-23.webp"
  },
  {
    "id": "flower-24",
    "title": "Floral Stage & Mandapa Decor #24",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-24.webp"
  },
  {
    "id": "flower-25",
    "title": "Floral Stage & Mandapa Decor #25",
    "category": "Flower Decoration",
    "location": "Davangere",
    "image": "/images/flower-25.webp"
  },
  {
    "id": "catering-01",
    "title": "Catering & Dining Hospitality #01",
    "category": "Catering",
    "location": "Davangere",
    "image": "/images/catering-01.webp"
  },
  {
    "id": "catering-02",
    "title": "Catering & Dining Hospitality #02",
    "category": "Catering",
    "location": "Davangere",
    "image": "/images/catering-02.webp"
  },
  {
    "id": "catering-03",
    "title": "Catering & Dining Hospitality #03",
    "category": "Catering",
    "location": "Davangere",
    "image": "/images/catering-03.webp"
  },
  {
    "id": "catering-04",
    "title": "Catering & Dining Hospitality #04",
    "category": "Catering",
    "location": "Davangere",
    "image": "/images/catering-04.webp"
  },
  {
    "id": "catering-05",
    "title": "Catering & Dining Hospitality #05",
    "category": "Catering",
    "location": "Davangere",
    "image": "/images/catering-05.webp"
  },
  {
    "id": "catering-06",
    "title": "Catering & Dining Hospitality #06",
    "category": "Catering",
    "location": "Davangere",
    "image": "/images/catering-06.webp"
  },
  {
    "id": "catering-07",
    "title": "Catering & Dining Hospitality #07",
    "category": "Catering",
    "location": "Davangere",
    "image": "/images/catering-07.webp"
  },
  {
    "id": "catering-08",
    "title": "Catering & Dining Hospitality #08",
    "category": "Catering",
    "location": "Davangere",
    "image": "/images/catering-08.webp"
  },
  {
    "id": "catering-09",
    "title": "Catering & Dining Hospitality #09",
    "category": "Catering",
    "location": "Davangere",
    "image": "/images/catering-09.webp"
  },
  {
    "id": "catering-10",
    "title": "Catering & Dining Hospitality #10",
    "category": "Catering",
    "location": "Davangere",
    "image": "/images/catering-10.webp"
  },
  {
    "id": "mehandi-01",
    "title": "Bridal & Festive Mehandi Art #01",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-01.webp"
  },
  {
    "id": "mehandi-02",
    "title": "Bridal & Festive Mehandi Art #02",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-02.webp"
  },
  {
    "id": "mehandi-03",
    "title": "Bridal & Festive Mehandi Art #03",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-03.webp"
  },
  {
    "id": "mehandi-04",
    "title": "Bridal & Festive Mehandi Art #04",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-04.webp"
  },
  {
    "id": "mehandi-05",
    "title": "Bridal & Festive Mehandi Art #05",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-05.webp"
  },
  {
    "id": "mehandi-06",
    "title": "Bridal & Festive Mehandi Art #06",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-06.webp"
  },
  {
    "id": "mehandi-07",
    "title": "Bridal & Festive Mehandi Art #07",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-07.webp"
  },
  {
    "id": "mehandi-08",
    "title": "Bridal & Festive Mehandi Art #08",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-08.webp"
  },
  {
    "id": "mehandi-09",
    "title": "Bridal & Festive Mehandi Art #09",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-09.webp"
  },
  {
    "id": "mehandi-10",
    "title": "Bridal & Festive Mehandi Art #10",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-10.webp"
  },
  {
    "id": "mehandi-11",
    "title": "Bridal & Festive Mehandi Art #11",
    "category": "Mehandi",
    "location": "Davangere",
    "image": "/images/mehandi-11.webp"
  },
  {
    "id": "dj-01",
    "title": "Light Music & Sangeet DJ #01",
    "category": "Light Music & DJ",
    "location": "Davangere",
    "image": "/images/dj-01.webp"
  },
  {
    "id": "dj-02",
    "title": "Light Music & Sangeet DJ #02",
    "category": "Light Music & DJ",
    "location": "Davangere",
    "image": "/images/dj-02.webp"
  },
  {
    "id": "dj-03",
    "title": "Light Music & Sangeet DJ #03",
    "category": "Light Music & DJ",
    "location": "Davangere",
    "image": "/images/dj-03.webp"
  },
  {
    "id": "dj-04",
    "title": "Light Music & Sangeet DJ #04",
    "category": "Light Music & DJ",
    "location": "Davangere",
    "image": "/images/dj-04.webp"
  },
  {
    "id": "dj-05",
    "title": "Light Music & Sangeet DJ #05",
    "category": "Light Music & DJ",
    "location": "Davangere",
    "image": "/images/dj-05.webp"
  },
  {
    "id": "dj-06",
    "title": "Light Music & Sangeet DJ #06",
    "category": "Light Music & DJ",
    "location": "Davangere",
    "image": "/images/dj-06.webp"
  },
  {
    "id": "dj-07",
    "title": "Light Music & Sangeet DJ #07",
    "category": "Light Music & DJ",
    "location": "Davangere",
    "image": "/images/dj-07.webp"
  },
  {
    "id": "dj-08",
    "title": "Light Music & Sangeet DJ #08",
    "category": "Light Music & DJ",
    "location": "Davangere",
    "image": "/images/dj-08.webp"
  },
  {
    "id": "dj-09",
    "title": "Light Music & Sangeet DJ #09",
    "category": "Light Music & DJ",
    "location": "Davangere",
    "image": "/images/dj-09.webp"
  },
  {
    "id": "dj-10",
    "title": "Light Music & Sangeet DJ #10",
    "category": "Light Music & DJ",
    "location": "Davangere",
    "image": "/images/dj-10.webp"
  },
  {
    "id": "entry-01",
    "title": "Special Couple Entry & Effects #01",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-01.webp"
  },
  {
    "id": "entry-02",
    "title": "Special Couple Entry & Effects #02",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-02.webp"
  },
  {
    "id": "entry-03",
    "title": "Special Couple Entry & Effects #03",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-03.webp"
  },
  {
    "id": "entry-04",
    "title": "Special Couple Entry & Effects #04",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-04.webp"
  },
  {
    "id": "entry-05",
    "title": "Special Couple Entry & Effects #05",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-05.webp"
  },
  {
    "id": "entry-06",
    "title": "Special Couple Entry & Effects #06",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-06.webp"
  },
  {
    "id": "entry-07",
    "title": "Special Couple Entry & Effects #07",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-07.webp"
  },
  {
    "id": "entry-08",
    "title": "Special Couple Entry & Effects #08",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-08.webp"
  },
  {
    "id": "entry-09",
    "title": "Special Couple Entry & Effects #09",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-09.webp"
  },
  {
    "id": "entry-10",
    "title": "Special Couple Entry & Effects #10",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-10.webp"
  },
  {
    "id": "entry-11",
    "title": "Special Couple Entry & Effects #11",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-11.webp"
  },
  {
    "id": "entry-12",
    "title": "Special Couple Entry & Effects #12",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-12.webp"
  },
  {
    "id": "entry-13",
    "title": "Special Couple Entry & Effects #13",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-13.webp"
  },
  {
    "id": "entry-14",
    "title": "Special Couple Entry & Effects #14",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-14.webp"
  },
  {
    "id": "entry-15",
    "title": "Special Couple Entry & Effects #15",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-15.webp"
  },
  {
    "id": "entry-16",
    "title": "Special Couple Entry & Effects #16",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-16.webp"
  },
  {
    "id": "entry-17",
    "title": "Special Couple Entry & Effects #17",
    "category": "Special Entry & Effects",
    "location": "Davangere",
    "image": "/images/entry-17.webp"
  }
];
