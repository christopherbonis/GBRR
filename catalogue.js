/* ==========================================================================
   CATALOGUE  -  every label in the museum lives in this file.
   Edit the text, save, refresh the page. Keep the quote marks and commas.
   One block { ... } per object, in the order they get catalogue numbers 1, 2, 3...

   n           object name (also printed on the brass-edged plaque)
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
   ========================================================================== */
window.CATALOGUE = [
  {
    "n": "Ox Shoe",
    "sub": "A Relic of Wellesley's Farming Past",
    "per": "19th century; possibly c. 1800–1860",
    "mat": "Iron, probably wrought",
    "f": "Wellesley, Massachusetts (then West Needham) · Found November 12, 2026",
    "d": [
      "Found just off a trail in what is now woodland, this heavily corroded ox shoe offers a glimpse of Wellesley's agricultural past. Before the landscape became familiar as today's patchwork of neighborhoods and forests, much of the area was working farmland. Oxen were indispensable to New England farmers, hauling timber, moving heavy loads, and dragging stones cleared from fields to build the stone walls that still cross the countryside.",
      "The shoe's deeply pitted surface and patches of surviving iron corrosion reflect its long burial in the ground. Cleaning has revealed more of its original shape and the features by which it was fitted to an ox's cloven hoof. It is a small but tangible reminder of the animals, labor, and everyday work that helped shape the landscape around us."
    ],
    "video": "https://youtube.com/shorts/YiCC6mjXuG8",
    "photos": [
      {
        "src": "ox-shoe-found-1.jpg",
        "tag": "As found",
        "full": 1,
        "cap": "The ox shoe fresh from the ground, front face, before cleaning",
        "credit": "Greater Boston Relic Recovery"
      },
      {
        "src": "ox-shoe-cleaned-1.webp",
        "tag": "Cleaned",
        "cap": "The ox shoe after cleaning, front face",
        "credit": "Greater Boston Relic Recovery"
      },
      {
        "src": "ox-shoe-found-2.jpg",
        "tag": "As found",
        "full": 1,
        "cap": "The ox shoe fresh from the ground, reverse face, before cleaning",
        "credit": "Greater Boston Relic Recovery"
      },
      {
        "src": "ox-shoe-cleaned-2.webp",
        "tag": "Cleaned",
        "cap": "The ox shoe after cleaning, reverse face, showing the raised rim and curved profile",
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
    "x": -1.7,
    "ry": 0,
    "back": 1
  },
  {
    "n": "Ford Model T Front Hubcap",
    "sub": "A Small Piece of the Automobile Age",
    "per": "c. 1912–1916",
    "mat": "Brass, likely",
    "f": "Weston, Massachusetts · Found June 3, 2025",
    "d": [
      "Bearing the familiar Ford script and the words \"Made in U.S.A.,\" this hubcap is characteristic of the early Model T era. Its design belongs to a style introduced around 1912, when Ford began adding the American-made inscription beneath its signature. The cap was more than a decorative fitting: screwed onto the wheel hub, it helped keep dirt out and grease in, protecting the working components within. When discovered, it still contained its old grease, a remarkable surviving trace of its original purpose. That residue was subsequently cleaned away, revealing the stamped lettering and worn surface beneath.",
      "Found in a small Weston park, the hubcap recalls a period when the automobile was beginning to reshape American life. Introduced in 1908, the Model T brought motoring within reach of an expanding public through mass production and steadily declining prices. Weston had recorded its first automobile in 1900, then still an expensive novelty. In the decades that followed, the automobile helped transform the town from its earlier rural and estate character toward the suburban community we recognize today."
    ],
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
    "x": -0.8,
    "ry": 0,
    "back": 1
  },
  {
    "n": "Colonial Shoe Buckle Frame",
    "sub": "A Familiar Fastener from Colonial New England",
    "per": "Mid-to-late 18th century, c. 1750–1800",
    "mat": "Copper alloy, likely brass",
    "f": "Newton, Massachusetts · Found March 16, 2025",
    "d": [
      "Recovered from the woods of Newton, this curved metal frame once formed the decorative centerpiece of an eighteenth-century shoe buckle. Long before sewn-in laces became commonplace, detachable buckles secured the leather straps, or latchets, of everyday footwear. Worn by men, women, and children, they were both practical fasteners and expressions of personal fashion, ranging from simple everyday fittings to elaborate displays of wealth and status.",
      "The surviving frame is made of copper alloy, probably brass, while its central fastening assembly is missing. This mechanism, known as the chape, included iron or steel components that held the moving tongue used to secure the shoe. Their loss has left only the frame and small attachment points behind. The buckle recalls a time when Newton was a collection of colonial villages, farms, and rural homesteads, and an ordinary article of dress was also a small expression of eighteenth-century style."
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
    "x": 0.0,
    "ry": 0.2,
    "tilt": 1.0,
    "back": 1
  },
  {
    "n": "Conestoga-Style Harness Bell",
    "sub": "The Sound of an Earlier Rural Landscape",
    "per": "19th century; possibly c. 1800–1900",
    "mat": "Copper alloy, possibly tombac (unconfirmed); iron clapper, missing",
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
        "credit": "Uncharted Lancaster (Uncharted_Lancaster_also)"
      },
      {
        "src": "bell-ref-2.webp",
        "cap": "A team of horses in harness beside a covered Conestoga-style wagon and a barn, in an undated historic photograph",
        "credit": "Uncharted Lancaster (Uncharted_Lancaster_too)"
      },
      {
        "src": "bell-ref-3.webp",
        "cap": "A set of five harness bells on an iron frame, displayed with period harness and wagons; the partly visible tag appears to read A. Hersh, New Danville, late 1800s",
        "credit": "Uncharted Lancaster (Uncharted_Lancaster_as_well)"
      },
      {
        "src": "bell-ref-4.webp",
        "cap": "A restored Conestoga wagon with its blue body, red running gear and canvas cover",
        "credit": "Uncharted Lancaster (Uncharted_Lancaster)"
      }
    ],
    "d": [
      "Often called a Conestoga bell, this small harness bell was designed to be attached to the equipment of working horses. Bells of this type were commonly associated with the teams pulling freight wagons, where their ringing announced an approaching wagon along roads and trade routes. Similar bells, however, were also used with farm animals and other working harnesses, making it impossible to attribute this example to a particular vehicle or purpose. Its body appears to be made of tombac, a copper-zinc alloy, while the iron clapper that once produced its distinctive sound is missing, likely lost to corrosion.",
      "Found on an old farm property in Middleborough, Massachusetts, the bell recalls a time when horses were essential to agricultural and commercial life. Its familiar association with Conestoga wagons also evokes the traditions of the teamsters who drove them, including the popular expression \"I'll be there with bells on.\" Whether it accompanied a freight wagon or a local farm team, this small artifact represents the sounds and working animals of an earlier rural landscape."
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
    "inches": 2.28,
    "exp": 0.38,
    "placeholder": "bell",
    "x": 0.75,
    "ry": 0,
    "back": 1
  },
  {
    "n": "Traveling Teller Coin Bank",
    "sub": "A Savings Habit Kept Under a Local Bank's Name",
    "per": "1920s–1930s",
    "mat": "Metal construction with plated exterior; precise alloy unconfirmed",
    "mfr": "Earl Service for Banks · Melrose, Massachusetts",
    "f": "Wellesley, Massachusetts · Found January 23, 2026",
    "gal": [
      {
        "src": "bank-ref-1.jpg",
        "cap": "342 Washington Street, built in 1928 for the Wellesley Trust Company and designed by Benjamin Proctor Jr., shown here in 1974 with its Norfolk County Trust Company signage",
        "credit": "Wellesley Historical Society Photograph Collection, photograph by B. Bucknam (B._Bucknam_for_Wellesley_Historical_Society)"
      },
      {
        "src": "bank-ref-2.webp",
        "cap": "The Townsman, November 9, 1928: \"Trust Company's New Quarters Ready Dec. First,\" with the new building's vault reinforcement under construction",
        "credit": "The Townsman, Wellesley, Mass., November 9, 1928 (Screenshot_2026-12-15_144137)"
      }
    ],
    "d": [
      "Bearing the name of the Wellesley Trust Company, this registering coin bank was manufactured by Earl Service for Banks of Melrose, Massachusetts. Designed to organize and record savings, it contained separate compartments for different coin denominations, with graduated markings that allowed the owner to calculate the accumulated value. Its numbered identification and distinctive mechanism reflect an era when banks encouraged personal saving through practical, institution-branded devices. The design was patented by Donald F. Earl in 1929, during a period when registering coin banks were popular household savings tools.",
      "Found near a pond in Wellesley, this small object recalls the history of local banking and the institution whose name it bears. Established in 1923, the Wellesley Trust Company initially operated from the DeFazio Block before moving into its purpose-built building at the corner of Washington Street and Abbott Road in 1928. It served the community for four decades before consolidating with Norfolk County Trust Company in 1963. This modest savings bank preserves a tangible connection to a once-independent Wellesley financial institution."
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
    "x": 1.75,
    "ry": 0,
    "back": 1
  }
];
