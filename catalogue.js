/* ==========================================================================
   CATALOGUE  -  every label in the museum lives in this file.
   Edit the text, save, refresh the page. Keep the quote marks and commas.
   One block { ... } per object, in the order they get catalogue numbers 1, 2, 3...

   n           official object name (shown in the info panel and map)
   iry, itilt optional start pose in the close-up view (turn about the face, then tip toward the camera)
   s           optional short name for the brass-edged plaque and hover tip (falls back to n)
   sub         optional gold subtitle above the description
   per         period            mat   material
   f           discovery: where / when found
   cond        optional condition line (the row hides if you leave it out)
   d           description: a list of paragraphs, each in quotes, separated by commas
   video       optional link; shows a "Watch the discovery video" button
   photos      YOUR photos of the find (shown large, under the details)
   gal         reference images from elsewhere; always give each a credit
                 { "src": "file.jpg", "cap": "caption", "credit": "who made it" }
   model       path to the 3D scan, e.g. "ox-shoe.glb"
   modelHi     optional full-detail scan; loaded only when someone opens the close-up
   placeholder only for objects with no scan yet (names of stand-in shapes in museum.js)
   inches      real length of the object's LONGEST edge; the scan is scaled to match
   native      1 = scan is already correctly sized (used by the hubcap); leave out for new scans
   exp         brightness of the scan under the lights (about 0.4 - 0.6; lower = darker)
   x           left/right position on the display shelf (-2 far left ... 2 far right)
   ry          small turn about the vertical axis, in radians (0 = square on)
   back        1 = on the raised back shelf
   lift        optional height of a back-shelf object above the floor (default 0.45);
               with back:1 it hangs the object on the back wall at that height
   z           depth of a floor object (default 0.5; smaller = further back, 0.15 = front row)
   tray        1 = put it on the small-relics tray at the front; x and z are set automatically,
               in catalogue order, so leave x/z out. Clicking the tray brings the tray up close.
   tilt        lean the object about the left/right axis, in radians (negative lays a flat object
               face up toward the viewer; about -0.9 is typical for flat items)
   pdx, pdy    optional nudge of the nameplate (left/right, up/down) if it overlaps the object
   real        optional: the object's true measured length, for your records (the page ignores it)
   flat        for objects with no usable 3D scan: a list of cleaned cutout images that replace the 3D
               model in the close-up. Each: { "src": "file.webp", "tag": "Front", "cap": "...", "credit": "..." }
   photos      in photos, "full": 1 shows the whole uncropped photo when clicked (use for as-found photos)
   ========================================================================== */
window.CATALOGUE = [
 {
  "n": "1972 Massachusetts Motorcycle License Plate",
  "s": "Motorcycle Plate",
  "sub": "A Plate That Outlasted Its Motorcycle",
  "per": "Late 20th century, 1972",
  "yrs": [1972, 1972],
  "mat": "Painted sheet metal, probably aluminum; embossed characters",
  "f": "Brookline, Massachusetts · Found March 18, 2026",
  "d": [
   "Issued by the Commonwealth of Massachusetts in 1972, this motorcycle registration plate carries raised red characters on a light background. The stacked W and X prefix, with an X as its second letter, fits the state's motorcycle series, while \"MASS 72\" marks the year of issue. Its embossed construction and four mounting slots reflect a practical design, and the red lettering remains clearly visible beneath the weathered finish.",
   "Found in the woods of Brookline, the plate is a small reminder of a time when motorcycles were becoming an increasingly familiar part of American life. In 1972, Massachusetts issued plates in a red-and-white design, with the registration number and year embossed on the plate itself. Once fastened to a motorcycle on the roads of the Commonwealth, this plate has outlasted the vehicle it identified."
  ],
  "gal": [
   {
    "src": "plate-ref-1.webp",
    "cap": "Honda advertisement, “What’s your pleasure?”, showing the company’s 1972 Trail, Motosport, Super Sport and Scrambler motorcycles",
    "credit": "Yamaha Mini Parts (eBay)"
   },
   {
    "src": "plate-ref-2.webp",
    "cap": "Honda’s “Your move. 1972.” poster, illustrating its full motorcycle lineup for the year",
    "credit": "Yamaha Mini Parts (eBay)"
   },
   {
    "src": "plate-ref-3.webp",
    "cap": "A 1972 Honda CB450",
    "credit": "Ionic Motorbike Auctions"
   },
   {
    "src": "plate-ref-4.webp",
    "cap": "A 1972 Honda SL350 Motosport",
    "credit": "Motorcycle Classics"
   },
   {
    "src": "plate-ref-5.webp",
    "cap": "A 1972 Honda CB350 Four",
    "credit": "Throttlestop"
   }
  ],
  "placeholder": "frame",
  "flat": [
   {
    "src": "plate-cleaned-front.webp",
    "tag": "Front",
    "cap": "The cleaned plate, front face, showing the raised red characters",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "plate-cleaned-back.webp",
    "tag": "Back",
    "cap": "The cleaned plate, reverse face, showing the embossed characters from behind",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "plate.glb",
  "inches": 7,
  "exp": 0.4,
  "x": -2.9,
  "lift": 0.85,
  "ry": 0.18,
  "tilt": -0.12,
  "back": 1,
  "photos": [
   {
    "src": "plate-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The plate as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "sortSize": 4.17
 },
 {
  "n": "Ox Shoe",
  "sub": "An Iron Footprint from Wellesley's Farming Past",
  "per": "19th century, c. 1800–1860",
  "yrs": [1800, 1860],
  "mat": "Wrought iron, probably; heavily corroded",
  "f": "Wellesley, Massachusetts (then West Needham) · Found November 12, 2026",
  "d": [
   "Found just off a trail in what is now woodland, this heavily corroded ox shoe offers a glimpse of Wellesley's agricultural past. Before the landscape became familiar as today's patchwork of neighborhoods and forests, much of the area was working farmland. Oxen were indispensable to New England farmers, hauling timber, moving heavy loads, and dragging stones cleared from fields to build the stone walls that still cross the countryside.",
   "The shoe's deeply pitted surface and patches of surviving iron corrosion reflect its long burial in the ground. Cleaning has revealed more of its original shape and the features by which it was fitted to an ox's cloven hoof. It is a small but tangible reminder of the animals, labor, and everyday work that helped shape the landscape around us."
  ],
  "video": "https://youtube.com/shorts/YiCC6mjXuG8",
  "photos": [
   {
    "src": "ox-shoe-clean-1.jpg",
    "before": "ox-shoe-found-1.jpg",
    "tag": "Before / after",
    "cap": "The front face, as found and after cleaning. Drag to compare",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "ox-shoe-clean-2.jpg",
    "before": "ox-shoe-found-2.jpg",
    "tag": "Before / after",
    "cap": "The reverse face, as found and after cleaning, showing the raised rim and curved profile. Drag to compare",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "ox-shoe-ref-1.jpg",
    "cap": "Painting of an ox held in a shoeing frame while a farrier works on its hooves",
    "credit": "The Living Rock Studios"
   },
   {
    "src": "ox-shoe-ref-2.jpg",
    "cap": "Corroded iron ox shoes, photographed with a centimeter scale",
    "credit": "National Museum of the American Indian"
   },
   {
    "src": "ox-shoe-ref-3.jpg",
    "cap": "A matched pair of ox shoes, one made for each side of the cloven hoof",
    "credit": "McClung Museum of Natural History & Culture"
   },
   {
    "src": "ox-shoe-ref-4.jpg",
    "cap": "Ox shoes being nailed onto a hoof",
    "credit": "Well Looka Here with Carmen Legge"
   },
   {
    "src": "ox-shoe-ref-5.jpg",
    "cap": "A pair of ox shoes mounted on a board beside a typed museum note",
    "credit": "The Portal to Texas History"
   }
  ],
  "model": "ox-shoe.glb",
  "modelHi": "ox-shoe-hi.glb",
  "inches": 4.5,
  "exp": 0.42,
  "ry": 0,
   "tilt": 0.4,
  "sortSize": 3.15
 },
 {
  "n": "Disston & Sons Handsaw Blade",
  "s": "Handsaw Blade",
  "sub": "A Rusted Blade with a Philadelphia Pedigree",
  "per": "Late 19th century, c. 1871–1875",
  "yrs": [1871, 1875],
  "mfr": "H. Disston & Sons, Philadelphia, Pennsylvania",
  "mat": "Steel, probably crucible steel, which Disston made at its Philadelphia works",
  "f": "Wellesley, Massachusetts · Found October 27, 2026",
  "d": [
   "This heavily worn blade belonged to a handsaw made by H. Disston & Sons, one of America's leading sawmakers. Its medallion and brass screws identify it as a product of approximately 1871 to 1875, when the Philadelphia firm was expanding under the Disston family. The blade was filed with about five points per inch in a coarse rip pattern, designed for cutting along the grain of wood.",
   "Found in the woods of Wellesley, near the former Boulder Brook Farm, this blade may have spent its final working years doing demanding jobs around the area's agricultural properties. Its rounded tip suggests it was altered or repaired during its working life. The handle is gone and the steel has surrendered to decades in the soil, leaving behind a reminder of the tools that helped build and maintain an earlier rural landscape."
  ],
  "video": "https://youtube.com/shorts/W1z50gZKJa8",
  "photos": [
   {
    "src": "disston-saw-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The blade fresh from the ground, before cleaning",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "disston-saw-ref-1.webp",
    "cap": "An aerial view of the Disston saw works in Philadelphia",
    "credit": "Tacony Historical Society"
   },
   {
    "src": "disston-saw-ref-2.webp",
    "cap": "Henry Disston (1819–1878), founder of the company",
    "credit": "Disstonian Institute"
   },
   {
    "src": "disston-saw-ref-3.webp",
    "cap": "Later Disston medallions, from 1878 to 1888, shown for comparison",
    "credit": "Disstonian Institute"
   },
   {
    "src": "disston-saw-ref-4.webp",
    "cap": "A complete Disston No. 7 handsaw from the early 1870s, with its wooden handle and brass hardware",
    "credit": "Disstonian Institute"
   }
  ],
  "flat": [
   {
    "src": "disston-saw-cleaned-front.webp",
    "tag": "Front",
    "cap": "The medallion side, with its brass medallion and three screws near the handle end",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "disston-saw-cleaned-medallion.webp",
    "tag": "Medallion",
    "cap": "A close view of the medallion side, showing the H. Disston & Sons medallion and the heads of the screws",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "placeholder": "frame",
  "model": "disston-saw.glb",
  "real": 18,
  "inches": 18,
  "exp": 0.45,
  "x": 2.0,
  "back": 1,
  "lift": 1.05,
  "pdy": 0.36,
  "sortSize": 7.59
 },
 {
  "n": "Ford Model T Front Hubcap",
  "s": "Hubcap",
  "sub": "A Little Brass Cap That Still Held Its Grease",
  "per": "Early 20th century, c. 1912–1916",
  "yrs": [1912, 1916],
  "mfr": "Ford Motor Company, Detroit, Michigan",
  "mat": "Brass, probably; stamped lettering and worn finish",
  "f": "Weston, Massachusetts · Found June 3, 2025",
  "d": [
   "Bearing the familiar Ford script and the words \"Made in U.S.A.,\" this hubcap is characteristic of the early Model T era, in a style introduced around 1912. Screwed onto the wheel hub, it kept dirt out and grease in, and when discovered it still held its old grease, a remarkable trace of its original purpose. Cleaning has since revealed the stamped lettering and worn surface beneath.",
   "Found in a small Weston park, the hubcap recalls a period when the automobile was beginning to reshape American life. Introduced in 1908, the Model T brought motoring within reach of a growing public. Weston recorded its first automobile in 1900, and in the decades that followed the car helped transform the town from a rural, estate community into the suburb we recognize today."
  ],
  "video": "https://youtube.com/shorts/7ABuh7Qv67s",
  "photos": [
   {
    "src": "hubcap-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The hubcap fresh from the ground, with the Ford script still under the dirt",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "hubcap-cleaned.webp",
    "tag": "Cleaned",
    "cap": "The cap after cleaning, showing the stamped Ford script and “Made in U.S.A.”",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "hubcap-ref-1.jpg",
    "cap": "A Model T wheel hub fitted with a polished Ford hub cap",
    "credit": "Model T Ford Fix"
   },
   {
    "src": "hubcap-ref-2.jpg",
    "cap": "Four polished Model T hub caps bearing the Ford script",
    "credit": "Iron Trap Garage"
   },
   {
    "src": "hubcap-ref-3.jpg",
    "cap": "Illustrated parts plate of Model T wheels and hardware, including a Ford hub cap",
    "credit": "Model T Ford Fix"
   },
   {
    "src": "hubcap-ref-4.jpg",
    "cap": "A Model T touring car with a brass radiator",
    "credit": "Classic Auto Mall"
   },
   {
    "src": "hubcap-ref-5.jpg",
    "cap": "A period Ford brochure showing the Touring, Fordor Sedan, Runabout and Coupe",
    "credit": "MotorCities"
   }
  ],
  "model": "model-t-hubcap.glb",
  "modelHi": "model-t-hubcap-hi.glb",
  "native": 1,
  "exp": 0.45,
  "ry": 0,
  "sortSize": 2.75
 },
 {
  "n": "Traveling Teller Coin Bank",
  "sub": "A Savings Habit Kept Under a Local Bank's Name",
  "per": "Early 20th century, c. 1920s–1930s",
  "yrs": [1920, 1939],
  "mat": "Chrome-plated brass, probably",
  "mfr": "Earl Service for Banks, Melrose, Massachusetts",
  "f": "Wellesley, Massachusetts · Found January 23, 2026",
  "gal": [
   {
    "src": "bank-ref-1.jpg",
    "cap": "342 Washington Street, built in 1928 for the Wellesley Trust Company and designed by Benjamin Proctor Jr., shown here in 1974 with its Norfolk County Trust Company signage",
    "credit": "Wellesley Historical Society Photograph Collection, photograph by B. Bucknam"
   },
   {
    "src": "bank-ref-2.webp",
    "cap": "The Townsman, November 9, 1928: \"Trust Company's New Quarters Ready Dec. First,\" with the new building's vault reinforcement under construction",
    "credit": "The Townsman, Wellesley, Mass., November 9, 1928"
   }
  ],
  "d": [
   "Bearing the name of the Wellesley Trust Company, this registering coin bank was manufactured by Earl Service for Banks of Melrose, Massachusetts. Separate compartments for different coin denominations and graduated markings let the owner calculate the accumulated value. Patented by Donald F. Earl in 1929, it reflects an era when banks encouraged personal saving through practical, institution-branded devices.",
   "Found near a pond in Wellesley, this small object recalls the history of local banking. Established in 1923, the Wellesley Trust Company operated from the DeFazio Block before moving into its purpose-built building at Washington Street and Abbott Road in 1928. It served the community for four decades before consolidating with Norfolk County Trust Company in 1963, and this bank preserves a tangible connection to that once-independent institution."
  ],
  "photos": [
   {
    "src": "bank-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The bank's lid plate as found, still crusted with frost and soil",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "bank-cleaned-side.webp",
    "tag": "Cleaned · side",
    "cap": "The cleaned bank from the side, showing the coin slots and graduated scales for quarters, dimes, nickels and halves",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "bank-cleaned-top.webp",
    "tag": "Cleaned · top",
    "cap": "The cleaned lid plate, reading Wellesley Trust Company, Wellesley Hills, Mass.",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "bank-cleaned-open.webp",
    "tag": "Cleaned · opened",
    "cap": "The bank opened, with its base lifted off to show the coin tubes inside",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "video": "https://www.youtube.com/shorts/R7ED36yA2T0",
  "model": "bank.glb",
  "modelHi": "bank-hi.glb",
  "inches": 3.5,
  "exp": 0.3,
  "ry": 0,
  "s": "Coin Bank",
  "sortSize": 2.6
 },
 {
  "n": "General Electric Novalux Series Transformer Plate",
  "s": "Transformer Plate",
  "sub": "A Nameplate from When Streetlights Were New",
  "per": "Early 20th century, c. 1920–1935",
  "yrs": [1920, 1935],
  "mfr": "General Electric Company, Schenectady, New York",
  "mat": "Brass, probably",
  "f": "Wellesley, Massachusetts · Found July 5, 2026",
  "d": [
   "This identification plate belonged to a General Electric Novalux series transformer, equipment used in early ornamental street-lighting systems. In the early twentieth century, many municipal streetlights ran on high-voltage series circuits, which required transformers to isolate each fixture and adapt the current for its lamp. The plate records a 10,500-volt series circuit and a lamp rated at 6,000 to 10,000 lumens.",
   "Discovered along Wellesley's Crosstown Trail, the plate has an interesting local connection. Ornamental lantern-style streetlights are documented along Washington Street near the Charles River as early as 1929, during the era this equipment was made. Wellesley's surviving tradition of decorative street lighting offers a reminder of this transformation in everyday infrastructure. Though only a small identification plate remains, it represents the electrical engineering behind the illuminated streets of an earlier generation."
  ],
  "video": "https://www.youtube.com/shorts/0vokocM8zBU",
  "photos": [
   {
    "src": "transformer-found-dry.jpg",
    "tag": "As found · dry",
    "full": 1,
    "cap": "The plate fresh from the ground while still dry, its lettering barely legible",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "transformer-found-wet.jpg",
    "tag": "As found · wet",
    "full": 1,
    "cap": "The same plate once wet, revealing the lettering and the General Electric monogram",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "transformer-ref-1.webp",
    "cap": "General Electric catalogue page showing Form 12 Novalux ornamental street-lighting units",
    "credit": "Lighting Gallery"
   },
   {
    "src": "transformer-ref-2.webp",
    "cap": "General Electric catalogue page describing the Form 23A Novalux lantern unit",
    "credit": "Lighting Gallery"
   },
   {
    "src": "transformer-ref-3.webp",
    "cap": "A restored vintage ornamental street lantern with textured glass panels",
    "credit": "Bird Studio Inc. (Instagram)"
   },
   {
    "src": "transformer-ref-4.webp",
    "cap": "Two vintage ornamental street lanterns, one retaining its original green patina",
    "credit": "Bird Studio Inc. (Instagram)"
   },
   {
    "src": "transformer-ref-5.webp",
    "cap": "Novalux lamps along Washington Street (Route 16) in Wellesley",
    "credit": "Google Maps"
   }
  ],
  "flat": [
   {
    "src": "transformer-cleaned-front.webp",
    "tag": "Front",
    "cap": "The cleaned plate, front face, reading Novalux Series Transformer and General Electric Co.",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "transformer-cleaned-back.webp",
    "tag": "Back",
    "cap": "The cleaned plate, reverse face",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "placeholder": "frame",
  "model": "transformer-plate.glb",
  "inches": 3,
  "exp": 0.45,
  "ry": 0,
  "tilt": -0.9,
  "type": "plate",
  "sortSize": 1.9
 },
 {
  "n": "Colonial Shoe Buckle Frame",
  "s": "Shoe Buckle",
  "sub": "A Colonial Fashion Statement from the Woods of Newton",
  "per": "Mid to late 18th century, c. 1750–1800",
  "yrs": [1750, 1800],
  "mat": "Copper alloy, probably brass; iron or steel fittings missing",
  "f": "Newton, Massachusetts · Found March 16, 2025",
  "d": [
   "Recovered from the woods of Newton, this curved metal frame once formed the decorative centerpiece of an eighteenth-century shoe buckle. Long before sewn-in laces became commonplace, detachable buckles secured the leather straps, or latchets, of everyday footwear. Worn by men, women, and children, they were both practical fasteners and expressions of personal fashion, ranging from simple everyday fittings to elaborate displays of wealth and status.",
   "The surviving frame is copper alloy, probably brass, and its central fastening assembly is missing. This mechanism, the chape, included iron or steel parts that held the tongue used to secure the shoe; only the frame and small attachment points remain. The buckle recalls a time when Newton was a collection of colonial villages and farms, and an ordinary article of dress was also an expression of style."
  ],
  "photos": [
   {
    "src": "buckle-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The buckle frame as found, held up at the dig site",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "buckle-ref-1.jpg",
    "cap": "Diagram naming the parts of a shoe buckle: frame, chape, pin, tongue and spike",
    "credit": "Cloverfields Preservation Foundation"
   },
   {
    "src": "buckle-ref-2.jpg",
    "cap": "A recovered rectangular shoe buckle retaining its chape, tongue and spikes",
    "credit": "RelicRiley"
   },
   {
    "src": "buckle-ref-3.jpg",
    "cap": "A rectangular buckle with engraved decoration and its fastening intact, shown with two smaller recovered buckles",
    "credit": "ArchaicAxolotl"
   },
   {
    "src": "buckle-ref-4.jpg",
    "cap": "A recovered buckle with a patterned border and surviving fastening parts",
    "credit": "Garrett Metal Detectors"
   },
   {
    "src": "buckle-ref-5.jpg",
    "cap": "Leather shoes of the period style fitted with decorative buckles",
    "credit": "Crazy Crow"
   }
  ],
  "placeholder": "frame",
  "flat": [
   {
    "src": "buckle-cleaned-front.webp",
    "tag": "Front",
    "cap": "The cleaned buckle frame, front face, showing the molded scrollwork",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "buckle-cleaned-back.webp",
    "tag": "Back",
    "cap": "The cleaned buckle frame, reverse face, showing the tooled finish",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "buckle.glb",
  "inches": 1.75,
  "exp": 0.22,
  "ry": 0.2,
  "tilt": 1,
  "type": "other",
  "sortSize": 1.25
 },
 {
  "n": "Leigh Chemist Milk Glass Jar Lid",
  "s": "Jar Lid",
  "sub": "A Glimpse into an Earlier Generation's Beauty Routine",
  "per": "Early 20th century, c. 1920s–1940s",
  "yrs": [1920, 1949],
  "mfr": "Leigh Chemist, New York",
  "mat": "Tinplate, probably (tin-coated steel)",
  "f": "Weston, Massachusetts · Found November 25, 2026",
  "d": [
   "This embossed lid belonged to a milk glass cosmetic jar made for Leigh Chemist, a New York perfumer and toiletries company. Incorporated in 1915, the firm later operated a Fifth Avenue store, and its products included preparations for everyday skincare and grooming, likely including cold cream or vanishing cream, staples of early twentieth-century beauty routines. The lid still carries the company's name and flourished script logo.",
   "Discovered beneath rocks in the woods of Weston, the lid preserves the company's identity long after the original jar disappeared. Leigh was later acquired by the Shulton Company in the mid-1940s, becoming part of a larger toiletries business. Though a small and unassuming household remnant, it offers a glimpse into the personal care products, commercial brands, and daily rituals of an earlier generation."
  ],
  "video": "https://www.youtube.com/shorts/4C51Vhz1-oM",
  "photos": [
   {
    "src": "lid-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The lid fresh from the ground, before cleaning",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "lid-ref-1.webp",
    "cap": "A Leigh Chemist & Perfumer tin from New York, bearing the company's crest",
    "credit": "Luxechicago (eBay)"
   },
   {
    "src": "lid-ref-2.webp",
    "cap": "A Leigh Chemist, New York, milk glass jar with its embossed metal lid",
    "credit": "LlToyGame (Etsy)"
   }
  ],
  "flat": [
   {
    "src": "lid-cleaned-front.webp",
    "tag": "Front",
    "cap": "The cleaned lid, outer face, embossed with the Leigh Chemist, New York name",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "lid-cleaned-back.webp",
    "tag": "Back",
    "cap": "The cleaned lid, inner face, showing the embossing in reverse",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "placeholder": "frame",
  "model": "lid.glb",
  "inches": 2.25,
  "exp": 0.45,
  "ry": 0.1,
  "tilt": -0.9,
  "type": "container",
  "sortSize": 1.69
 },
 {
  "n": "Pond's Milk Glass Cosmetic Jar",
  "s": "Cream Jar",
  "sub": "A Milk Glass Jar That Kept Its Lid",
  "per": "Mid-20th century, c. 1940–1960",
  "yrs": [1940, 1960],
  "mfr": "Pond's Extract Company, New York, probably",
  "mat": "Opaque white milk glass; corroded metal lid of unconfirmed composition",
  "f": "Newton, Massachusetts · Found July 30, 2026",
  "video": "https://www.youtube.com/shorts/BCo-oH9icFs",
  "photos": [
   {
    "src": "ponds-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The jar as found in the woods, still dusted with soil and fallen-leaf debris",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "This small white milk-glass jar once held a Pond's face cream, part of a line that became a familiar sight on dressing tables and bathroom shelves. Cold Cream and Vanishing Cream were the best known, one made to cleanse the skin and lift away makeup, the other a light base for face powder. Their distinctive white jars made these everyday preparations recognizable in homes across America.",
   "Found in the woods of Newton, the jar recalls a time when personal grooming meant a collection of small, purpose-made glass containers. Raised letters spelling PONDS are still legible on its corroded metal lid. By the 1960s, plastic was increasingly replacing glass for cosmetic products, making a jar like this a small reminder of an earlier era."
  ],
  "placeholder": "jar",
  "row": 0,
  "inches": 1.75,
  "real": 1.75,
  "gal": [
   {
    "src": "ponds-ref-1.webp",
    "cap": "A 1950 Pond's Cold Cream advertisement, showing the white jar with its metal lid",
    "credit": "The Australian Women's Weekly"
   },
   {
    "src": "ponds-ref-2.webp",
    "cap": "A 1950 Pond's Vanishing Cream advertisement, pitching it as a powder base",
    "credit": "Internet Archive"
   },
   {
    "src": "ponds-ref-3.webp",
    "cap": "A second 1950 Pond's Cold Cream advertisement, with the jar beside the \"blush-cleanse\" routine",
    "credit": "Internet Archive"
   }
  ],
  "flat": [
   {
    "src": "ponds-cleaned-side.webp",
    "tag": "Side",
    "cap": "The cleaned jar, with its corroded metal lid still in place",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "ponds-cleaned-top.webp",
    "tag": "Lid",
    "cap": "The lid after cleaning, with the raised PONDS lettering",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "type": "container",
  "sortSize": 1.75
 },
 {
  "n": "Tootsietoy Toy Warship",
  "s": "Toy Warship",
  "sub": "A Pocket Navy from a Chicago Toymaker",
  "per": "Early to mid 20th century, c. 1930s–1940s",
  "yrs": [1930, 1949],
  "mfr": "Dowst Manufacturing Company (Tootsietoy), Chicago, Illinois",
  "mat": "Zinc alloy, probably; die-cast",
  "f": "Newton, Massachusetts · Found March 16, 2025",
  "photos": [
   {
    "src": "boat-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The warship as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "flat": [
   {
    "src": "boat-cleaned-side-red.webp",
    "tag": "Side",
    "cap": "The warship after cleaning, in side profile, with a bright fleck of red paint beside the funnel",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "boat-cleaned-side.webp",
    "tag": "Other side",
    "cap": "The opposite side, with traces of red paint on the funnel and bridge",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "boat-ref-1.webp",
    "cap": "A similar Tootsietoy warship, cleaned, with its gray paint and red details",
    "credit": "North East Treasure Hunters"
   },
   {
    "src": "boat-ref-2.webp",
    "cap": "The underside of a similar example, with the TOOTSIETOY name cast into the hull",
    "credit": "North East Treasure Hunters"
   },
   {
    "src": "boat-ref-3.webp",
    "cap": "The stern underside of a similar example, marked UNITED STATES OF AMERICA",
    "credit": "North East Treasure Hunters"
   }
  ],
  "d": [
   "This miniature warship was made by Tootsietoy, the American toy brand of Chicago's Dowst Manufacturing Company. Dowst began making small metal toys in the early twentieth century, and the Tootsietoy name was registered as a trademark in 1924, apparently after a granddaughter nicknamed \"Toots.\" By the 1930s the company was die-casting its toys in Zamak, a durable zinc alloy that allowed fine detail to be produced efficiently.",
   "During World War II, Dowst turned to military work, making grenade and mine detonators as well as belt and parachute buckles. Found in the woods of Newton, this six-inch ship has lost most of its finish, though flecks of red paint survive among the corroded fittings. Its exact class is uncertain, but it preserves a small piece of American toy-making and childhood history."
  ],
  "model": "boat-lite.glb",
  "modelHi": "boat.glb",
  "inches": 6,
  "exp": 0.5,
  "ry": 1.5708,
  "iry": 1.5708,
  "sortSize": 2.76
 },
 {
  "n": "Conestoga-Style Harness Bell",
  "s": "Harness Bell",
  "sub": "The Sound of an Earlier Rural Landscape",
  "per": "19th century, c. 1800–1900",
  "yrs": [1800, 1900],
  "mat": "Copper alloy, probably tombac; iron clapper missing",
  "f": "Middleborough, Massachusetts · Found November 4, 2025",
  "photos": [
   {
    "src": "bell-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The bell as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "video": "https://youtube.com/shorts/yEIQ5PHxqI8",
  "gal": [
   {
    "src": "bell-ref-1.webp",
    "cap": "Farmer John Shreiner and his Conestoga wagon with a team of horses, Lancaster County, Pennsylvania, c. 1910",
    "credit": "Uncharted Lancaster"
   },
   {
    "src": "bell-ref-2.webp",
    "cap": "A team of horses in harness beside a covered Conestoga-style wagon and a barn, in an undated historic photograph",
    "credit": "Uncharted Lancaster"
   },
   {
    "src": "bell-ref-3.webp",
    "cap": "A set of five harness bells on an iron frame, displayed with period harness and wagons; the partly visible tag appears to read A. Hersh, New Danville, late 1800s",
    "credit": "Uncharted Lancaster"
   },
   {
    "src": "bell-ref-4.webp",
    "cap": "A restored Conestoga wagon with its blue body, red running gear and canvas cover",
    "credit": "Uncharted Lancaster"
   }
  ],
  "d": [
   "Often called a Conestoga bell, this small harness bell was made for the harness of working horses. Bells of this type were commonly associated with freight-wagon teams, whose ringing announced an approaching wagon, though similar bells also hung on farm animals, so its exact use is uncertain. Its body appears to be tombac, a copper-zinc alloy, while the iron clapper that once produced its sound is missing, likely lost to corrosion.",
   "Found on an old farm property in Middleborough, Massachusetts, the bell recalls a time when horses were essential to agricultural and commercial life. Its association with Conestoga wagons also evokes the teamsters who drove them, and the expression \"I'll be there with bells on.\" Whether it accompanied a freight wagon or a local farm team, it represents the sounds and working animals of an earlier rural landscape."
  ],
  "flat": [
   {
    "src": "bell-cleaned-side.webp",
    "tag": "Side",
    "cap": "The bell from the side, showing the cast lug and the incised line above the lip",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "bell-cleaned-underside.webp",
    "tag": "Underside",
    "cap": "Looking up into the bell, where the iron clapper once hung",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "bell.glb",
  "inches": 1.85,
  "exp": 0.38,
  "placeholder": "bell",
  "ry": 0,
  "type": "other",
  "sortSize": 1.84
 },
 {
  "n": "Wilson No. 3 Wooden Golf Club Sole Plate",
  "s": "Golf Club Sole Plate",
  "sub": "The Sole of a Three-Wood, Stamped SALVAGE",
  "per": "Mid to late 20th century, c. 1950s–1970s",
  "yrs": [1950, 1979],
  "mfr": "Wilson Sporting Goods Co., Chicago, Illinois",
  "mat": "Brass, probably",
  "f": "Sherborn, Massachusetts · Found November 22, 2026",
  "d": [
   "This brass sole plate belonged to a Wilson No. 3 wooden golf club, traditionally known as a three-wood. Screwed to the underside of the wooden clubhead, the butterfly-shaped plate protected the wood from repeated contact with the ground. Wilson Sporting Goods was a leading American golf equipment manufacturer, producing wooden clubs with metal sole plates throughout the mid-twentieth century. The unusual \"SALVAGE\" stamp may have marked factory-rejected or discounted stock.",
   "Discovered along the aqueduct in Sherborn, the plate is a small remnant of an earlier sporting landscape. The meaning of its \"SALVAGE\" stamp remains uncertain. Wooden-headed clubs were once commonplace on American golf courses, before metal woods transformed the game. Though the wooden head and shaft have disappeared, this surviving piece preserves the manufacturer's name and a glimpse of the equipment used by an earlier generation of golfers."
  ],
  "video": "https://youtube.com/shorts/3_I6jNDmh-I",
  "photos": [
   {
    "src": "golf-plate-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The sole plate fresh from the ground, before cleaning",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "golf-plate-ref-1.webp",
    "cap": "Wilson 4300 woods, a No. 1 and a No. 3, with sole plates stamped in the same style",
    "credit": "PicClick"
   },
   {
    "src": "golf-plate-ref-2.webp",
    "cap": "The face of a vintage wooden club head, showing its grooved red insert",
    "credit": "North East Treasure Hunters (eBay)"
   },
   {
    "src": "golf-plate-ref-3.webp",
    "cap": "Wilson Nos. 5, 3 and 1 woods, their metal sole plates held on by four screws",
    "credit": "North East Treasure Hunters (eBay)"
   },
   {
    "src": "golf-plate-ref-4.webp",
    "cap": "A Wilson No. 3 wood with its four-screw sole plate, stamped with the Wilson name and club number",
    "credit": "Play It Again Sports"
   }
  ],
  "flat": [
   {
    "src": "golf-plate-cleaned-front.webp",
    "tag": "Front",
    "cap": "The sole plate's stamped face, with the Wilson name, a number, the club number 3 and the word SALVAGE",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "golf-plate-cleaned-back.webp",
    "tag": "Back",
    "cap": "The reverse face, plain apart from a patch of corrosion",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "placeholder": "frame",
  "model": "golf-plate.glb",
  "real": 2.5,
  "inches": 2.62,
  "exp": 0.45,
  "ry": 0.1,
  "tilt": -0.9,
  "type": "plate",
  "sortSize": 1.87
 },
 {
  "n": "Eley Brothers 12-Bore Pinfire Shotgun Cartridge",
  "s": "Shotgun Shell",
  "sub": "A Pin-Fired Shotshell from Victorian London",
  "per": "Mid to late 19th century, c. 1860–1874",
  "yrs": [1860, 1874],
  "mfr": "Eley Brothers, London, England",
  "mat": "Brass head, probably; paper body missing",
  "f": "Wellesley, Massachusetts · Found May 5, 2026",
  "d": [
   "This 12-bore pinfire shotgun cartridge was manufactured by Eley Brothers, one of Britain's leading ammunition makers. Pinfire cartridges were an important advance in firearms technology, allowing hunters to load self-contained ammunition into breech-loading shotguns. Eley was making pinfire shotshells by 1860, and this example's ELEY BROS LONDON head stamp is consistent with cartridges made between 1860 and 1874, before the firm became a limited company.",
   "Found in the woods of Wellesley, this early cartridge offers a glimpse into the area's sporting past. Shotgun cartridge remains turn up throughout Greater Boston's former hunting grounds, but most are far more recent. This pinfire example belongs to an earlier generation of ammunition, predating the widespread adoption of modern centerfire cartridges. Unlike modern cartridges, a projecting metal pin was struck by the firearm's hammer to ignite the internal percussion cap."
  ],
  "video": "https://www.youtube.com/shorts/R7EzYCW7DOI",
  "photos": [
   {
    "src": "cartridge-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The cartridge fresh from the ground, before cleaning",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "cartridge-ref-1.webp",
    "cap": "Intact pinfire shotgun cartridges, showing the brass heads, projecting pins and paper cases",
    "credit": "Horse Soldier"
   },
   {
    "src": "cartridge-ref-2.webp",
    "cap": "A pinfire cartridge seated in the breech of a double-barreled shotgun, its pin projecting upward",
    "credit": "HL Publishing"
   },
   {
    "src": "cartridge-ref-3.webp",
    "cap": "A pinfire shotgun displayed with period cartridges, a cartridge box and a reloading tool",
    "credit": "Aaron Newcomer"
   },
   {
    "src": "cartridge-ref-4.webp",
    "cap": "A box of Eley Bros. gas-tight pin-fire cartridge cases, London, with cases beside it",
    "credit": "Aaron Newcomer"
   },
   {
    "src": "cartridge-ref-5.webp",
    "cap": "A 16-gauge Eley Bros., London pinfire head, stamped in the same style as this 12-bore",
    "credit": "Aaron Newcomer"
   }
  ],
  "flat": [
   {
    "src": "cartridge-cleaned-front.webp",
    "tag": "Head",
    "cap": "The cartridge head, stamped ELEY BROS LONDON around the gauge number 12",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "cartridge-cleaned-inside.webp",
    "tag": "Interior",
    "cap": "The open end, showing the remains of the wad inside the brass head",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "cartridge-cleaned-side.webp",
    "tag": "Side",
    "cap": "Side profile of the head, with the firing pin projecting from the top",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "placeholder": "frame",
  "model": "cartridge.glb",
  "real": 1.07,
  "inches": 1.13,
  "exp": 0.45,
  "ry": 0.1,
  "tilt": -0.9,
  "sortSize": 0.8,
  "tray": 1
 },
 {
  "n": "Parasol Runner",
  "sub": "The Little Ring That Once Opened a Parasol",
  "per": "Late 19th to early 20th century, c. 1880–1925",
  "yrs": [1880, 1925],
  "mat": "Iron or steel, probably",
  "f": "Waltham, Massachusetts · Found July 25, 2026",
  "d": [
   "This iron or steel ring is a parasol runner, the sliding collar on a parasol's central shaft. Small tabs around its rim once held the stretchers, the thin struts linking the runner to the ribs, so that pushing it upward opened the canopy and pulling it down folded the parasol closed. Parasols were common accessories in the late nineteenth century.",
   "Discovered along the Charles River in Waltham, the runner is all that remains of an accessory that fell from fashion. Carried to shade the skin, parasols suited an age when pale complexions were widely taken as a sign of leisure. By the late 1920s, changing tastes increasingly favored tanned skin, and the parasol faded from everyday life. Its fabric, ribs and handle have long since decayed, leaving only this small ring of metal."
  ],
  "video": "https://www.youtube.com/shorts/x6nbJpot03s",
  "photos": [
   {
    "src": "parasol-runner-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The runner fresh from the ground, before cleaning",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "parasol-runner-ref-1.webp",
    "cap": "A lace parasol opened to show its ribs and stretchers meeting at the central shaft",
    "credit": "Adventures in Dance"
   },
   {
    "src": "parasol-runner-ref-2.webp",
    "cap": "A page of parasols and umbrellas from an 1890 Bloomingdale Brothers price list",
    "credit": "Click Americana"
   },
   {
    "src": "parasol-runner-ref-3.webp",
    "cap": "A woman sheltering beneath a parasol in a late 19th-century painting",
    "credit": "John Singer Sargent"
   },
   {
    "src": "parasol-runner-ref-4.webp",
    "cap": "An Edwardian studio portrait with a lace parasol",
    "credit": "Arlene McKnight (Pinterest)"
   },
   {
    "src": "parasol-runner-ref-5.webp",
    "cap": "A woman shading herself with a parasol on a country path in the early 1900s",
    "credit": "Elisa Braden (Facebook)"
   }
  ],
  "flat": [
   {
    "src": "parasol-runner-cleaned-front.webp",
    "tag": "Front",
    "cap": "The stepped, ring-shaped face, with its keyhole-shaped opening",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "parasol-runner-cleaned-back.webp",
    "tag": "Back",
    "cap": "The reverse face, showing the small tabs around its rim",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "placeholder": "frame",
  "model": "parasol-runner.glb",
  "real": 0.75,
  "inches": 0.77,
  "exp": 0.45,
  "ry": 0.1,
  "tilt": -0.9,
  "sortSize": 0.58,
  "tray": 1
 },
 {
  "n": "Dr. Robinson's Rx No. 333 Prophylactic Tin",
  "s": "Prophylactic Tin",
  "sub": "A Pharmacy Tin from an Era of Careful Wording",
  "per": "Early to mid 20th century, c. 1920s–1940s",
  "yrs": [1920, 1949],
  "mfr": "Wilson-Robinson Company, Boston, Massachusetts",
  "mat": "Lithographed tinplate, probably",
  "f": "Arlington, Massachusetts · Found September 29, 2025",
  "photos": [
   {
    "src": "tin-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The tin as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "video": "https://youtube.com/shorts/B50kUPurRkU",
  "d": [
   "This small tin once held Dr. Robinson's Rx #333 rubber prophylactics, a condom brand of the Wilson-Robinson Company of Boston. Under the Comstock Act of 1873, federal law restricted the distribution of contraceptives, so makers sold condoms as protection against disease, a use the courts accepted. Tins like this one follow that script, labeled \"Sold for Prevention of Disease.\"",
   "Found in the woods of Arlington, the tin retains much of its lithographed border and blue \"Seal of Quality\" emblem beneath the soil. Its text also reminds buyers that \"the druggist is a guardian of your health.\" Its exact date is uncertain, but it preserves a quiet, rarely recorded side of early twentieth-century life, when even an everyday product was sold with careful words and a respectable appearance."
  ],
  "flat": [
   {
    "src": "tin-cleaned-back.webp",
    "tag": "Back",
    "cap": "The back of the tin, showing the lithographed border and \"Seal of Quality\" emblem",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "tin-cleaned-open.webp",
    "tag": "Open",
    "cap": "The tin opened, showing the inside of both halves and the hinge",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "tin.glb",
  "inches": 2,
  "real": 2,
  "tilt": -0.9,
  "ry": 0.1,
  "exp": 0.3,
  "gal": [
   {
    "src": "tin-ref-1.webp",
    "cap": "The front of a similar tin, reading \"Rubber Prophylactics, Sold for Prevention of Disease\" above the maker's name, Wilson-Robinson Co., Inc., Boston, Mass.",
    "credit": "ruthu-4813 (eBay)"
   },
   {
    "src": "tin-ref-2.webp",
    "cap": "The back of a similar tin, with the same \"Caution\" message and \"Seal of Quality\" emblem, and the words \"Sold Exclusively by Druggists\"",
    "credit": "ruthu-4813 (eBay)"
   },
   {
    "src": "tin-ref-3.webp",
    "cap": "A similar tin opened to show its original contents",
    "credit": "ruthu-4813 (eBay)"
   }
  ],
  "type": "container",
  "sortSize": 1.39
 },
 {
  "n": "Tower \"Scientific\" Navy Type Earphone",
  "s": "Radio Headphones",
  "sub": "One Earpiece from the Dawn of Radio",
  "per": "Early 20th century, c. 1925",
  "yrs": [1925, 1925],
  "mfr": "Tower Manufacturing Corporation, Boston, Massachusetts",
  "mat": "Aluminum, probably",
  "f": "Newton, Massachusetts · Found November 19, 2025",
  "photos": [
   {
    "src": "earphone-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The earphone back as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "earphone-cleaned-back.webp",
    "tag": "Cleaned",
    "cap": "The earphone back after cleaning, engraved “Tower Mfg. Corp., Scientific, Navy Type, Boston, Mass., U.S.A.”",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "This is the metal back of a single earphone from a pair of Tower \"Scientific\" headphones, made by the Tower Manufacturing Corporation of Boston and stamped \"Navy Type.\" Inside the complete earphone, a magnet and coil of fine wire vibrated a thin metal diaphragm, converting radio signals into sound without a separate power supply, which made headphones an essential part of early radio equipment.",
   "In the 1920s, listening to the radio was often solitary, with broadcasts heard through headphones rather than loudspeakers. A period advertisement priced Tower's Scientific model at $2.95, roughly $56 in today's money. Despite its \"Navy Type\" marking, the designation appears to identify a model rather than establish military use. Recovered in the woods of Newton, this surviving earphone case is a small remnant of early radio."
  ],
  "model": "earphone-lite.glb",
  "modelHi": "earphone.glb",
  "inches": 1.8,
  "real": 1.75,
  "tilt": 0.9,
  "ry": 2,
  "iry": 2,
  "itilt": 1.07,
  "exp": 0.3,
  "gal": [
   {
    "src": "earphone-ref-1.webp",
    "cap": "A Tower advertisement for the Scientific headphones at $2.95",
    "credit": "Radiomuseum"
   },
   {
    "src": "earphone-ref-2.webp",
    "cap": "A complete pair of Tower Scientific Navy Type headphones, showing the stamped metal backs",
    "credit": "flyinghobo (eBay)"
   },
   {
    "src": "earphone-ref-3.webp",
    "cap": "The back of a similar earphone, showing the Tower mark, \"Scientific\" script and two rivets",
    "credit": "flyinghobo (eBay)"
   },
   {
    "src": "earphone-ref-4.webp",
    "cap": "The same headphones from the ear side, showing the black rubber earcups and headband",
    "credit": "flyinghobo (eBay)"
   },
   {
    "src": "earphone-ref-5.webp",
    "cap": "A full Tower advertisement pairing the Scientific headphones with the Eiffel Tower, headed \"The World's Greatest Headset Value\" and describing \"polished aluminum cases\"",
    "credit": "Radiomuseum"
   }
  ],
  "type": "other",
  "sortSize": 1.58
 },
 {
  "n": "F. W. Farley Maple Hill Farm Brass Tag",
  "s": "Farm Tag",
  "sub": "A Dairy Farmer's Tag, Far from Home",
  "per": "Early 20th century, c. 1900–1930",
  "yrs": [1900, 1930],
  "mat": "Brass, probably",
  "f": "Newton, Massachusetts · Found July 5, 2026",
  "photos": [
   {
    "src": "farley-tag-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The tag as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "Stamped with the words \"F. W. Farley, Maple Hill Farm,\" this brass tag identifies a dairy farm operated by Frederick W. Farley of Waltham. A 1905 directory lists Farley on Lincoln Street, while a surviving photograph of a Maple Hill Farm Dairy truck, advertising milk and cream, confirms the farm's involvement in local dairy sales. The tag may have been attached to a farm cart or milk wagon to identify its owner.",
   "Its precise purpose is unknown. Found near a former rail yard in Newton, several miles from Maple Hill Farm, the tag raises an unanswered question about how it arrived there. Rail lines served both Waltham and Newton, but its journey cannot be reconstructed. Small and easily overlooked, this piece of stamped brass preserves the name of a local farmer and his farm."
  ],
  "flat": [
   {
    "src": "farley-tag-cleaned-front.webp",
    "tag": "Front",
    "cap": "The front of the tag, stamped \"F. W. Farley, Maple Hill Farm\" with traces of red paint",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "farley-tag-cleaned-back.webp",
    "tag": "Back",
    "cap": "The back of the tag, with soil still bonded to the brass",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "farley-tag.glb",
  "inches": 2,
  "real": 2,
  "tilt": -0.9,
  "ry": 0,
  "exp": 0.3,
  "gal": [
   {
    "src": "farley-tag-ref-1.webp",
    "cap": "The dairy barn and silo at Maple Hill Farm",
    "credit": "UMass Boston"
   },
   {
    "src": "farley-tag-ref-2.webp",
    "cap": "A Maple Hill Farm Dairy milk truck, lettered for milk and cream, with the telephone number Waltham 1222",
    "credit": "SKURFAN Postcards (eBay)"
   },
   {
    "src": "farley-tag-ref-3.webp",
    "cap": "A 1905 listing of Lincoln Street residents, with Frederick W. Farley, age 46, farmer, highlighted",
    "credit": "Internet Archive"
   },
   {
    "src": "farley-tag-ref-4.webp",
    "cap": "The house at 701 Lincoln Street in Waltham, the former Maple Hill Farm, as seen today from Smith Street",
    "credit": "Google Maps"
   }
  ],
  "type": "plate",
  "sortSize": 1.26
 },
 {
  "n": "Woodbury, Bent & Hall No. 15 Metal Tag",
  "s": "Chop House Tag",
  "sub": "Number 15 from a Victorian Chop House",
  "per": "Late 19th to early 20th century, c. 1880–1920",
  "yrs": [1880, 1920],
  "mat": "Brass, probably",
  "f": "Newton, Massachusetts · Found August 7, 2026",
  "photos": [
   {
    "src": "wbh-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The tag as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "This small, corroded metal tag bears the names \"Woodbury, Bent & Hall,\" the words \"Chop House,\" and a prominent number 15. Its shape and hanging hole suggest a numbered key fob, room tag, check, or table marker, though its purpose and original establishment remain unknown. The wording points toward a chop house, an eating establishment specializing in individually prepared cuts of meat, particularly beef and mutton chops and steaks.",
   "Chop houses became especially familiar in Britain, where London establishments served hot, freshly cooked meals to clerks, tradesmen, and travelers during the Victorian era. Similar dining establishments appeared in American cities during the nineteenth and early twentieth centuries. Found in a Newton park, this tag preserves a fragment of that dining culture, while leaving its original owner and journey to Massachusetts an open question."
  ],
  "flat": [
   {
    "src": "wbh-cleaned-front.webp",
    "tag": "Front",
    "cap": "The front of the tag, stamped \"Woodbury, Bent & Hall,\" \"15,\" and \"Chop House\"",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "wbh-cleaned-back.webp",
    "tag": "Back",
    "cap": "The back of the tag, plain and heavily corroded",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "wbh-tag.glb",
  "inches": 1.5,
  "real": 1.5,
  "tilt": -0.9,
  "ry": 0,
  "exp": 0.3,
  "video": "https://youtube.com/shorts/HA2nohyrr_w",
  "gal": [
   {
    "src": "wbh-ref-1.webp",
    "cap": "Old Tom's on Thames Street in New York, shown in an 1872 illustration, a dim, cobweb-hung eating house known for chops, Welsh rarebits, and ale",
    "credit": "Restaurant-ing through History"
   },
   {
    "src": "wbh-ref-2.webp",
    "cap": "The cobweb-draped interior of the Cobweb Palace on Meiggs Wharf in San Francisco",
    "credit": "Restaurant-ing through History"
   },
   {
    "src": "wbh-ref-3.webp",
    "cap": "The entrance of the Cobweb Palace, which stood on Meiggs Wharf from 1855 until it was demolished in 1893",
    "credit": "Restaurant-ing through History"
   },
   {
    "src": "wbh-ref-4.webp",
    "cap": "An 1905 advertisement for the Cobweb Cafe in Honolulu, promoting meals, wines, and liquors",
    "credit": "Restaurant-ing through History"
   }
  ],
  "type": "plate",
  "sortSize": 1.03,
  "tray": 1
 },
 {
  "n": "S. H. Frost Identification Tag",
  "s": "Identification Tag",
  "sub": "A Brass Tag That Points to a Natick Soldier",
  "per": "Mid-19th century, c. 1860s, possibly Civil War era",
  "yrs": [1860, 1869],
  "mat": "Copper alloy, probably brass",
  "f": "Natick, Massachusetts · Found May 7, 2025",
  "photos": [
   {
    "src": "frost-tag-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The tag as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "Stamped with the name \"S. H. Frost,\" the words \"Natick, Mass.,\" and the number 370, this slim plate was made to mark something as his. A hole at one end and a rivet at the other suggest it was fastened to a larger object, perhaps a trunk, a piece of luggage, or a shoe case sent out of town. Its precise purpose remains unknown, but the markings point toward Sylvester H. Frost, a West Natick shoemaker born in 1842 who owned his own shop.",
   "Frost enlisted in the 13th Massachusetts Volunteer Infantry on June 29, 1861, fought at Antietam, rose from private to sergeant, and mustered out in 1864. The only record found that lists him by initials, Natick's 1861 militia enrollment, places \"S. H. Frost\" at roughly the position of this number, a tantalizing match the imperfect handwritten list cannot confirm. The tag may even have traveled with him later, as a member of the Grand Army of the Republic. Found just over a mile from his grave, it connects us to a local man whose life bridged Natick's shoemaking trade and the Civil War. The full research behind the identification is presented in the video linked below."
  ],
  "flat": [
   {
    "src": "frost-tag-cleaned-front.webp",
    "tag": "Front",
    "cap": "The front of the tag, stamped \"S. H. Frost, Natick, Mass., No. 370\"",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "frost-tag-cleaned-back.webp",
    "tag": "Back",
    "cap": "The back of the tag, showing the rivet and a worn, plain brass surface",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "frost-tag.glb",
  "inches": 3.6,
  "real": 3.6,
  "tilt": -0.9,
  "ry": 0,
  "exp": 0.15,
  "video": "https://www.youtube.com/watch?v=Iq_9HuL0UXI",
  "env": 0.06,
  "type": "plate",
  "sortSize": 1.38
 },
 {
  "n": "Boston & Worcester and Boston & Albany Railroad Baggage Checks",
  "s": "Baggage Checks",
  "sub": "Three Brass Luggage Checks from Wellesley's Railroad Days",
  "per": "Mid to late 19th century, c. 1860s–1880s",
  "yrs": [1860, 1889],
  "mat": "Brass, probably",
  "mfr": "J. Robbins Manufacturing Company, Boston, Massachusetts",
  "f": "Wellesley, Massachusetts · Found January 10 and December 8, 2025",
  "video": "https://www.youtube.com/shorts/brPD3MNi5tc",
  "photos": [
   {
    "src": "baggage-check-3916-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The Wellesley check (No. 3916) as found, with soil still caked on its strap remnant",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "baggage-check-74-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The shield-shaped New York to Wellesley check (No. 74) as found",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "baggage-check-379-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The South Framingham check (No. 379) as found",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": ["These numbered brass tags identified passengers' luggage on nineteenth-century railroad journeys. Two bear the initials of the Boston & Worcester Railroad, with destinations of Wellesley and South Framingham; the third is marked for travel from New York to Wellesley by way of the Fall River Line and the Boston & Albany. Checks like these were typically made in pairs, one for the bag and one for the passenger. A scrap of leather on the Wellesley check shows how it was attached.","All three were made by J. Robbins of Boston, who changed his insignia over time. The Boston & Worcester merged with the Western Railroad in 1867 to form the Boston & Albany. Found in the woods of Wellesley, alongside coins and other railroad-related relics, these checks recall an era when railway travel was transforming how people and their belongings moved."],
  "flat": [
   {
    "src": "baggage-check-3916-front.webp",
    "tag": "No. 3916 · Front",
    "cap": "The Wellesley check, stamped \"Wellesley, 3916, B&WRR\" and still holding a scrap of its leather strap",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "baggage-check-3916-back.webp",
    "tag": "No. 3916 · Back",
    "cap": "The back of the Wellesley check, plain apart from the strap remnant",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "baggage-check-379-front.webp",
    "tag": "No. 379 · Front",
    "cap": "The South Framingham check, stamped \"South Framingham, 379, B&WRR\" with a faint Robbins, Boston mark",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "baggage-check-379-back.webp",
    "tag": "No. 379 · Back",
    "cap": "The back of the South Framingham check",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "baggage-check-74-front.webp",
    "tag": "No. 74 · Front",
    "cap": "The shield-shaped check, stamped \"New York to Wellesley via Fall River Line & B. & Alb. R.R., 74, via So. Fram.\" by J. Robbins Mfg. Co., Boston",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "baggage-check-74-back.webp",
    "tag": "No. 74 · Back",
    "cap": "The plain back of the shield-shaped check",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "baggage-checks.glb",
  "inches": 4.8,
  "real": 4.8,
  "tilt": -0.9,
  "ry": 0,
  "exp": 0.26,
  "gal": [
   {
    "src": "baggage-ref-1.webp",
    "cap": "The Boston & Worcester Rail Road station on Beach Street, Boston, in an 1852 view",
    "credit": "And This Is Good Old Boston"
   },
   {
    "src": "baggage-ref-2.webp",
    "cap": "Wellesley Square station, built in 1889 to replace the much older station where these checks would have been used",
    "credit": "Wellesley History"
   },
   {
    "src": "baggage-ref-3.webp",
    "cap": "An early Boston and Worcester Railroad advertisement, from before the 1860s, announcing passenger cars to Newton",
    "credit": "Newton Villages Alliance"
   },
   {
    "src": "baggage-ref-4.webp",
    "cap": "A Boston and Worcester Railroad timetable broadside from September 1843, noting that all baggage travels at the owner's risk",
    "credit": "Buckingham Books"
   },
   {
    "src": "baggage-ref-5.webp",
    "cap": "A selection of brass railroad baggage checks, showing the range of shapes and stampings",
    "credit": "Railroadiana Online"
   }
  ],
  "env": 0.12,
  "type": "plate",
  "sortSize": 1.5
 },
 {
  "n": "H.H. Saggahew Sporting Goods Emblem",
  "s": "Sporting Goods Emblem",
  "sub": "A Sporting Badge with a Tongue-Twister Name",
  "per": "Early 20th century, c. 1900–1930",
  "yrs": [1900, 1930],
  "mfr": "Hanscom Hardware Company, Haverhill, Massachusetts",
  "mat": "Brass, probably",
  "f": "Newton, Massachusetts · Found November 9, 2025",
  "photos": [
   {
    "src": "sag-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The emblem as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "This rectangular metal emblem bears the name \"Saggahew\" and the \"HH Quality\" mark, identifying it with a line of sporting goods sold by the Hanscom Hardware Company of Haverhill, Massachusetts. The emblem's four mounting holes indicate that it was fastened to a larger piece of equipment, perhaps a ski or snowshoe, though its exact position and original attachment are uncertain.",
   "The company traced its beginnings to a hardware business established in 1865 and later developed Saggahew as a brand for sporting equipment. A 1922 Saggahew winter-sports catalogue documents the company's line of winter equipment at that date. Found in the woods of Newton, this small badge connects a local discovery to a Haverhill firm and to Massachusetts' broader sporting-goods industry. Its original owner, and how it came to rest in Newton, remain unknown."
  ],
  "flat": [
   {
    "src": "sag-cleaned-front.webp",
    "tag": "Front",
    "cap": "The front of the emblem, embossed \"HH Quality,\" \"Saggahew,\" and \"Trade Mark\"",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "sag-cleaned-back.webp",
    "tag": "Back",
    "cap": "The plain back of the emblem, with its four mounting holes",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "sag-emblem.glb",
  "inches": 2,
  "real": 2,
  "tilt": -0.9,
  "ry": 0,
  "exp": 0.3,
  "gal": [
   {
    "src": "sag-ref-1.webp",
    "cap": "The cover of the 1924 summer edition of the Saggahew Sporting and Base Ball Catalog, with the \"HH Quality\" banner and Indian head trademark",
    "credit": "Vintage Winter"
   },
   {
    "src": "sag-ref-2.webp",
    "cap": "A snowshoe race, c. 1900, with a competitor clearing a hurdle",
    "credit": "Vintage Winter"
   },
   {
    "src": "sag-ref-3.webp",
    "cap": "A pair of antique American snowshoes bearing the Saggahew mark",
    "credit": "Vintage Winter"
   },
   {
    "src": "sag-ref-4.webp",
    "cap": "A closer view of the Saggahew \"Quality\" label on a snowshoe crossbar",
    "credit": "Vintage Winter"
   }
  ],
  "type": "plate",
  "sortSize": 0.92,
  "tray": 1
 },
 {
  "n": "Ferd. F. French & Co. Carriage Plate",
  "s": "Carriage Plate",
  "sub": "A Brass Nameplate from Boston's Carriage Days",
  "per": "Late 19th to early 20th century, c. 1890–1910",
  "yrs": [1890, 1910],
  "mfr": "Ferd. F. French & Co., Boston, Massachusetts",
  "mat": "Brass, probably; plated finish, unidentified",
  "f": "Newton, Massachusetts · Found November 11, 2025",
  "photos": [
   {
    "src": "french-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The plate as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "This rectangular brass plate reads \"Sold by Ferd. F. French & Co. Ltd., successors to Wm. P. Sargent & Co., 14 Sudbury St. Boston,\" identifying a Boston carriage builder and dealer. The firm succeeded Wm. P. Sargent & Co., established in 1851, and was reorganized as Ferd. F. French & Co., Limited, in 1885. The plate's polished surface suggests an additional metallic plating, though the finish is unknown.",
   "Found in the woods of Newton, this small plate recalls a time when horse-drawn carriages were part of everyday transportation. Its two mounting holes suggest it was fastened to a finished carriage, naming the business that sold it. Before automobiles, Boston's carriage makers supplied vehicles for travel, business, and leisure. The carriage itself is long gone, but its plate preserves the name of one of the city's established carriage firms."
  ],
  "flat": [
   {
    "src": "french-cleaned-front.webp",
    "tag": "Front",
    "cap": "The front of the plate, engraved \"Sold by Ferd. F. French & Co. Ltd., successors to Wm. P. Sargent & Co., 14 Sudbury St. Boston\"",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "french-cleaned-back.webp",
    "tag": "Back",
    "cap": "The plain back of the plate, with its two mounting holes",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "french-plate.glb",
  "inches": 2.75,
  "real": 2.75,
  "tilt": -0.9,
  "ry": 0,
  "exp": 0.3,
  "video": "https://www.youtube.com/shorts/wV409CP0yA0",
  "gal": [
   {
    "src": "french-ref-1.webp",
    "cap": "\"The Latest Series,\" an advertisement for The French Carriage Co., Ferdinand F. French's later Boston firm at 83–85 Summer Street",
    "credit": "Mirluck (eBay)"
   },
   {
    "src": "french-ref-2.webp",
    "cap": "\"Design is what makes the Carriage,\" an advertisement for The French Carriage Co., builders and designers of selected carriages",
    "credit": "Mirluck (eBay)"
   },
   {
    "src": "french-ref-3.webp",
    "cap": "A color advertisement for The French Carriage Company, \"French's Summer St. Boston,\" showing its carriages",
    "credit": "Mary Evans Prints Online"
   },
   {
    "src": "french-ref-4.webp",
    "cap": "An 1898 Harvard Lampoon advertisement for The French Carriage Co., Ferdinand F. French, 83 and 85 Summer Street, offering autumn carriages and a repair depot",
    "credit": "Period Paper"
   },
   {
    "src": "french-ref-5.webp",
    "cap": "An 1902 advertisement for the French Carriage Co., 83–85 Summer Street, claiming forty years of carriage manufacturing",
    "credit": "Period Paper"
   }
  ],
  "type": "plate",
  "sortSize": 1.1
 },
 {
  "n": "Riding Spur",
  "sub": "A Riding Spur That Lost Its Spin",
  "per": "Mid-19th to early 20th century, c. 1850–1920",
  "yrs": [1850, 1920],
  "mat": "Copper alloy, probably brass; iron rowel missing",
  "f": "Natick, Massachusetts · Found December 24, 2025",
  "video": "https://www.youtube.com/shorts/H-ax4Mrvuw0",
  "photos": [
   {
    "src": "spur-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The spur as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "flat": [
   {
    "src": "spur-cleaned-1.webp",
    "tag": "Top",
    "cap": "The spur after cleaning, seen from above, with both slotted strap terminals and the shank",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "spur-cleaned-2.webp",
    "tag": "Side",
    "cap": "The spur after cleaning, in profile, showing the flat band and the stub of the shank",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "This riding spur was made to be strapped to the heel of a rider's boot. Its curved band ends in two broad terminals, each pierced with two slots for the leather straps. A short shank once carried a rowel, the toothed wheel that urged a horse onward, but the iron rowel has long since corroded away, leaving only rust at the end of the shank.",
   "Before the automobile, horses powered transportation, farming, and military life, and spurs were everyday equipment. The plain, flat-banded form and slotted strap plates suggest a nineteenth- or early twentieth-century date, though plain spurs like this were made over a long period. Found near a pond in Natick, it is a small surviving piece of the gear riders once carried across the New England landscape."
  ],
  "model": "spur-lite.glb",
  "modelHi": "spur.glb",
  "inches": 5,
  "real": 5,
  "tilt": 0,
  "csk": 0.2,
  "ry": 0.3,
  "exp": 0.6,
  "gal": [
   {
    "src": "spur-ref-1.webp",
    "cap": "A reference plate of American spurs; the marked examples have two-slot strap plates like this one",
    "credit": "Virginia Relics"
   },
   {
    "src": "spur-ref-2.webp",
    "cap": "A reference page on the Model 1859 cavalry spur, a brass spur with similar slotted strap plates",
    "credit": "Virginia Relics"
   },
   {
    "src": "spur-ref-3.webp",
    "cap": "A pair of brass spurs with broad slotted strap plates, for comparison",
    "credit": "Virginia Relics"
   }
  ],
  "sortSize": 3.66
 },
 {
  "n": "Nichols Derringer Cap Gun",
  "s": "Derringer Cap Gun",
  "sub": "A Pocket-Sized Derringer for Backyard Gunslingers",
  "per": "Mid-20th century, c. 1961–1965",
  "yrs": [1961, 1965],
  "mfr": "Nichols Industries, Jacksonville, Texas",
  "mat": "Zinc alloy, probably; die-cast",
  "f": "Needham, Massachusetts · Found March 10, 2025",
  "video": "https://www.youtube.com/shorts/gBr4zv6iahs",
  "photos": [
   {
    "src": "nichols-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The cap gun as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "This little pistol is a Nichols Derringer, a toy made by Nichols Industries of Jacksonville, Texas. Listed in 1961 as a replica of the original, it was a cartridge-loading pellet shooter: a button on the left side released the barrel so a shell could be loaded. This example is stamped \"Nichols U.S.A.\" on the barrel, with the company's \"N\" on the grip, though most of its plating has corroded away.",
   "Nichols Industries began in Texas in 1946 and became best known for its cap pistols. The Derringer arrived in 1961 alongside the Stallion Model 61 and the Buccaneer, and by 1965 the company had been sold to Kusan. Found in Needham, Massachusetts, this pocket-sized toy, about three and three-quarter inches long, is a small survivor of the cowboy-and-pistol play that filled many mid-twentieth-century childhoods."
  ],
  "flat": [
   {
    "src": "nichols-cleaned-front.webp",
    "tag": "Front",
    "cap": "The side stamped \"Nichols U.S.A.\" on the barrel, after cleaning",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "nichols-cleaned-back.webp",
    "tag": "Back",
    "cap": "The reverse side, marked \"Derringer\" on the frame, with heavier plating loss",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "nichols-cleaned-muzzle.webp",
    "tag": "Muzzle",
    "cap": "The muzzle end, showing the twin barrel openings",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "model": "nichols-scan-lite.glb",
  "modelHi": "nichols-scan.glb",
  "inches": 3.75,
  "real": 3.75,
  "tilt": 0.3,
  "ry": 0,
  "exp": 0.6,
  "gal": [
   {
    "src": "nichols-ref-1.webp",
    "cap": "A Nichols Derringer on its original card, marked \"Shell Firing\" and \"Cap Activated,\" with a box of caps",
    "credit": "Nichols Cap Guns"
   },
   {
    "src": "nichols-ref-2.webp",
    "cap": "Another carded Nichols Derringer from Jacksonville, Texas, with red pellets and two shells",
    "credit": "Nichols Cap Guns"
   },
   {
    "src": "nichols-ref-3.webp",
    "cap": "A Nichols Derringer with two shells and a box of Stallion round caps",
    "credit": "Nichols Cap Guns"
   }
  ],
  "type": "other",
  "csk": 0.5,
  "sortSize": 2.53
 },
 {
  "n": "Park Sherman Silent Butler",
  "s": "Silent Butler",
  "sub": "A Crumb Catcher for the Mid-Century Dinner Table",
  "per": "Mid-20th century, c. 1930–1960",
  "yrs": [1930, 1960],
  "mfr": "Park Sherman Company, Springfield, Illinois",
  "mat": "Brass-colored metal, probably brass or brass-plated; lid and handle missing",
  "f": "Needham, Massachusetts · Found October 22, 2026",
  "photos": [
   {
    "src": "butler-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The silent butler as found, still caked with soil, with its four round feet visible on the base",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "butler-cleaned-1.webp",
    "tag": "Cleaned",
    "cap": "The underside after cleaning, with the Park Sherman maker's mark",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "butler-cleaned-2.webp",
    "tag": "Cleaned",
    "cap": "The open tray after cleaning",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "Silent butlers were the quiet helpers of the mid-century table, small hinged-lid trays for sweeping crumbs from the cloth or emptying an ashtray. This one was made by the Park Sherman Company of Springfield, Illinois, whose P S monogram and arrow are marked on its underside between four small round feet. Its lid and handle are missing, but two rivets mark where they once attached.",
   "Park Sherman set up shop in the early 1930s, when founder Jacob Sherman bought a former Shanklin Manufacturing plant in Springfield, and its lighters, bar sets and desk accessories were sold through the 1950s. A local newspaper once estimated that most Springfield residents owned a Park Sherman piece without realizing it. Found in the woods of Needham, Massachusetts, this tray is a reminder of the everyday objects that once filled mid-century homes."
  ],
  "iry": 1.5708,
  "itilt": 0.6,
  "model": "butler-lite.glb",
  "modelHi": "butler.glb",
  "inches": 3.5,
  "real": 3.5,
  "ry": 1.5708,
  "exp": 0.38,
  "gal": [
   {
    "src": "butler-ref-1.webp",
    "cap": "The underside of a Park Sherman silent butler, with the same maker's mark and four round feet",
    "credit": "TheNewLifeEdit on Etsy"
   },
   {
    "src": "butler-ref-2.webp",
    "cap": "A Park Sherman silent butler with its lid raised, showing the hinge and wooden handle mount",
    "credit": "TheNewLifeEdit on Etsy"
   },
   {
    "src": "butler-ref-3.webp",
    "cap": "A silent butler with its lid closed and its turned wooden handle attached",
    "credit": "TheNewLifeEdit on Etsy"
   }
  ],
  "sortSize": 2.52
 },
 {
  "n": "Vintage Stork Club Powder Compact",
  "s": "Powder Compact",
  "sub": "A Top-Hatted Stork from a Famous Manhattan Nightclub",
  "per": "Mid-20th century, c. 1940s–1950s",
  "yrs": [1940, 1959],
  "mat": "Plated base metal, probably brass; decorative finish",
  "f": "Wellesley, Massachusetts · Found July 5, 2026",
  "video": "https://www.youtube.com/shorts/Rxg3p5WKAd0",
  "photos": [
   {
    "src": "stork-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The compact as found, with the stork and club name just visible through the soil",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "This compact was made as a souvenir of Manhattan's celebrated Stork Club, its name and emblem connecting an everyday powder case to one of America's best-known nightspots. At least some Stork Club compacts were made by Cigogne Inc., a company whose name means \"stork\" in French. Though weathered considerably, this one still shows its top-hatted stork and the club's name, a connection to the glamorous world for which it was made.",
   "Founded in 1929 by Sherman Billingsley, the Stork Club became a gathering place for movie stars, politicians, writers, and New York society. Billingsley was known for his extravagant hospitality and for presenting favored patrons with gifts, including perfume and gold compacts. Found along the Crosstown Trail in Wellesley, Massachusetts, this small compact carries the name of a Manhattan institution whose world of celebrity and nightlife has long since disappeared."
  ],
  "placeholder": "compact",
  "tilt": 0.75,
  "row": 1,
  "inches": 2.5,
  "real": 2.5,
  "gal": [
   {
    "src": "stork-ref-1.webp",
    "cap": "A Stork Club compact with its stork and club name in enamel",
    "credit": "1stDibs"
   },
   {
    "src": "stork-ref-2.webp",
    "cap": "The same style of compact opened, showing its mirror and pressed powder",
    "credit": "1stDibs"
   },
   {
    "src": "stork-ref-3.webp",
    "cap": "Gifts that Stork Club owner Sherman Billingsley presented to favored patrons, in a 1944 feature",
    "credit": "Life Magazine"
   },
   {
    "src": "stork-ref-4.webp",
    "cap": "The Cub Room at the Stork Club in November 1944",
    "credit": "Time Inc."
   },
   {
    "src": "stork-ref-5.webp",
    "cap": "A Stork Club promotional card from its early years on East 51st Street, naming its entertainers",
    "credit": "The Stork Club"
   },
   {
    "src": "stork-ref-6.webp",
    "cap": "Sherman Billingsley at the Stork Club in 1951, in an advertisement",
    "credit": "Liggett & Myers"
   }
  ],
  "flat": [
   {
    "src": "stork-cleaned-front.webp",
    "tag": "Front",
    "cap": "The lid after cleaning, with the top-hatted stork and the club's name",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "stork-cleaned-inside-open.webp",
    "tag": "Inside",
    "cap": "The compact opened: the lid that held the mirror above, the pan that held the makeup below"
   }
  ],
  "type": "container",
  "sortSize": 1.98
 },
 {
  "n": "Elgin American Powder Compact",
  "s": "Powder Compact",
  "sub": "A Handbag Companion That Still Wears Its Maker's Name",
  "per": "Mid-20th century, c. 1940s–1950s",
  "yrs": [1940, 1959],
  "mfr": "Elgin American (Illinois Watch Case Company), Elgin, Illinois",
  "mat": "Plated base metal, probably brass; decorative finish",
  "f": "Wellesley, Massachusetts · Found November 11, 2025",
  "video": "https://www.youtube.com/shorts/eZcqqcyQUnc",
  "photos": [
   {
    "src": "elgin-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The compact as found, held open on the ground, with its engraved powder lid and Elgin American nameplate already showing",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "elgin-cleaned-open.webp",
    "tag": "Cleaned",
    "cap": "The cleaned compact, open to show its engraved powder lid and the Elgin American nameplate",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "elgin-cleaned-lid.webp",
    "tag": "Cleaned",
    "cap": "The closed lid after cleaning, with traces of its white finish and scrolled pattern",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "d": [
   "Bearing the Elgin American name, this rectangular powder compact is a reminder of a time when even everyday accessories were made with an eye for style. Compacts like this rode in handbags for quick touch-ups. When first opened after its long burial, this one still carried the faint scent of makeup, a remarkable trace of the person who once used it.",
   "Elgin American was a subsidiary of the Illinois Watch Case Company of Elgin, Illinois, and entered the compact business in 1923. Its compacts were made through the 1940s and 1950s until the company closed in the early 1960s. Found in a mowed field in Wellesley, this well-worn compact has lost much of its polish, but it still connects us to the fashions and rituals of mid-century life."
  ],
  "model": "elgin-lite.glb",
  "modelHi": "elgin.glb",
  "row": 0,
  "inches": 3,
  "real": 3,
  "exp": 0.42,
  "gal": [
   {
    "src": "elgin-ref-1.webp",
    "cap": "A similar Elgin American compact, opened to show its mirror and engraved powder lid",
    "credit": "Rabbitcreek1 on eBay"
   },
   {
    "src": "elgin-ref-2.webp",
    "cap": "An Elgin American compact opened to show its powder puff, signed with the company name",
    "credit": "GoosesTreasureShop on Etsy"
   },
   {
    "src": "elgin-ref-3.webp",
    "cap": "A December 1948 Elgin American advertisement, \"The Perfect Christmas Gift\"",
    "credit": "GoAntiques"
   },
   {
    "src": "elgin-ref-4.webp",
    "cap": "A 1950 Elgin American advertisement showing compacts, lighters and dresser sets as Mother's Day gifts",
    "credit": "SaraZen_Products on eBay"
   },
   {
    "src": "elgin-ref-5.webp",
    "cap": "An Elgin American Christmas gift advertisement from the 1950s",
    "credit": "mirluck on eBay"
   }
  ],
  "type": "container",
  "sortSize": 2.78
 },
 {
  "n": "Wahl-Eversharp Gold-Filled Mechanical Pencil",
  "s": "Mechanical Pencil",
  "sub": "A Gold-Filled Writing Tool Lost in the Woods",
  "per": "Early 20th century, c. late 1910s–1920s",
  "yrs": [1917, 1929],
  "mat": "Gold-filled (gold layer over a brass core, probably); darker metal writing tip",
  "mfr": "Wahl Company (Eversharp), Chicago, Illinois, probably",
  "f": "Wellesley, Massachusetts · Found July 22, 2026",
  "video": "https://www.youtube.com/shorts/87TPLeFPODw",
  "photos": [
   {
    "src": "wahl-pencil-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The pencil as found, still caked in woodland soil",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "flat": [
   {
    "src": "wahl-pencil-full.webp",
    "tag": "Full length",
    "cap": "The whole pencil, cleaned"
   },
   {
    "src": "wahl-pencil-top.webp",
    "tag": "Cap",
    "cap": "The ornate cap band, with green corrosion in the engraving"
   },
   {
    "src": "wahl-pencil-detail.webp",
    "tag": "Engraving",
    "cap": "Worn engraving on the barrel, with the word \"PATENT\" still legible"
   }
  ],
  "d": [
   "This slender gold-filled mechanical pencil has an ornate engraved band at the cap and a darker metal writing tip. The worn barrel engraving still shows the word \"PATENT\" and a few letters that appear to read \"Wahl,\" pointing to Wahl-Eversharp, one of America's most influential early makers of writing instruments. Its lead advanced mechanically and could be replaced, making it a reusable alternative to the wooden pencil.",
   "Charles Rood Keeran invented the Eversharp in 1913, and Wahl took over its manufacture in late 1915. More than 12 million had sold by 1921. Gold-filled models were among the finest, and this one's slim, streamlined barrel fits the Art Deco taste of the 1920s, while its scrolling cap band recalls older ornament. Found near a pond in Wellesley, it still gleams under the dirt."
  ],
  "placeholder": "pencil",
  "tilt": 0,
  "ry": 0,
  "type": "other",
  "inches": 5.25,
  "gal": [
   {
    "src": "wahl-ref-1.webp",
    "cap": "A gold-filled mechanical pencil of the same era in its original box, with a tube of leads and a directions sheet",
    "credit": "eBay"
   },
   {
    "src": "wahl-ref-2.webp",
    "cap": "A 1920s Wahl Company directions sheet for Eversharp pencils with tight-gripping rifled tips",
    "credit": "PenHero.com"
   },
   {
    "src": "wahl-ref-3.webp",
    "cap": "A 1920s Wahl brochure for the \"New Perfected Eversharp,\" showing a gold-filled pencil with a Grecian border design",
    "credit": "PenHero.com"
   },
   {
    "src": "wahl-ref-4.webp",
    "cap": "The cover of the same 1920s brochure, with a gold Eversharp set against Art Deco patterning",
    "credit": "PenHero.com"
   }
  ],
  "real": 5.25,
  "sortSize": 1.25
 },
 {
  "n": "Pine Hill Poultry Farm Leg Band",
  "s": "Chicken Leg Band",
  "sub": "One Hen's Numbered Band from a Weston Farm",
  "per": "Early to mid 20th century, c. late 1920s–1930s",
  "yrs": [1927, 1939],
  "mat": "Aluminum, probably; thin sheet",
  "f": "Weston, Massachusetts · Found October 30, 2026",
  "photos": [
   {
    "src": "pine-band-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The band as found in a Weston field, still caked in soil",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "flat": [
   {
    "src": "pine-band-front.webp",
    "tag": "Front",
    "cap": "The stamped front: \"27 Pine Hill Poultry Farm, Weston, Mass.\" and the number A318"
   },
   {
    "src": "pine-band-back.webp",
    "tag": "Back",
    "cap": "The reverse, with the number pressed through in mirror image beside the rivet"
   }
  ],
  "d": ["Stamped \"Pine Hill Poultry Farm, Weston, Mass.\" beside a boxed \"27\" and the number A318, this riveted metal strip was almost certainly a numbered leg band. Breeders used such bands to tell individual birds apart and to keep records of breeding, health and egg production, so each number pointed to one hen in the flock. Light and small, it was meant to stay with the hen for life.","A 1931 Newton Graphic advertisement described Pine Hill, run by Francis E. Bowker, as a breeder of Single Comb Rhode Island Reds with official egg-production records. That breed, developed in Rhode Island and nearby Massachusetts, became a New England farmyard favorite. Found in a Weston field, this band may have slipped from one of his birds, a numbered trace of a hen whose name is otherwise lost."],
  "gal": [
   {
    "src": "pine-ref-1.webp",
    "cap": "A numbered metal strip of similar form, stamped by the Illinois Department of Agriculture and closed with a rivet",
    "credit": "RockinOnRanch on Etsy"
   },
   {
    "src": "pine-ref-2.webp",
    "cap": "A pile of the same Illinois strips, showing the rivet fastener and square slots",
    "credit": "RockinOnRanch on Etsy"
   },
   {
    "src": "pine-ref-3.webp",
    "cap": "More of the strips, shown curved as they would be when closed",
    "credit": "RockinOnRanch on Etsy"
   }
  ],
  "placeholder": "band",
  "tilt": -0.9,
  "ry": 0,
  "type": "other",
  "inches": 2,
  "real": 2,
  "sortSize": 0.69,
  "tray": 1
 },
 {
  "n": "Needham Heights Dairy Milk Bottle Cap",
  "s": "Milk Cap",
  "sub": "Vitamin D, Homogenized, and Sealed in Needham Heights",
  "per": "Early to mid 20th century, c. 1930s–1950s",
  "yrs": [1930, 1959],
  "mat": "Aluminum, probably; thin sheet",
  "f": "Needham, Massachusetts · Found December 5, 2025",
  "photos": [
   {
    "src": "milkcap-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The cap fresh from the ground, with its gold-colored coating still visible under the soil",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "flat": [
   {
    "src": "milkcap-front.webp",
    "tag": "Printed side",
    "cap": "The printed side: \"Standardized Milk,\" \"Homogenized,\" \"Vitamin D\" and \"Needham Hts., Mass.\""
   },
   {
    "src": "milkcap-back.webp",
    "tag": "Reverse",
    "cap": "The plain reverse, crimped where it gripped the bottle's lip"
   }
  ],
  "d": [
   "This weathered metal cap once sealed a glass milk bottle, preserving the words \"Standardized Milk,\" \"Homogenized,\" \"Vitamin D,\" \"Fortified,\" and \"Pasteurized,\" along with the location \"Needham Hts., Mass.\" Faint lettering around the upper edge appears to include a dairy name, perhaps ending in \"Dairy,\" though too little survives to identify the business with confidence.",
   "Dairy farming was once central to Needham's economy, and at least eight large commercial dairy farms operated in town around 1900. Even as residential development transformed the landscape, these farms remained among the last holdouts of Needham's agricultural past. Found in the woods near a pond, this discarded cap is a small reminder of a time when milk came from nearby farms and cows grazed fields that would eventually become part of the modern suburb."
  ],
  "gal": [
   {
    "src": "milkcap-ref-1.webp",
    "cap": "Walker-Gordon's \"Rotolactor,\" the rotating milking platform, a version of which operated at its Needham farm from 1940 to 1960",
    "credit": "Needham Local"
   },
   {
    "src": "milkcap-ref-2.webp",
    "cap": "A Walker-Gordon \"Dairyland\" visitor map of its Needham farm, between Fisher Street, Central Avenue and Charles River Street",
    "credit": "Needham Local"
   }
  ],
  "placeholder": "milkcap",
  "tilt": -0.9,
  "ry": 0,
  "type": "plate",
  "inches": 1.5,
  "real": 1.5,
  "sortSize": 1.15
 },
 {
  "n": "Ingersoll Pocket Watch",
  "s": "Pocket Watch",
  "sub": "The Watch That Made the Dollar Famous",
  "per": "Late 19th century, c. 1899",
  "yrs": [1899, 1899],
  "mat": "Nickel-plated brass, probably; case only",
  "mfr": "Robt. H. Ingersoll & Bro., New York",
  "f": "Wellesley, Massachusetts · Found November 12, 2026",
  "d": [
   "This pocket watch was made by Robt. H. Ingersoll & Bro., whose inexpensive timepieces helped bring personal watches within reach of ordinary Americans. Introduced in the 1890s, the famous one-dollar watch was marketed to adults and children alike. Though its dial and hands are gone, the surviving case preserves the form of a once-familiar everyday accessory. Inside, the movement is stamped \"Made in U.S.A.\" and still shows its balance wheel and hairspring beneath rust and verdigris.",
   "The serial number on the internal movement dates this example to about 1899, when some 8,000 Ingersoll watches were being produced every day. The company put timepieces in the pockets of millions, and after its bankruptcy in 1921 the Ingersoll name continued under new ownership. Found in Wellesley's woods, this little watch recalls a turning point in American manufacturing and everyday life."
  ],
  "video": "https://www.youtube.com/shorts/marBKRyFznw",
  "photos": [
   {
    "src": "watch-clean-back.jpg",
    "before": "watch-found-back.jpg",
    "tag": "Before / after",
    "cap": "The cover side, as found and after cleaning. Drag to compare",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "watch-clean-front.jpg",
    "before": "watch-found-front.jpg",
    "tag": "Before / after",
    "cap": "The movement side, as found and after cleaning. Drag to compare",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "watch-cut-movement.webp",
    "tag": "Movement",
    "cap": "The cleaned movement, with its rust and verdigris intact",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "watch-cut-open.webp",
    "tag": "Open",
    "cap": "The watch opened, with its hinged cover beside it",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "watch-ref-1.webp",
    "cap": "An Ingersoll Yankee pocket watch of similar form, opened to show its movement",
    "credit": "That Canon Guy on eBay"
   },
   {
    "src": "watch-ref-2.webp",
    "cap": "The dial of an Ingersoll Yankee of similar form",
    "credit": "That Canon Guy on eBay"
   },
   {
    "src": "watch-ref-3.webp",
    "cap": "An Ingersoll Dollar Watch advertisement from Robt. H. Ingersoll & Bro., New York",
    "credit": "Period Papers"
   },
   {
    "src": "watch-ref-4.webp",
    "cap": "An early Ingersoll Dollar Watch advertisement picturing the Yankee model",
    "credit": "Hodinky 365"
   },
   {
    "src": "watch-ref-5.webp",
    "cap": "Vintage Ingersoll advertisements, factory views and shop fronts",
    "credit": "Hodinky 365"
   }
  ],
  "model": "watch.glb",
  "modelHi": "watch-hi.glb",
  "inches": 2.25,
  "real": 2,
  "ry": 0,
  "tilt": -0.25,
  "exp": 0.42,
  "env": 0.2,
  "type": "plate",
  "sortSize": 1.74
 },
 {
  "n": "R. Wallace Extra Sectional Spoon",
  "s": "Spoon",
  "sub": "A Connecticut Spoon That Ended Up in Weston",
  "per": "Late 19th to early 20th century, c. 1890–1920",
  "yrs": [1890, 1920],
  "mat": "Silver plate over nickel silver, probably",
  "mfr": "R. Wallace & Sons Mfg. Co., Wallingford, Connecticut",
  "f": "Weston, Massachusetts · Found May 28, 2025",
  "video": "https://youtube.com/shorts/otbw6Px8i74",
  "d": ["The maker's mark identifies this spoon as the work of R. Wallace & Sons of Wallingford, Connecticut, one of America's important silverware manufacturers. The words \"Extra Sectional\" describe its plating: additional silver was applied to the areas most likely to wear, helping the spoon withstand years of everyday use.","By the turn of the century, mass-produced silverplate had brought the appearance of fine silver within reach of ordinary households. Wallace had grown from Robert Wallace's spoon-making workshop into a major manufacturer, producing tableware on a remarkable scale. A Wallace catalogue page among the references describes its spoons as plated on 18 percent nickel silver, a silvery alloy that contains no silver. Found in a Weston park, this worn spoon is a small reminder of the everyday objects that once filled local homes and dining tables."],
  "photos": [
   {"src": "spoon-found.jpg","tag": "As found","full": 1,"cap": "The spoon fresh from the ground, with soil still in its bowl","credit": "Greater Boston Relic Recovery"}
  ],
  "flat": [
   {
    "src": "spoon-front.webp",
    "tag": "Bowl side",
    "cap": "The bowl side after cleaning, softened and dented with age"
   },
   {
    "src": "spoon-back.webp",
    "tag": "Back",
    "cap": "The back of the spoon, with its scratched handle"
   },{"src":"spoon-mark.webp","tag":"Maker's mark","wide":1,"cap":"The stamp on the handle, reading \"R. Wallace Extra Sectional\""}
  ],
  "gal": [{"src": "spoon-ref-4.webp", "cap": "An R. Wallace & Sons advertisement for its \"1835 R. Wallace\" silver plate, from the Wallingford, Connecticut factory", "credit": "Period Papers"}, {"src": "spoon-ref-2.webp", "cap": "An R. Wallace catalogue page of silver plated flatware, noting plating on 18 per cent nickel silver", "credit": "Palmetto Picker on Pinterest"}, {"src": "spoon-ref-3.webp", "cap": "An advertisement for a competing silver plate brand, \"1847 Rogers Bros.\"", "credit": "Period Papers"}, {"src": "spoon-ref-1.webp", "cap": "Another \"1847 Rogers Bros.\" advertisement, from the Meriden Britannia Company of Connecticut", "credit": "Motor City Magazines on eBay"}],
  "placeholder": "spoon",
  "tilt": -1.2,
 "csk": 0.35,
  "ry": 0,
  "type": "other",
  "inches": 6,
  "real": 6,
  "sortSize": 2.89
 },
 {
   "n": "Ronson De-Light Pocket Lighter",
   "s": "Pocket Lighter",
   "sub": "A Flip, and It’s Lit: Ronson’s One-Finger Wonder",
   "per": "Late 1920s, c. 1927–1928",
   "yrs": [1927, 1928],
   "mfr": "Art Metal Works (Ronson), Newark, New Jersey",
   "mat": "Plated brass, probably; original cotton packing survives",
   "f": "Brookline, Massachusetts · Found March 18, 2026",
   "d": [
   "Made by the Art Metal Works of Newark, New Jersey, the Ronson De-Light belongs to an early generation of automatic pocket lighters, sold on the promise “A flip, and it’s lit! Release, and it’s out!” Its compact case held a fuel reservoir and wick, with a flint mechanism to strike the spark. The sparkwheel is now missing, but the original cotton packing remains inside.",
   "The base still reads “PAT’D. OTHER PATS. PDG.” The absence of coin slots in the base screws is an important dating clue: early De-Light models had unslotted screws, while later versions added slots for easier refilling. With advertisements documenting the lighter in 1928 and 1929, this example sits among Ronson’s earliest models. Though its sparkwheel is gone, the cotton offers a rare glimpse of the lighter as it was used nearly a century ago."
  ],
   "photos": [
     {
       "src": "lighter-found.jpg",
       "tag": "As found",
       "full": 1,
       "cap": "The lighter as found, held in the hand before cleaning",
       "credit": "Greater Boston Relic Recovery"
     }
   ],
   "video": "https://www.youtube.com/shorts/VJcM41gl_xA",
  "placeholder": "lighter",
   "inches": 1.55,
   "real": 1.55,
   "gal": [
     {
       "src": "lighter-ref-1.webp",
       "cap": "A similar flip-top lighter lit, with its wick flame burning",
       "credit": "kevin_vintagepa on eBay"
     },
     {
       "src": "lighter-ref-2.webp",
       "cap": "A Ronson De-Light advertisement from Collier’s showing the Standard and Junior models with their oval shields",
       "credit": "American Century Shop on Etsy"
     },
     {
       "src": "lighter-ref-3.webp",
       "cap": "A Ronson De-Light holiday advertisement, “The Gift of Gifts”",
       "credit": "Table Lighters Collectors Guide"
     },
     {
       "src": "lighter-ref-4.webp",
       "cap": "A Ronson De-Light advertisement from The American Magazine, November 1929, comparing the lighter’s movement to a fine watch",
       "credit": "Save a Bundle Books & More on eBay"
     }
   ],
   "flat": [
     {
       "src": "lighter-front.webp",
       "tag": "Front",
       "cap": "The front, scratched and worn after its long burial",
       "credit": "Greater Boston Relic Recovery"
     },
     {
       "src": "lighter-back.webp",
       "tag": "Back",
       "cap": "The back, with the oval shield Ronson used on its Standard and Junior models",
       "credit": "Greater Boston Relic Recovery"
     },
     {
       "src": "lighter-base.webp",
       "tag": "Base",
       "cap": "The base, with its “PAT’D. OTHER PATS. PDG.” stamping and round disc",
       "credit": "Greater Boston Relic Recovery"
     }
   ],
   "type": "other",
   "sortSize": 1.27
 },
 {
   "n": "S. F. Bowser & Co. Brass Padlock",
   "s": "Brass Padlock",
   "sub": "Securing the Early Days of the Petroleum Age",
   "per": "Late 19th to early 20th century, c. 1890–1929",
   "yrs": [1890, 1929],
   "mat": "Brass; shackle missing",
   "f": "Wellesley, Massachusetts · Found December 3, 2026",
   "d": [
   "Stamped “BOWSER,” this small brass warded padlock was made for S. F. Bowser & Co. of Fort Wayne, Indiana, according to a collector’s reference, and its banner-style lettering matches a complete example shown in the references. Unlike modern pin-tumbler locks, a warded lock relies on internal obstructions that let only a properly shaped key turn it. The shackle is missing, but the keyhole and shackle holes remain.",
   "Bowser began with a self-measuring kerosene pump in 1885, helping merchants dispense lamp fuel more safely, and adapted it for gasoline by 1905 as automobiles spread. Whether this lock secured an oil cabinet, a pump enclosure, or other Bowser equipment, it connects us to the early days of commercial fuel dispensing. Found in the woods of Wellesley, it is a small survivor of an industry that transformed everyday life."
  ],
   "photos": [
     {
       "src": "bowser-found.jpg",
       "tag": "As found",
       "full": 1,
       "cap": "The lock as found, still caked in soil",
       "credit": "Greater Boston Relic Recovery"
     },
     {
       "src": "bowser-cleaned-front.webp",
       "tag": "Cleaned · front",
       "cap": "The front after cleaning, with the BOWSER stamping and a few rootlets still clinging to its side",
       "credit": "Greater Boston Relic Recovery"
     }
   ],
   "gal": [
   {"src": "bowser-ref-5.webp", "cap": "A complete Bowser padlock with its shackle and key, stamped in the same lettering", "credit": "Antique Price Guide"},
   {"src": "bowser-ref-1.webp", "cap": "A Bowser Chief Sentry pump in an advertisement, \u201cI like my oil and gasoline from a Bowser\u201d", "credit": "Wikimedia Commons"},
   {"src": "bowser-ref-3.webp", "cap": "A Bowser advertisement for its Chief Sentry pump, \u201cEverywhere! Why?\u201d", "credit": "LiveJournal"},
   {"src": "bowser-ref-2.webp", "cap": "A Saturday Evening Post advertisement, \u201cIf It\u2019s a Bowser, It\u2019s Accurate,\u201d showing the company\u2019s visible pumps", "credit": "OldGas.com"},
   {"src": "bowser-ref-4.webp", "cap": "A Saturday Evening Post advertisement from April 8, 1922, showing Bowser\u2019s Fort Wayne plant", "credit": "Indiana Landmarks"}
  ],
  "model": "bowser-lite.glb",
   "modelHi": "bowser.glb",
   "inches": 1.5,
   "exp": 0.35,
   "env": 0.1,
   "ry": -1.5708,
   "iry": -1.5708,
   "type": "other",
   "sortSize": 1.26
 },
 {
   "n": "Wellesley Dog License Tag",
   "s": "Dog License Tag",
   "sub": "A Wellesley Dog’s License, Lost on a Walk",
   "per": "Early to mid 20th century, 1936",
   "yrs": [1936, 1936],
   "mat": "Brass, probably; iron ring and buckle attached",
   "f": "Wellesley, Massachusetts · Found March 22, 2025",
   "d": [
     "Stamped MASS. DOG LIC. 406 WELLESLEY 1936, this small tag was proof that a Wellesley dog had been licensed by the town for the year. It was found still hanging by a rusty iron ring from a square buckle and hook, which look like the remains of the dog’s collar. The back is blank.",
     "Massachusetts has licensed dogs since 1797, and by 1934 state law required a licensed dog to wear a collar or harness tag showing the license number, the issuing town and the year, just as this one does. Found along an aqueduct in Wellesley, it suggests the spot was a popular place to walk a dog back then, just as it is today. Perhaps dog No. 406 lost its collar mid-stroll, leaving a small trace of a walk taken long ago."
   ],
   "photos": [
     {
       "src": "dogtag-found.jpg",
       "tag": "As found",
       "full": 1,
       "cap": "The tag and buckle as found, held in the hand just after recovery",
       "credit": "Greater Boston Relic Recovery"
     }
   ],
   "flat": [
     {
       "src": "dogtag-assembly-front.webp",
       "tag": "Front",
       "cap": "The front, with the buckle, hook and iron ring still attached",
       "credit": "Greater Boston Relic Recovery"
     },
     {
       "src": "dogtag-assembly-back.webp",
       "tag": "Back",
       "cap": "The blank back of the tag, with the buckle and hook",
       "credit": "Greater Boston Relic Recovery"
     },
     {
       "src": "dogtag-cleaned-front.webp",
       "tag": "Tag close-up",
       "cap": "The stamped tag: MASS. DOG LIC. 406 WELLESLEY 1936",
       "credit": "Greater Boston Relic Recovery"
     }
   ],
    "gal": [
  {"src": "dogtag-ref-1.webp", "cap": "A Massachusetts dog license tag from Middleboro, number 755, dated in the 1940s, recovered on another hunt", "credit": "Greater Boston Relic Recovery"},
  {"src": "dogtag-ref-2.webp", "cap": "A Newton dog license tag dated 1951, stamped in the same MASS. DOG LIC. style, recovered on another hunt", "credit": "Greater Boston Relic Recovery"},
  {"src": "dogtag-ref-3.webp", "cap": "Newton dog license tags in changing shapes, including a doghouse, a triangle and paw-shaped examples from the 2000s and 2010s", "credit": "Greater Boston Relic Recovery"},
  {"src": "dogtag-ref-4.webp", "cap": "More recent dog, cat and rabies tags from several hunts, including an octagonal Wellesley dog license", "credit": "Greater Boston Relic Recovery"},
  {"src": "dogtag-ref-5.webp", "cap": "Modern pet tags, a bone-shaped tag and a heart-shaped 2012 rabies tag from a Natick animal clinic", "credit": "Greater Boston Relic Recovery"}
 ],
 "model": "dogtag.glb",
   "inches": 3.25,
   "real": 3.25,
   "tilt": -0.9,
   "ry": 0,
   "exp": 0.3,
   "type": "other",
   "sortSize": 1.75
 },
 {
   "n": "Boatswain\u2019s Call (Bosun\u2019s Pipe)",
   "s": "Boatswain\u2019s Call",
   "sub": "A Ship\u2019s Shrill Voice, Far from the Sea",
   "per": "Mid-20th century, date uncertain",
   "yrs": [1940, 1969],
   "mat": "Plated brass, probably; brass shows through the worn silver-colored finish",
   "f": "Wellesley, Massachusetts \u00b7 Found November 25, 2025",
   "d": [
     "Also called a bosun\u2019s pipe, this call was made to carry orders across noisy decks. Air blown through the curved tube, or gun, passes over a hollow ball, the buoy, and sounds a piercing note. Opening and closing the hand over the buoy changed the pitch, so a trained sailor could pipe a whole vocabulary of signals. The flat keel beneath holds the call together and carries a ring for a chain or lanyard. Its silver-colored plating has worn through to brass along the keel, collars and buoy.",
     "Naval tradition traces the call on English ships to the Crusades, and by 1485 England\u2019s Lord High Admiral wore one as a badge of rank. Modern communications retired its working role, but it still sounds for ceremonial honors. Found in the woods of Wellesley, this small instrument carries a centuries-old maritime tradition."
   ],
   "photos": [
     {"src": "bosun-found.jpg", "tag": "As found", "full": 1, "cap": "The call as found, held in the hand just after recovery", "credit": "Greater Boston Relic Recovery"}
   ],
   "flat": [
     {"src": "bosun-face.webp", "tag": "Face", "cap": "The keel side, with the gun, collars, buoy and key ring", "credit": "Greater Boston Relic Recovery"},
     {"src": "bosun-side.webp", "tag": "Side", "cap": "Edge-on, showing the tube, buoy and keel", "credit": "Greater Boston Relic Recovery"}
   ],
   "video": "https://www.youtube.com/shorts/SFVDMo2-UVY",
   "gal": [
     {"src": "bosun-ref-1.webp", "cap": "A modern nickel-plated boatswain\u2019s call for comparison", "credit": "Brook Mays Music"},
     {"src": "bosun-ref-2.webp", "cap": "Diagram of how the call is held to sound a low note and a high note", "credit": "Friends of HMCS Haida"},
     {"src": "bosun-ref-3.webp", "cap": "Diagram of the parts: hole, gun, buoy, keel and shackle", "credit": "Friends of HMCS Haida"},
     {"src": "bosun-ref-4.webp", "cap": "A brass and copper boatswain\u2019s call on its chain", "credit": "Wikipedia (ThoKay)"},
     {"src": "bosun-ref-5.webp", "cap": "A sailor piping with a boatswain\u2019s call", "credit": "Wikipedia (Evelyn P. Haywood)"}
   ],
   "model": "bosun.glb",
   "inches": 4.75,
   "real": 4.75,
   "tilt": -0.9,
   "ry": 0,
   "exp": 0.35,
   "type": "other",
   "sortSize": 2.1
 },
 {
 "n": "Esquire “Pony Boy” Cap Gun",
 "s": "Revolver Cap Gun",
 "sub": "A Backyard Gunslinger’s Six-Shooter, 250 Shots Deep",
 "per": "Mid-20th century, probably 1950s–1960s",
 "yrs": [
  1950,
  1969
 ],
 "mfr": "Esquire Novelty Corp., Amsterdam, New York, probably",
 "mat": "Zinc alloy, probably; die-cast, with plastic grips",
 "f": "Wellesley, Massachusetts · Found April 5, 2026",
 "video": "https://www.youtube.com/shorts/cNxDKjMBVLI",
 "d": [
  "Stamped PONY BOY on its engraved frame, this die-cast cap pistol was made to look like a Western hero’s revolver. Scrollwork covers the barrel and frame, and the curved cream grips imitate stag horn. A period card for the same model calls it a “250 Shot Cap Pistol,” loaded with a roll of paper caps that cracked with a sharp report. Though worn by burial, much of its decoration remains visible.",
  "That card names Esquire Novelty Corp. of Amsterdam, New York, which trademarked PONY BOY in 1945, though Esquire sets sometimes paired with Actoy-made guns, so the maker is unconfirmed. At about ten and a half inches, it belongs to the era when Roy Rogers and Gene Autry made cowboys childhood heroes. Found along Wellesley’s aqueduct trail, it recalls children bringing the Old West into their own backyards."
 ],
 "photos": [
  {
   "src": "ponyboy-found.jpg",
   "tag": "As found",
   "full": 1,
   "cap": "The cap gun as found, held in the hand just after recovery",
   "credit": "Greater Boston Relic Recovery"
  }
 ],
 "flat": [
  {
   "src": "ponyboy-marked.webp",
   "tag": "Marked side",
   "cap": "The side stamped PONY BOY on the frame",
   "credit": "Greater Boston Relic Recovery"
  },
  {
   "src": "ponyboy-reverse.webp",
   "tag": "Reverse side",
   "cap": "The reverse side, with engraved barrel and frame",
   "credit": "Greater Boston Relic Recovery"
  }
 ],
 "gal": [
  {
   "src": "ponyboy-ref-1.webp",
   "cap": "A Pony Boy 250 Shot Cap Pistol on its original card from Esquire Novelty Corp., Amsterdam, N.Y., dated c. 1961",
   "credit": "Pioneer Millworks"
  },
  {
   "src": "ponyboy-ref-2.webp",
   "cap": "A pair of Pony Boy revolvers with a matching gun belt and holster",
   "credit": "lashucar (eBay)"
  },
  {
   "src": "ponyboy-ref-3.webp",
   "cap": "A Pony Boy revolver with PONY BOY on the frame and cream stag-pattern grips",
   "credit": "justicesparkes (eBay)"
  },
  {
   "src": "ponyboy-ref-4.webp",
   "cap": "A mid-century Hubley advertisement showing the toy pistols of the day, for context",
   "credit": "advertisingshop (eBay)"
  },
  {
   "src": "ponyboy-ref-5.webp",
   "cap": "Hubley cap pistols in Toys and Novelties, March 1956, for context",
   "credit": "gdawg (eBay)"
  }
 ],
 "model": "ponyboy-lite.glb",
 "modelHi": "ponyboy.glb",
 "inches": 10.5,
 "real": 10.5,
 "tilt": -0.08,
 "ry": 0,
 "exp": 0.5,
 "type": "other",
 "sortSize": 5.4,
  "back": 1,
  "lift": 1.2,
  "x": -1.0
},
 {
  "n": "Wilson Bohannan Padlock",
  "s": "Bohannan Padlock",
  "sub": "A Brooklyn Lock Small Enough for a Keepsake Box",
  "per": "Late 19th to early 20th century, c. 1886–1926",
  "yrs": [
   1886,
   1926
  ],
  "mfr": "Wilson Bohannan Co., Brooklyn, New York",
  "mat": "Bronze or brass, probably; catalog locks of this size are listed as bronze",
  "f": "Wellesley, Massachusetts · Found December 21, 2025",
  "video": "https://www.youtube.com/shorts/iwxMrVKINbI",
  "d": [
   "The shackle is stamped “W. BOHANNAN” on its front and “BROOKLYN N.Y.” on its back, followed by a worn character that may be a size number. The maker’s 1886 catalog listed a small three-quarter-inch lock with the same stamping, so this is probably among the company’s smallest models. The round post inside its keyhole shows it opened with a barrel key. A lock this small suggests a keepsake box, a small trunk or a cabinet, though what it guarded is unknown.",
   "Wilson Bohannan began making padlocks in Brooklyn in 1860 and supplied railroads as well as everyday customers. The company moved to Marion, Ohio, in 1926, so a “BROOKLYN” stamp places this lock before then. Found along the banks of the Charles River, it is a small reminder that even modest possessions once had their own measure of security."
  ],
  "photos": [
   {
    "src": "lock-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The padlock as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "flat": [
   {
    "src": "lock-front.webp",
    "tag": "Front",
    "cap": "The front, with W. BOHANNAN stamped on the shackle above the keyhole",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "lock-back.webp",
    "tag": "Back",
    "cap": "The back, with BROOKLYN N.Y. stamped on the shackle",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "lock-ref-1.webp",
    "cap": "A Wilson Bohannan padlock of the same rounded shape, opened, with its barrel key",
    "credit": "Online auction listing"
   },
   {
    "src": "lock-ref-2.webp",
    "cap": "A larger Bohannan padlock stamped W. BOHANNAN BROOKLYN N.Y. on the shackle, beside its key",
    "credit": "Online auction listing"
   },
   {
    "src": "lock-ref-3.webp",
    "cap": "Wilson Bohannan No. 70 series padlocks, a larger size in the same arc-top family",
    "credit": "antique-padlocks.com"
   }
  ],
  "model": "lock.glb",
  "inches": 0.97,
  "real": 0.97,
  "tilt": -0.08,
  "ry": 0,
  "exp": 0.45,
  "type": "other",
  "sortSize": 0.7,
  "tray": 1
 },
 {
  "n": "“PARIS” Two-Prong Buckle",
  "s": "Paris Buckle",
  "sub": "A Clothing Buckle with Three Stamps and No Known Maker",
  "per": "Mid-19th to early 20th century, date uncertain",
  "yrs": [
   1850,
   1920
  ],
  "mat": "Iron or steel, probably; heavily corroded, with brass-colored flecks at the prong pivots",
  "f": "Wellesley, Massachusetts · Found December 21, 2025",
  "video": "https://www.youtube.com/shorts/iwxMrVKINbI",
  "d": [
   "One face of this buckle is stamped “SOLITUDE” across its middle bar, with what looks like “G. & Co.” beneath a small crown along the top. The other face carries “PARIS” on its central bar and a worn number along the lower edge that may read “1859,” though its meaning is unclear. Two pointed prongs were meant to grip fabric or a strap, which suggests a clothing adjuster, though its exact use is uncertain.",
   "A similar “PARIS” buckle, also numbered, points to a commercial pattern whose maker remains untraced. Corrosion has taken most of the surface, leaving only a few brassy flecks near the prongs. Found along the banks of the Charles River, it is a reminder of the small hardware that once held everyday clothing together."
  ],
  "photos": [
   {
    "src": "paris-buckle-found.jpg",
    "tag": "As found",
    "full": 1,
    "cap": "The buckle as found, held in the hand just after recovery",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "flat": [
   {
    "src": "paris-buckle-front.webp",
    "tag": "SOLITUDE side",
    "cap": "The face stamped SOLITUDE, with a crowned G. & Co. mark along the top",
    "credit": "Greater Boston Relic Recovery"
   },
   {
    "src": "paris-buckle-back.webp",
    "tag": "PARIS side",
    "cap": "The face stamped PARIS, with a worn number along the lower edge",
    "credit": "Greater Boston Relic Recovery"
   }
  ],
  "gal": [
   {
    "src": "paris-buckle-ref-1.webp",
    "cap": "A similar buckle stamped PARIS, with a number along its lower edge",
    "credit": "East Coast Relics (Worthpoint)"
   },
   {
    "src": "paris-buckle-ref-2.webp",
    "cap": "Another PARIS buckle with the same two-prong layout, its stamp worn but still legible",
    "credit": "East Coast Relics"
   }
  ],
  "model": "paris-buckle.glb",
  "inches": 1.125,
  "real": 1.125,
  "tilt": -0.9,
  "ry": 0,
  "exp": 0.45,
  "type": "other",
  "sortSize": 0.74,
  "tray": 1
 }
];
