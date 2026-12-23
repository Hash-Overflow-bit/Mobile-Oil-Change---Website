// Hand-written local content for the biggest towns. Towns not listed here use the shared template.
// Keep claims factual and checkable: neighbourhood names, roads and rail lines only. No invented
// history, customer counts or reviews. Owner (Jose) can correct anything here.

export type TownContent = {
  /** Two short paragraphs shown in the "Oil changes in {town}" section. */
  intro: [string, string];
  /** Real neighbourhoods / areas of the town. */
  areas: string[];
  /** Practical, town-specific access tips. */
  access: { title: string; body: string }[];
  /** Extra FAQ entries, shown before the standard ones. */
  faqs: { q: string; a: string }[];
  /** Meta description (without the price, which is added by the page). Max ~110 chars. */
  metaDescription: string;
};

export const townContent: Record<string, TownContent> = {
  Yonkers: {
    intro: [
      "Yonkers is where we start every day, so it is the easiest town for us to reach. Whether you live near Getty Square, in Crestwood or up on the hills toward Hastings, we can be at your door without a travel fee.",
      "Many Yonkers drivers commute on the Saw Mill, the Cross County or the Thruway and do not have a free weekday to sit in a shop. We do the oil change while the car is parked at home or at work.",
    ],
    areas: ["Getty Square", "Crestwood", "Park Hill", "Nodine Hill", "Colonial Heights", "Cross County area"],
    access: [
      { title: "Hills and steep driveways", body: "Many Yonkers streets slope. We work on level ground, so tell us if your driveway is steep and we will find a flat spot nearby." },
      { title: "Street parking", body: "If you park on the street, keep the spot in front of the car free for our visit window. We need a few feet around the car to work safely." },
      { title: "Apartment buildings", body: "A private lot or driveway you are allowed to use works. Check with your building first if the lot is shared." },
    ],
    faqs: [
      { q: "Is Yonkers your home base?", a: "Yes. We start each day in Yonkers, so travel is free anywhere in the city." },
      { q: "Can you service my car at work in Yonkers?", a: "Yes, as long as you have permission to park there for about an hour. Many customers book from an office lot or a fleet yard." },
    ],
    metaDescription: "Mobile oil change at your Yonkers home or office, no travel fee. Our home base, for BMW, Mercedes, Audi, VW and Porsche.",
  },

  "White Plains": {
    intro: [
      "White Plains is the county seat and a busy mix of downtown offices, apartment towers and quiet residential streets. A mobile oil change fits well here: leave the car at work or at home and we come to you.",
      "We handle Euro cars from downtown to the Gedney Farms and Highlands neighborhoods, and we can service several cars in one visit for office or building parking.",
    ],
    areas: ["Downtown White Plains", "Gedney Farms", "The Highlands", "North Broadway", "Rosedale", "Fisher Hill"],
    access: [
      { title: "Parking garages", body: "A covered garage works too. We need a flat spot with room to work around the car. A surface lot, a driveway or a street space also works." },
      { title: "Office parking", body: "Book a slot while you are at work. We handle the car in your lot while you work." },
      { title: "Several cars", body: "Two or more cars at one address can be done in a single visit. Book them together." },
    ],
    faqs: [
      { q: "Can you do an oil change in a White Plains parking garage?", a: "Yes. A covered garage works as long as there is a flat spot with room to work around the car. Tell us where the car is parked when you book." },
      { q: "Do you service cars in downtown White Plains offices?", a: "Yes. Book a slot during your work day and tell us how to get the key when you book. We finish the job in your lot." },
    ],
    metaDescription: "Mobile oil change in White Plains, NY for BMW, Mercedes, Audi, VW and Porsche. We come to your home or office. Free wash.",
  },

  "New Rochelle": {
    intro: [
      "New Rochelle stretches from Wykagyl and Beechmont in the north to the waterfront at Davenport Neck. That makes a shop trip awkward for many drivers, so we bring the oil change to the driveway.",
      "We service BMW, Mercedes, Audi, VW and Porsche across the city, plus Sprinter vans for local businesses.",
    ],
    areas: ["Wykagyl", "Beechmont", "Residence Park", "Rochelle Heights", "Davenport Neck", "Downtown New Rochelle"],
    access: [
      { title: "Waterfront neighborhoods", body: "Streets near the water can be narrow. Tell us if parking is tight and we will plan around it." },
      { title: "Condos and co-ops", body: "A private lot or driveway you can use for an hour works. Check with your building if the lot is shared." },
      { title: "Afternoon route", body: "New Rochelle is on our afternoon route, so afternoon slots are the easiest to get." },
    ],
    faqs: [
      { q: "Do you cover Wykagyl and Beechmont?", a: "Yes. Everything inside New Rochelle is in our service area. Enter your ZIP when booking to confirm the travel fee." },
      { q: "Do you service small business vans in New Rochelle?", a: "Yes, including Mercedes Sprinter diesel vans. Ask about a multi-vehicle visit for fleets." },
    ],
    metaDescription: "Mobile oil change in New Rochelle, NY for BMW, Mercedes, Audi, VW and Porsche. At your driveway in Wykagyl, Beechmont and more.",
  },

  Scarsdale: {
    intro: [
      "Scarsdale is mostly private homes with garages and driveways, which is ideal for a mobile oil change. We pull up, do the job on level ground and leave the car washed.",
      "Many drivers here run European cars with a long list of other commitments, so booking a slot at home saves a trip to a shop.",
    ],
    areas: ["Fox Meadow", "Greenacres", "Edgewood", "Heathcote", "Quaker Ridge", "Scarsdale Village"],
    access: [
      { title: "Driveways", body: "A driveway is the best spot. We need room around the car and a level surface." },
      { title: "Village parking", body: "Street parking near the village can be limited. If you book from work, a private lot is easier for us." },
      { title: "Morning route", body: "Scarsdale is on our morning route, so early slots are common." },
    ],
    faqs: [
      { q: "Do you service Edgemont as well as Scarsdale?", a: "Yes. Edgemont uses the same 10583 ZIP and is on the same route." },
      { q: "Can I book an oil change while I am at work?", a: "Yes. Tell us where the car is parked and how to get the key when you book, and we can arrange the service while you are away." },
    ],
    metaDescription: "Mobile oil change in Scarsdale, NY for BMW, Mercedes, Audi, VW and Porsche. We come to your driveway. Free waterless wash.",
  },

  Bronxville: {
    intro: [
      "Bronxville is a compact village with a busy Metro-North station, tree-lined streets and many cars parked in driveways. We come to you, so you do not have to find parking at a shop.",
      "We cover the village center, Lawrence Park and the streets around them, and we can also reach neighbors in Tuckahoe and Eastchester on the same visit.",
    ],
    areas: ["Village center", "Lawrence Park", "Sagamore"],
    access: [
      { title: "Commuter parking", body: "If your car sits at the Metro-North station all day, book a slot there only if you have permission to park. Home or office works better for most people." },
      { title: "Narrow streets", body: "Some streets are tight. Tell us if so, and we will plan where to stand." },
      { title: "Close to base", body: "Bronxville is a few miles from our Yonkers base, so slots are often flexible." },
    ],
    faqs: [
      { q: "Is there a travel fee in Bronxville?", a: "No. Bronxville is inside our core zone, so travel is free." },
      { q: "Can you service two cars at one Bronxville address?", a: "Yes. Book both and we do them in the same visit." },
    ],
    metaDescription: "Mobile oil change in Bronxville, NY for BMW, Mercedes, Audi, VW and Porsche. Free travel, free waterless wash.",
  },

  Rye: {
    intro: [
      "Rye is on the Long Island Sound, with a downtown near the train station and quiet residential streets leading toward the water. A mobile service saves the drive to a shop and the wait there.",
      "We service Euro cars across Rye, and we can combine a visit with neighbors in Rye Brook, Port Chester or Harrison.",
    ],
    areas: ["Downtown Rye", "Milton", "Greenhaven"],
    access: [
      { title: "Seaside driveways", body: "Many homes near the water have private driveways. We work there on level ground." },
      { title: "Afternoon route", body: "Rye is on our afternoon route, so afternoon slots are the most available." },
      { title: "Free travel", body: "Rye is inside our core zone, so there is no travel fee." },
    ],
    faqs: [
      { q: "Is there a travel fee in Rye?", a: "No. Rye is inside our core zone, so travel is free." },
      { q: "Can neighbors book on the same day?", a: "Yes. If two neighbors book on the same afternoon, the route is shorter, and we are happy to schedule them together." },
    ],
    metaDescription: "Mobile oil change in Rye, NY for BMW, Mercedes, Audi, VW and Porsche. We come to your driveway near the Sound.",
  },

  "Mount Vernon": {
    intro: [
      "Mount Vernon is just north of the Bronx, with dense streets, many apartment buildings and driveways in the residential parts. A mobile service avoids the time lost sitting in a waiting room.",
      "We service Euro cars across the city and Sprinter vans for local businesses, and can handle several vehicles in one visit.",
    ],
    areas: ["Chester Hill", "Fleetwood", "Downtown Mount Vernon"],
    access: [
      { title: "Street parking", body: "Many streets are parking-limited. If you park on the street, tell us where, so we can plan the spot." },
      { title: "Apartment lots", body: "A private lot you have permission to use works. Check with your building if the lot is shared." },
      { title: "Close to base", body: "Mount Vernon is close to Yonkers, so travel is free." },
    ],
    faqs: [
      { q: "Is travel free in Mount Vernon?", a: "Yes. Mount Vernon is inside our core zone, so there is no travel fee." },
      { q: "Do you service cars parked on the street?", a: "Often yes. We need a legal spot, a flat surface and a bit of space around the car. Tell us where you park when you book." },
    ],
    metaDescription: "Mobile oil change in Mount Vernon, NY for BMW, Mercedes, Audi, VW and Porsche. Free travel, free wash at your door.",
  },

  Tarrytown: {
    intro: [
      "Tarrytown sits on the Hudson, with a walkable Main Street and homes on the hills above Broadway. Those hills are exactly why a mobile oil change helps: no steep drive to a shop.",
      "We cover Tarrytown and the neighbors in Sleepy Hollow and Irvington on the same midday route.",
    ],
    areas: ["Main Street area", "Hudson waterfront", "Hillside neighborhoods"],
    access: [
      { title: "Steep streets", body: "Hills are common in Tarrytown. We need level ground, so tell us about the slope and we will find a flat spot." },
      { title: "Midday route", body: "Tarrytown is on our midday route, so late morning to early afternoon is the best time." },
      { title: "Visiting a station lot", body: "If you park at the Metro-North station, check the lot rules first. Home or work is simpler." },
    ],
    faqs: [
      { q: "Do you also cover Sleepy Hollow and Irvington?", a: "Yes. They are on the same midday route, so booking together is easy." },
      { q: "Is there a travel fee in Tarrytown?", a: "No. Tarrytown is in our core zone, so travel is free." },
    ],
    metaDescription: "Mobile oil change in Tarrytown, NY for BMW, Mercedes, Audi, VW and Porsche. We come to your hilltop driveway. Free wash.",
  },

  Larchmont: {
    intro: [
      "Larchmont is a small village on the Sound with a walkable center, a Metro-North station and many homes with their own driveways. Most drivers here would rather not lose half a day at a shop, so we bring the oil change to the house.",
      "We service BMW, Mercedes, Audi, VW and Porsche, and can pair a visit with neighbors in Mamaroneck or Pelham on the same afternoon route.",
    ],
    areas: ["Larchmont Village", "Larchmont Gardens", "Larchmont Manor"],
    access: [
      { title: "Driveways and garages", body: "A driveway or a garage both work. We need a flat spot with room to work around the car." },
      { title: "Village streets", body: "Streets near the village center can be tight. Tell us where you park and we will plan around it." },
      { title: "Afternoon route", body: "Larchmont is on our afternoon route, so afternoon slots are the easiest to get." },
    ],
    faqs: [
      { q: "Can neighbors in Larchmont book together?", a: "Yes. If two neighbors book the same afternoon, we can schedule them back to back." },
      { q: "Do you also cover Mamaroneck from Larchmont?", a: "Yes. Mamaroneck is next door on the same afternoon route." },
    ],
    metaDescription: "Mobile oil change in Larchmont, NY for BMW, Mercedes, Audi, VW and Porsche. We come to your driveway. Free wash.",
  },

  Mamaroneck: {
    intro: [
      "Mamaroneck runs from a busy downtown by the train station out to the harbor and Orienta. Between commuters and boat owners, plenty of people have no free weekday, so a mobile oil change at home fits better than a shop visit.",
      "We service European cars across the village and town, including Sprinter vans for local businesses.",
    ],
    areas: ["Downtown Mamaroneck", "Orienta", "Harbor Island area"],
    access: [
      { title: "Near the harbor", body: "Streets near the water can be narrow, and some lots are shared. Tell us where the car will be and we will plan the spot." },
      { title: "Driveways and garages", body: "Both work. We need a flat spot with room to work around the car." },
      { title: "Afternoon route", body: "Mamaroneck is on our afternoon route, so afternoon slots are the most available." },
    ],
    faqs: [
      { q: "Do you service business vans in Mamaroneck?", a: "Yes, including Mercedes Sprinter diesel vans. Ask about booking several vehicles at one address." },
      { q: "Is Mamaroneck on the same route as Larchmont?", a: "Yes. Both are on our afternoon route, so we can often schedule neighbors together." },
    ],
    metaDescription: "Mobile oil change in Mamaroneck, NY for BMW, Mercedes, Audi, VW and Porsche. At your door, from downtown to Orienta.",
  },

  Harrison: {
    intro: [
      "Harrison is made up of several neighborhoods, from downtown near the Metro-North station to West Harrison and the lakeside streets around Silver Lake. It is spread out enough that a trip to a shop can take a real chunk of the day.",
      "We bring OEM-spec full-synthetic oil to your driveway or office lot, and we can cover neighbors in Rye, Purchase or Mamaroneck on the same route.",
    ],
    areas: ["Downtown Harrison", "West Harrison", "Silver Lake"],
    access: [
      { title: "Driveways and garages", body: "Most homes here have private parking. A driveway or a garage works if there is a flat spot and room around the car." },
      { title: "Office parks", body: "If you work at an office park, book a slot there. A private lot you have permission to use is fine." },
      { title: "Afternoon route", body: "Harrison is on our afternoon route, so afternoon slots are the easiest to get." },
    ],
    faqs: [
      { q: "Do you cover West Harrison?", a: "Yes. Every part of Harrison is in our service area. Enter your ZIP when you book to confirm the details." },
      { q: "Can you service cars at an office in Harrison?", a: "Yes, with permission to park there for about an hour. Book a slot during your work day." },
    ],
    metaDescription: "Mobile oil change in Harrison, NY for BMW, Mercedes, Audi, VW and Porsche. We come to your home or office. Free wash.",
  },

  Pelham: {
    intro: [
      "Pelham is a compact area with Pelham Manor, Pelham Heights and the village near the Metro-North station. Many streets are narrow and many drivers commute, so a mobile oil change at home saves a trip across town.",
      "We service BMW, Mercedes, Audi, VW and Porsche, and can pair a visit with neighbors in New Rochelle or Mount Vernon.",
    ],
    areas: ["Pelham Manor", "Pelham Heights", "Prospect Hill"],
    access: [
      { title: "Narrow streets", body: "Some Pelham streets are tight. Tell us where you park and we will plan where to stand." },
      { title: "Driveways and garages", body: "Both work. We need a flat spot with room to work around the car." },
      { title: "Afternoon route", body: "Pelham is on our afternoon route, so afternoon slots are the easiest to get." },
    ],
    faqs: [
      { q: "Do you cover both Pelham Manor and Pelham Heights?", a: "Yes. Everything in Pelham is in our service area." },
      { q: "Can you service a car parked on the street in Pelham?", a: "Often yes, if the spot is legal, flat and has some room around the car. Tell us where you park when you book." },
    ],
    metaDescription: "Mobile oil change in Pelham, NY for BMW, Mercedes, Audi, VW and Porsche. We come to Pelham Manor, Heights and more.",
  },

  Eastchester: {
    intro: [
      "Eastchester sits next to Bronxville and Tuckahoe, with quiet residential streets and neighborhoods like Chester Heights and the Lake Isle area. A mobile oil change fits well in a place where most cars are parked at home during the day.",
      "We service European cars in all parts of Eastchester and can pair a visit with neighbors in Bronxville or Tuckahoe on the same morning route.",
    ],
    areas: ["Chester Heights", "Lake Isle area", "Eastchester village"],
    access: [
      { title: "Driveways and garages", body: "Most homes have private parking. A driveway or a garage works if there is a flat spot and room around the car." },
      { title: "Apartment lots", body: "A private lot you have permission to use works. Check with your building if the lot is shared." },
      { title: "Morning route", body: "Eastchester is on our morning route, so early slots are common." },
    ],
    faqs: [
      { q: "Can I book Eastchester and my Bronxville neighbor together?", a: "Yes. Both are on our morning route, so we can often schedule neighbors back to back." },
      { q: "Do you cover Tuckahoe from Eastchester?", a: "Yes. Tuckahoe is next door on the same morning route." },
    ],
    metaDescription: "Mobile oil change in Eastchester, NY for BMW, Mercedes, Audi, VW and Porsche. We come to your driveway. Free wash.",
  },

  "Hastings-on-Hudson": {
    intro: [
      "Hastings-on-Hudson is a river village built on a steep hillside, with a Metro-North station by the water. Steep streets and a downtown with limited parking are two good reasons to have the oil change done at your door.",
      "We service BMW, Mercedes, Audi, VW and Porsche, and can pair a visit with neighbors in Dobbs Ferry or Yonkers.",
    ],
    areas: ["Downtown Hastings", "Hudson waterfront", "Warburton Avenue area"],
    access: [
      { title: "Steep driveways", body: "Hills are common here. We need level ground, so tell us about the slope and we will find a flat spot nearby." },
      { title: "Limited parking", body: "Parking near the village center can be tight. A private driveway or garage is the easiest place for us to work." },
      { title: "Morning route", body: "Hastings is on our morning route, so early slots are common." },
    ],
    faqs: [
      { q: "My driveway is steep. Can you still do the oil change?", a: "Usually yes. We need a flat spot to work, such as a level part of the driveway or a spot nearby. Tell us when you book." },
      { q: "Do you also cover Dobbs Ferry from Hastings?", a: "Yes. Dobbs Ferry is the next river town north, on our midday route." },
    ],
    metaDescription: "Mobile oil change in Hastings-on-Hudson, NY for BMW, Mercedes, Audi, VW and Porsche. We come to your hillside driveway.",
  },

  "Dobbs Ferry": {
    intro: [
      "Dobbs Ferry is a river town with a walkable Main Street, a Metro-North station by the Hudson and homes up on the hills. A mobile oil change saves you the climb and the trip to a shop.",
      "We service European cars in Dobbs Ferry and can pair a visit with neighbors in Hastings-on-Hudson, Ardsley or Irvington.",
    ],
    areas: ["Main Street area", "Hudson waterfront", "Ashford Avenue area"],
    access: [
      { title: "Hills and slopes", body: "Many streets slope. We need level ground, so tell us about your driveway and we will find a flat spot." },
      { title: "Village parking", body: "Parking near Main Street can be limited. A private driveway or lot is the easiest place for us to work." },
      { title: "Midday route", body: "Dobbs Ferry is on our midday route, so late morning to early afternoon is the best time." },
    ],
    faqs: [
      { q: "Do you cover Ardsley and Irvington near Dobbs Ferry?", a: "Yes. They are on the same midday route, so booking together is easy." },
      { q: "Can you service a car parked at my office in Dobbs Ferry?", a: "Yes, with permission to park there for about an hour. Book a slot during your work day." },
    ],
    metaDescription: "Mobile oil change in Dobbs Ferry, NY for BMW, Mercedes, Audi, VW and Porsche. We come to your door. Free waterless wash.",
  },

  Irvington: {
    intro: [
      "Irvington is a small Hudson River village with a Main Street that slopes down to the Metro-North station and the water. With hills and limited village parking, a mobile oil change at your own driveway is the easy way to do it.",
      "We service BMW, Mercedes, Audi, VW and Porsche in Irvington and can pair a visit with neighbors in Tarrytown or Dobbs Ferry.",
    ],
    areas: ["Main Street area", "Hudson waterfront", "Station Road area"],
    access: [
      { title: "Sloped streets", body: "Streets near the river are steep in places. We need level ground, so tell us about the slope and we will find a flat spot." },
      { title: "Driveways and garages", body: "Both work. We need a flat spot with room to work around the car." },
      { title: "Midday route", body: "Irvington is on our midday route, so late morning to early afternoon is the best time." },
    ],
    faqs: [
      { q: "Do you also cover Tarrytown from Irvington?", a: "Yes. Tarrytown is next door on the same midday route." },
      { q: "Can neighbors in Irvington book together?", a: "Yes. If two neighbors book the same midday window, we can schedule them back to back." },
    ],
    metaDescription: "Mobile oil change in Irvington, NY for BMW, Mercedes, Audi, VW and Porsche. We come to your door. Free waterless wash.",
  },
};
