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
                 { "src": "images/file.jpg", "cap": "caption", "credit": "who made it" }
   model       path to the 3D scan, e.g. "models/ox-shoe.glb"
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
    "f": "Wellesley, Massachusetts (then West Needham) · Found November 19, 2026",
    "d": [
      "Found just off a trail in what is now woodland, this heavily corroded ox shoe offers a glimpse of Wellesley's agricultural past. Before the landscape became familiar as today's patchwork of neighborhoods and forests, much of the area was working farmland. Oxen were indispensable to New England farmers, hauling timber, moving heavy loads, and dragging stones cleared from fields to build the stone walls that still cross the countryside.",
      "The shoe's deeply pitted surface and patches of surviving iron corrosion reflect its long burial in the ground. Cleaning has revealed more of its original shape and the features by which it was fitted to an ox's cloven hoof. It is a small but tangible reminder of the animals, labor, and everyday work that helped shape the landscape around us."
    ],
    "video": "https://youtube.com/shorts/YiCC6mjXuG8",
    "photos": [
      {
        "src": "images/ox-shoe-photo-1.jpg",
        "cap": "The ox shoe as found: the spotted, corroded face",
        "credit": "Greater Boston Relic Recovery"
      },
      {
        "src": "images/ox-shoe-photo-2.jpg",
        "cap": "The ox shoe, reverse face, showing the raised rim and curved profile",
        "credit": "Greater Boston Relic Recovery"
      }
    ],
    "gal": [
      {
        "src": "images/ox-shoe-ref-1.jpg",
        "cap": "Painting of an ox held in a shoeing frame while a farrier works on its hooves",
        "credit": "The Living Rock Studios"
      },
      {
        "src": "images/ox-shoe-ref-2.jpg",
        "cap": "Corroded iron ox shoes, photographed with a centimeter scale",
        "credit": "National Museum of the American Indian"
      },
      {
        "src": "images/ox-shoe-ref-3.jpg",
        "cap": "A matched pair of ox shoes, one made for each side of the cloven hoof",
        "credit": "McClung Museum of Natural History & Culture"
      },
      {
        "src": "images/ox-shoe-ref-4.jpg",
        "cap": "Ox shoes being nailed onto a hoof",
        "credit": "Well Looka Here with Carmen Legge"
      },
      {
        "src": "images/ox-shoe-ref-5.jpg",
        "cap": "A pair of ox shoes mounted on a board beside a typed museum note",
        "credit": "The Portal to Texas History"
      }
    ],
    "model": "models/ox-shoe.glb",
    "inches": 4.5,
    "exp": 0.42,
    "x": -1.5,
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
        "src": "images/hubcap-photo.jpg",
        "cap": "The cap after cleaning, showing the stamped Ford script and “Made in U.S.A.”",
        "credit": "Greater Boston Relic Recovery"
      }
    ],
    "gal": [
      {
        "src": "images/hubcap-ref-1.jpg",
        "cap": "A Model T wheel hub fitted with a polished Ford hub cap",
        "credit": "Model T Ford Fix"
      },
      {
        "src": "images/hubcap-ref-2.jpg",
        "cap": "Four polished Model T hub caps bearing the Ford script",
        "credit": "Iron Trap Garage"
      },
      {
        "src": "images/hubcap-ref-3.jpg",
        "cap": "Illustrated parts plate of Model T wheels and hardware, including a Ford hub cap",
        "credit": "Model T Ford Fix"
      },
      {
        "src": "images/hubcap-ref-4.jpg",
        "cap": "A Model T touring car with a brass radiator",
        "credit": "Classic Auto Mall"
      },
      {
        "src": "images/hubcap-ref-5.jpg",
        "cap": "A period Ford brochure showing the Touring, Fordor Sedan, Runabout and Coupe",
        "credit": "MotorCities"
      }
    ],
    "model": "models/model-t-hubcap.glb",
    "native": 1,
    "exp": 0.45,
    "x": 0,
    "ry": 0,
    "back": 1
  },
  {
    "n": "Colonial Shoe Buckle Frame",
    "sub": "A Familiar Fastener from Colonial New England",
    "per": "Mid-to-late 18th century, c. 1750–1800",
    "mat": "Copper alloy, likely brass",
    "f": "Newton, Massachusetts",
    "cond": "Incomplete; fastening mechanism missing",
    "d": [
      "Recovered from the woods of Newton, this curved metal frame once formed the decorative centerpiece of an eighteenth-century shoe buckle. Long before sewn-in laces became commonplace, detachable buckles secured the leather straps, or latchets, of everyday footwear. Worn by men, women, and children, they were both practical fasteners and expressions of personal fashion, ranging from simple everyday fittings to elaborate displays of wealth and status.",
      "The surviving frame is made of copper alloy, probably brass, while its central fastening assembly is missing. This mechanism, known as the chape, included iron or steel components that held the moving tongue used to secure the shoe. Their loss has left only the frame and small attachment points behind. The buckle recalls a time when Newton was a collection of colonial villages, farms, and rural homesteads, and an ordinary article of dress was also a small expression of eighteenth-century style."
    ],
    "photos": [
      {
        "src": "images/buckle-photo.jpg",
        "cap": "The surviving frame, with its fastening mechanism missing",
        "credit": "Greater Boston Relic Recovery"
      }
    ],
    "gal": [
      {
        "src": "images/buckle-ref-1.jpg",
        "cap": "Diagram naming the parts of a shoe buckle: frame, chape, pin, tongue and spike",
        "credit": "Cloverfields Preservation Foundation"
      },
      {
        "src": "images/buckle-ref-2.jpg",
        "cap": "A recovered rectangular shoe buckle retaining its chape, tongue and spikes",
        "credit": "RelicRiley"
      },
      {
        "src": "images/buckle-ref-3.jpg",
        "cap": "A rectangular buckle with engraved decoration and its fastening intact, shown with two smaller recovered buckles",
        "credit": "ArchaicAxolotl"
      },
      {
        "src": "images/buckle-ref-4.jpg",
        "cap": "A recovered buckle with a patterned border and surviving fastening parts",
        "credit": "Garrett Metal Detectors"
      },
      {
        "src": "images/buckle-ref-5.jpg",
        "cap": "Leather shoes of the period style fitted with decorative buckles",
        "credit": "Crazy Crow"
      }
    ],
    "placeholder": "frame",
    "x": 1.5,
    "ry": 0.2,
    "back": 1
  }
];
