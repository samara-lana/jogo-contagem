// Plan of Praça Presidente Tancredo Neves, traced over 2026 satellite imagery.
// Points are zoom-21 map pixels; toWorld turns them into metres (x east, z south).
const METRES_PER_PIXEL = 0.0702
const ORIGIN = [1900, 1900]

export const toWorld = ([px, pz]) => [
  (px - ORIGIN[0]) * METRES_PER_PIXEL,
  (pz - ORIGIN[1]) * METRES_PER_PIXEL,
]
export const metres = (pixels) => pixels * METRES_PER_PIXEL

// Walking track, in running order (anticlockwise). The stretch between the round
// plaza and the open plaza is hidden by the canopy in every image: it is a guess.
export const TRACK = [
  [1353, 1305], [1380, 1410], [1450, 1495], [1560, 1560], [1720, 1610], [1900, 1650], [2080, 1690],
  [2220, 1740], [2305, 1820], [2342, 1940], [2350, 2100], [2350, 2300], [2352, 2500], [2352, 2640],
  [2370, 2760], [2410, 2880], [2490, 2970], [2590, 3010], [2690, 2985], [2742, 2920], [2735, 2840],
  [2690, 2740], [2620, 2530], [2550, 2330], [2485, 2130], [2430, 1970], [2395, 1870], [2335, 1750],
  [2230, 1645], [2090, 1560], [1940, 1480], [1835, 1410], [1790, 1310], [1765, 1210], [1690, 1125],
  [1570, 1090], [1450, 1125], [1375, 1205],
]

export const PARK = [
  [614, 824], [952, 1232], [1112, 1380], [1408, 1760], [1504, 1952], [2544, 3288], [2672, 3376],
  [3376, 3040], [3384, 2864], [2940, 1700], [2704, 1112], [1571, 456],
]

export const ROUND_PLAZA = { center: [1570, 1305], radius: 215 }
export const SKATE_AREA = [
  [930, 960], [1130, 850], [1200, 855], [1420, 870], [1500, 960], [1462, 1052], [1378, 1110], [1316, 1200], [1200, 1219], [1130, 1230], [1076, 1193], [1000, 1140], [960, 1110],
]
// The bowl is dug out of the slab: this is its lip, a kidney with its waist on the side of the street.
export const SKATE_BOWL = [
  [1100, 943], [1151, 946], [1187, 985], [1190, 1041], [1140, 1086], [1077, 1127], [1038, 1133], [1000, 1106], [976, 1070], [989, 1030], [1033, 1014], [1074, 1030], [1096, 1018], [1073, 982],
]
/** Radius of the transition and depths below the slab, in metres. */
export const BOWL_FLOOR = { radius: 1.48, near: [1190, 1.54], far: [985, 1.63] }
/** Where skaters go: along the far wall of the bowl (which points of its lip), and round on the slab (position and radius). */
export const BOWL_WALK = [29, 54]
export const SKATE_LINE = [1350, 1010, 44]
export const OPEN_PLAZA = [
  [1720, 2320], [1985, 1975], [2060, 1850], [2190, 1815], [2330, 1830], [2560, 1880], [2600, 1990], [2420, 2010], [2325, 2120],
  [2325, 2330], [2160, 2260], [1960, 2520],
]
export const PLAYGROUND = [
  [2385, 2580], [2650, 2500], [2740, 2790], [2720, 2900], [2600, 2960], [2480, 2920], [2400, 2800],
]
export const PLAY_CIRCLES = [
  { kind: 'fish', at: [2558, 2632], radius: 50, color: 0x3d5573 },
  { kind: 'springs', at: [2440, 2632], radius: 27, color: 0x8d4238 },
  { kind: 'orbit', at: [2595, 2722], radius: 30, color: 0x54417e },
  { kind: 'swings', at: [2480, 2765], radius: 48, color: 0xb9ad52 },
  { kind: 'slide', at: [2600, 2850], radius: 38, color: 0x54417e },
]
export const COURTS = [
  [[2604, 2090], [2761, 2544], [3104, 2425], [2946, 1972]],
  [[2800, 2604], [2950, 3014], [3301, 2886], [3150, 2475]],
]
export const PETECA_COURTS = [
  [[1762, 670], [1960, 755], [1910, 871], [1712, 786]],
  [[2001, 777], [2215, 869], [2170, 973], [1957, 880]],
]
export const COURT_WALK = [[2560, 2075], [2600, 2075], [2960, 3000], [2900, 3025]]
// Brick floor between the grass bank and the corner of the first court.
export const COURT_CORNER = [[2560, 1870], [2700, 1790], [2760, 2030], [2600, 2085], [2552, 1990]]
export const BANDSTAND = { at: [2011, 1117], yard: 135 }
// The pool at the foot of the waterfall. Moved 2 m off the track, whose exact line here is a guess.
export const LAKE = [
  [2032, 1401], [2053, 1369], [2095, 1362], [2106, 1390], [2103, 1428], [2132, 1441], [2167, 1423],
  [2210, 1454], [2213, 1495], [2162, 1519], [2105, 1524], [2047, 1506], [2023, 1466],
].map(([x, z]) => [x + 15, z - 26])
export const LAKE_CENTER = [2125, 1424]
export const TERRACE = [
  [2330, 1420], [2560, 1300], [2630, 1430], [2735, 1660], [2700, 1790], [2560, 1870], [2450, 1690], [2380, 1560],
]

// ---- levels, in metres above the track
//
// The square has two floors. Up: track, playground, round and open plazas, skate park. Down: courts, bandstand,
// lake, peteca courts and the terrace between them. The street behind it all is lower still. Depths come from a
// 30 m satellite elevation model checked against photos, so they are approximate.

/** The lower floor: height by the bandstand and by the courts, and the map rows between which it slopes. */
export const LOWER_FLOOR = { north: -3, south: -4, between: [1400, 1960] }
/** Outline of the lower floor along its brink: map position, and the metres the ground takes to come down from there. */
export const LOWER = [
  [2790, 3600, 6], [2800, 3100, 6], [2792, 2965, 5], [2785, 2868, 5],
  // bleachers, stairs, bleachers: the ground comes down under the pavers, hidden by the concrete
  [2764, 2862, 5.2], [2698, 2695, 5.2], [2650, 2549, 5.2], [2634, 2536, 1.5], [2562, 2328, 1.5], [2568, 2309, 5.2], [2513, 2142, 5.2],
  // grass bank, with the east stairs in it
  [2529, 2127, 5], [2481, 1987, 5.5], [2417, 1830, 2], [2397, 1795, 1.7], [2381, 1760, 2], [2384, 1747, 4], [2287, 1636, 5.5], [2162, 1551, 5],
  // waterfall
  [2135, 1541, 1.9], [2034, 1487, 1.9],
  [2010, 1470, 4.5], [1901, 1409, 4.5], [1847, 1344, 4.5], [1821, 1251, 4.5], [1808, 1244, 4.6], [1788, 1172, 4.6],
  // retaining wall of the round plaza
  [1754, 1122, 1.3], [1698, 1080, 1.3], [1635, 1056, 1.3], [1568, 1047, 1.3], [1526, 1052, 1.3], [1497, 1012, 3],
  [1525, 930, 5], [1480, 800, 10],
  // along the ramp the land goes down as gently as the ramp does
  [1415, 690, 28], [1570, 510, 28], [1700, 360, 28], [1700, 100, 10], [3950, 100, 6], [3950, 3600, 6],
]
/** Where the square ends and the ground goes to the level of the streets, same format. The short runs are walls. */
export const GROUNDS = [
  [-300, 960, 5], [640, 915, 5], [1540, 560, 5], [1575, 485, 1.3], [2650, 1107, 1.3], [2753, 1363, 1.3], [2660, 1415, 7], [2752, 1615, 7], [2790, 1698, 7],
  [2885, 1722, 1.3], [3333, 2884, 1.3], [3325, 2905, 5], [2607, 3274, 5], [2540, 3420, 5], [2400, 3700, 5], [-300, 3700, 5],
]
/** Walls round the lower floor: ends, metres above the floor inside, and whether an iron railing stands on top. */
export const WALLS = [
  { from: [1575, 485], to: [1790, 609], height: 3.9 },
  { from: [1790, 609], to: [2650, 1107], height: 2.3 },
  { from: [2650, 1107], to: [2753, 1363], height: 2.3 },
  { from: [2885, 1722], to: [3333, 2884], height: 0.5, railing: true },
]
/** The half of the open plaza by city hall stands a little higher, over a low wall between `from` and `to`. */
export const RAISED = { height: 1.2, outline: [[1720, 2320, 5], [1940, 2074, 1.3], [2085, 2044, 1.3], [2144, 2271, 1.3], [1960, 2520, 5]], from: [1937, 2060], to: [2096, 2028] }
/** Straight stairs: middle of the first and the last step, metres wide, and the heights they join. */
export const STAIRS = {
  east: { top: [2363, 1818], foot: [2475, 1756], landing: 3.2, width: 4.2, from: 0, to: -3.7 },
  // it comes down towards whoever runs by, so its steps are seen face on
  courts: { top: [2613, 2348], foot: [2650, 2454], width: 1.6, from: 0, to: -4 },
  bandstand: { top: [1806, 1199], foot: [1872, 1170], width: 2.6, from: 0, to: -3 },
  plaza: { top: [2017, 2044], foot: [2008, 1999], width: 7, from: 1.2, to: 0 },
  street: { top: [2772, 1619], foot: [2866, 1576], width: 3, from: -3.32, to: -7.45 },
  skate: { top: [980, 1226], foot: [1038, 1180], width: 2.6, from: 2.2, to: 0.89 },
}
// These follow the track: `from` and `to` are metres along it, `inner` and `outer` metres to the right of its centre.
/** Concrete at track level between the pavers and the drop. */
export const LEDGES = [
  { from: 189.5, to: 243, inner: 1.9, outer: 2.9 }, { from: 227, to: 229, inner: 2.9, outer: 4.6 }, { from: 265.8, to: 270.2, inner: 1.9, outer: 2.9 },
  { from: 329, to: 332, inner: 1.9, outer: 2.9 }, { from: 332, to: 350.6, inner: 1.9, outer: 4.7 },
]
export const BLEACHERS = { stretches: [[189.5, 214.5], [229, 243]], inner: 2.9, tread: 0.66, rise: 0.5, tiers: 7 }
/** Wide and straight, from the pavement at the north tip down past the peteca courts to the bandstand's yard. */
export const RAMP = { top: [1455, 640], foot: [1785, 920], width: 5.5, from: -0.4, to: -3 }
/** The waterfall springs at the brink beside the track and comes down along the bank, over three steps, into the pool. */
export const WATERFALL = { top: [2058, 1480], towards: [2140, 1449] }
export const LOWER_PATHS = [
  [[1979, 1243], [2022, 1275], [2171, 1289], [2307, 1322], [2404, 1374], [2486, 1449], [2558, 1535], [2593, 1701]],
  [[2475, 1756], [2593, 1701], [2772, 1619]],
  [[1804, 877], [1893, 1066], [1880, 1170]],
]
// The square basin that shows in the middle of the open plaza.
export const FOUNTAIN = [2138, 1930]
// A small dark object by the street side of the plaza: taken for the bust.
export const BUST = [1850, 2275]
// Benches: map position and turn.
export const BENCHES = [
  [1500, 1030, 0], [1669, 1062, 0.3], [1300, 1240, 1.4], [2296, 2262, 1.57], [2296, 2316, 1.57], [2412, 2440, -1.57], [2560, 2520, 1.2], [2510, 2400, 1.2],
  [2250, 2010, 2.4], [2052, 1752, 3], [1880, 1500, 2.6], [1440, 1560, 2.4], [2000, 1580, 0.3],
]
export const PICNIC = [1285, 1395]
// On the pavement behind the railing, above the track.
export const HOT_DOG = [1290, 1674]

export const CITY_HALL = {
  front: [[1005, 2076], [1727, 3044]],
  back: [[542, 2422], [1265, 3389]],
  link: [1155, 2822],
  entrance: [1381, 2579],
}
export const HALL_LAWN = [[1290, 1960], [1700, 2440], [2110, 2930], [1770, 3060], [1000, 2070]]

// `heights` go with the points, in metres above the track.
export const ROADS = [
  { name: 'Rua Domingos Diniz Moreira', width: 9, heights: [2.2, 2.2, 2.2, 2.2, 2.2, 2.2, 2.2, 2.2], points: [[100, 295], [508, 816], [950, 1377], [1338, 1876], [1691, 2322], [2123, 2854], [2395, 3253], [2554, 3400]] },
  { name: 'Rua Tenente Romualdo', width: 7, heights: [2.2, 0.4, -0.4, -4, -7], points: [[508, 816], [1000, 625], [1424, 455], [1930, 255], [2389, 74]] },
  { name: 'Rua Antônio José Costinha', width: 7, heights: [-7, -7.3, -7.5, -7.5, -7], points: [[2389, 74], [2700, 893], [3018, 1729], [3240, 2370], [3470, 3016]] },
  { name: 'Rua Dona Herculina', width: 9, heights: [2.2, 2.2, 1.6, -7, -8, -8.5], points: [[1645, 3872], [2348, 3564], [2682, 3420], [3458, 3016], [4366, 2604], [5000, 2330]] },
  { name: 'Rua Geraldo Magela Belém', width: 7, heights: [-7.5, -8, -8.5], points: [[3071, 1866], [3975, 1532], [4865, 1111]] },
]
export const STREET = [[950, 1377], [2123, 2854]]

// kind, map position, scale
export const TREES = [
  // the dark mass of big figs between the plazas
  ...[[1500, 1660], [1610, 1745], [1700, 1500], [1760, 1720], [1850, 1560], [1880, 1770], [1960, 1590], [2040, 1790],
    [2330, 1150], [2150, 1600], [2180, 1810], [1980, 1850], [1864, 1336], [2372, 1545], [1720, 1840]].map((at, i) => ['fig', at, 1 + ((i * 37) % 10) / 34]),
  // row beside Rua Antônio José Costinha
  ...[[2290, 1080], [2400, 1040], [2500, 1130], [2585, 1125], [2662, 1240], [2580, 1240], [2733, 1536], [2808, 1720], [2700, 1720], [2917, 1906], [2850, 1790], [2998, 2077],
    [3063, 2245], [3121, 2393], [3177, 2510], [3223, 2630], [3251, 2714], [3285, 2811], [3304, 2939], [3180, 3040], [2700, 1400]].map((at, i) => ['round', at, 0.9 + ((i * 53) % 10) / 22]),
  // gardens and yards across the street below
  ['round', [3150, 1590], 1.35], ['round', [3215, 1700], 1.1], ['round', [3440, 2360], 0.8], ['palm', [3290, 2130], 0.8],
  // playground shade, south corner
  ...[[2420, 2660], [2330, 2860], [2300, 2960], [2440, 3060], [2560, 3090], [2690, 3080], [2800, 2990], [2550, 2880], [2360, 3060], [2500, 3180], [2640, 3200], [2820, 3130]].map((at, i) => ['round', at, 0.85 + ((i * 29) % 10) / 25]),
  // trees that flower pink and lilac
  ...[[2420, 2400], [2440, 2520], [2230, 2420], [2715, 1950], [1935, 1010], [1600, 880], [2497, 1922], [1080, 1250], [2640, 1900]].map((at) => ['flower', at, 0.9]),
  // small enough to look down on from the track
  ['flower', [2676, 2404], 0.66],
  ...[[1240, 924], [1330, 1130], [1060, 800], [1160, 740], [1290, 700], [1350, 650], [880, 850], [1500, 830], [1590, 885], [1900, 970], [1885, 1262]].map((at, i) => ['round', at, 0.75 + ((i * 41) % 10) / 28]),
  // palms along the open plaza and by the lake
  ...[[1745, 2145], [1800, 2100], [1860, 2060], [1904, 2039], [1972, 1909], [1960, 2345], [2030, 2290], [2110, 2250], [2240, 2100], [2280, 1990], [2130, 1310], [2200, 1300], [2090, 1270], [1960, 1290],
    [1980, 2650]].map((at, i) => ['palm', at, 0.85 + ((i * 31) % 10) / 24]),
  // woods beside city hall
  ...[[900, 1650], [1000, 1760], [1100, 1870], [1180, 1970], [860, 1500], [780, 1400], [620, 1200], [700, 1130], [560, 1040], [470, 960], [640, 1480], [800, 1880], [980, 1950], [700, 1720], [500, 1300], [470, 1650]].map((at, i) => ['round', at, 1.15 + ((i * 23) % 10) / 20]),
  // city hall garden
  ...[[1650, 2830], [1880, 2900], [1980, 2980], [2090, 3050], [1240, 2010]].map((at, i) => ['round', at, 0.8 + ((i * 17) % 10) / 24]),
]
