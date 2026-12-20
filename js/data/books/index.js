// Konyvtar: osszes hosszu konyv. Uj konyv: kulon fajl, ide importalni.
import { parseBook, bookVocab } from './parse.js';
import { FOG_LANE } from './a1_fog_lane.js';
import { FOG_LANE_2 } from './a1_fog_lane_2.js';
import { FOG_LANE_3 } from './a1_fog_lane_3.js';
import { FOG_LANE_4 } from './a1_fog_lane_4.js';
import { DRAGON_EGG } from './a1_dragon_egg.js';
import { DRAGON_EGG_2 } from './a1_dragon_egg_2.js';
import { DRAGON_EGG_3 } from './a1_dragon_egg_3.js';
import { TOWER } from './b1_tower_1.js';
import { TOWER_2 } from './b1_tower_2.js';
import { TOWER_3 } from './b1_tower_3.js';
import { TOWER_4 } from './b1_tower_4.js';
import { TOWER_5 } from './b1_tower_5.js';
import { TOWER_6 } from './b1_tower_6.js';
import { IRIS } from './b2_iris_1.js';
import { IRIS_2 } from './b2_iris_2.js';
import { IRIS_3 } from './b2_iris_3.js';
import { IRIS_4 } from './b2_iris_4.js';
import { IRIS_5 } from './b2_iris_5.js';
import { IRIS_6 } from './b2_iris_6.js';
import { IRIS_7 } from './b2_iris_7.js';
import { IRIS_8 } from './b2_iris_8.js';
import { IRIS_9 } from './b2_iris_9.js';
import { IRIS_10 } from './b2_iris_10.js';
import { IRIS_11 } from './b2_iris_11.js';
import { IRIS_12 } from './b2_iris_12.js';
import { IRIS_13 } from './b2_iris_13.js';
import { IRIS_14 } from './b2_iris_14.js';
import { IRIS_15 } from './b2_iris_15.js';
import { IRIS_16 } from './b2_iris_16.js';
import { IRIS_17 } from './b2_iris_17.js';
import { IRIS_18 } from './b2_iris_18.js';
import { IRIS_19 } from './b2_iris_19.js';
import { IRIS_20 } from './b2_iris_20.js';
import { IRIS_21 } from './b2_iris_21.js';
import { IRIS_22 } from './b2_iris_22.js';
import { IRIS_23 } from './b2_iris_23.js';
import { IRIS_24 } from './b2_iris_24.js';
import { MEMORY } from './b2_memory_1.js';
import { MEMORY_2 } from './b2_memory_2.js';
import { MEMORY_3 } from './b2_memory_3.js';
import { MEMORY_4 } from './b2_memory_4.js';
import { MEMORY_5 } from './b2_memory_5.js';
import { MEMORY_6 } from './b2_memory_6.js';
import { MEMORY_7 } from './b2_memory_7.js';
import { MEMORY_8 } from './b2_memory_8.js';
import { MEMORY_9 } from './b2_memory_9.js';
import { MEMORY_10 } from './b2_memory_10.js';
import { MEMORY_11 } from './b2_memory_11.js';
import { MEMORY_12 } from './b2_memory_12.js';
import { MEMORY_13 } from './b2_memory_13.js';
import { MEMORY_14 } from './b2_memory_14.js';
import { MEMORY_15 } from './b2_memory_15.js';
import { TRANSLATOR } from './c1_translator_1.js';
import { TRANSLATOR_2 } from './c1_translator_2.js';
import { TRANSLATOR_3 } from './c1_translator_3.js';
import { TRANSLATOR_4 } from './c1_translator_4.js';
import { TRANSLATOR_5 } from './c1_translator_5.js';
import { TRANSLATOR_6 } from './c1_translator_6.js';
import { TRANSLATOR_7 } from './c1_translator_7.js';
import { TRANSLATOR_8 } from './c1_translator_8.js';
import { TRANSLATOR_9 } from './c1_translator_9.js';
import { TRANSLATOR_10 } from './c1_translator_10.js';
import { TRANSLATOR_11 } from './c1_translator_11.js';
import { TRANSLATOR_12 } from './c1_translator_12.js';
import { TRANSLATOR_13 } from './c1_translator_13.js';
import { TRANSLATOR_14 } from './c1_translator_14.js';
import { TRANSLATOR_15 } from './c1_translator_15.js';
import { TRANSLATOR_16 } from './c1_translator_16.js';
import { TRANSLATOR_17 } from './c1_translator_17.js';
import { TRANSLATOR_18 } from './c1_translator_18.js';
import { TRANSLATOR_19 } from './c1_translator_19.js';
import { TRANSLATOR_20 } from './c1_translator_20.js';
import { TRANSLATOR_21 } from './c1_translator_21.js';
import { TRANSLATOR_22 } from './c1_translator_22.js';
import { TRANSLATOR_23 } from './c1_translator_23.js';
import { TRANSLATOR_24 } from './c1_translator_24.js';
import { TRANSLATOR_25 } from './c1_translator_25.js';
import { TRANSLATOR_26 } from './c1_translator_26.js';
import { TRANSLATOR_27 } from './c1_translator_27.js';
import { TRANSLATOR_28 } from './c1_translator_28.js';
import { TRANSLATOR_29 } from './c1_translator_29.js';
import { TRANSLATOR_30 } from './c1_translator_30.js';
import { BELL } from './a2_bell_1.js';
import { BELL_2 } from './a2_bell_2.js';
import { BELL_3 } from './a2_bell_3.js';
import { BELL_4 } from './a2_bell_4.js';
import { ISLAND_5 } from './b1_island_5.js';
import { ISLAND_6 } from './b1_island_6.js';
import { ISLAND_7 } from './b1_island_7.js';
import { ISLAND_8 } from './b1_island_8.js';
import { ISLAND_9 } from './b1_island_9.js';
import { R_A1_MARKET } from './r_a1_market.js';
import { ISLAND } from './b1_island_1.js';
import { ISLAND_2 } from './b1_island_2.js';
import { ISLAND_3 } from './b1_island_3.js';
import { ISLAND_4 } from './b1_island_4.js';

export const BOOKS = [{ ...FOG_LANE, src: FOG_LANE.src + FOG_LANE_2 + FOG_LANE_3 + FOG_LANE_4 }, { ...DRAGON_EGG, src: DRAGON_EGG.src + DRAGON_EGG_2 + DRAGON_EGG_3 },
    { ...ISLAND, src: ISLAND.src + ISLAND_2 + ISLAND_3 + ISLAND_4 + ISLAND_5 + ISLAND_6 + ISLAND_7 + ISLAND_8 + ISLAND_9 },
    { ...MEMORY, src: MEMORY.src + MEMORY_2 + MEMORY_3 + MEMORY_4 + MEMORY_5 + MEMORY_6 + MEMORY_7 + MEMORY_8 + MEMORY_9 + MEMORY_10 + MEMORY_11 + MEMORY_12 + MEMORY_13 + MEMORY_14 + MEMORY_15 },
    { ...TRANSLATOR, src: TRANSLATOR.src + TRANSLATOR_2 + TRANSLATOR_3 + TRANSLATOR_4 + TRANSLATOR_5 + TRANSLATOR_6 + TRANSLATOR_7 + TRANSLATOR_8 + TRANSLATOR_9 + TRANSLATOR_10 + TRANSLATOR_11 + TRANSLATOR_12 + TRANSLATOR_13 + TRANSLATOR_14 + TRANSLATOR_15 + TRANSLATOR_16 + TRANSLATOR_17 + TRANSLATOR_18 + TRANSLATOR_19 + TRANSLATOR_20 + TRANSLATOR_21 + TRANSLATOR_22 + TRANSLATOR_23 + TRANSLATOR_30 + TRANSLATOR_24 + TRANSLATOR_25 + TRANSLATOR_26 + TRANSLATOR_27 + TRANSLATOR_28 + TRANSLATOR_29 },
    { ...BELL, src: BELL.src + BELL_2 + BELL_3 + BELL_4 },
    { ...TOWER, src: TOWER.src + TOWER_2 + TOWER_3 + TOWER_4 + TOWER_5 + TOWER_6 },
    { ...IRIS, src: IRIS.src + IRIS_2 + IRIS_3 + IRIS_4 + IRIS_5 + IRIS_6 + IRIS_7 + IRIS_8 + IRIS_9 + IRIS_10 + IRIS_11 + IRIS_12 + IRIS_13 + IRIS_14 + IRIS_15 + IRIS_16 + IRIS_17 + IRIS_18 + IRIS_19 + IRIS_20 + IRIS_21 + IRIS_22 + IRIS_23 + IRIS_24 },
    // hosszu olvasmanyok (long: true): ugyanaz az olvaso, de az Olvasas listaban is megjelennek
    R_A1_MARKET].map(parseBook);
export const BOOK_VOCAB = BOOKS.flatMap(bookVocab);
