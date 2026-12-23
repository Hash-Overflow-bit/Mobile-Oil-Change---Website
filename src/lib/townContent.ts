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
};
