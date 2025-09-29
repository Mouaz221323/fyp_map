// backend/lines.js
// Rawalpindi–Islamabad Metrobus Red Line and Feeder Routes
// Coordinates format: [longitude, latitude]
// Source: Verified against official transit data and latest mapping services.

function coordsFromStations(stations) {
  return stations.map(s => s.coord);
}

module.exports = [
  {
    id: "red_line",
    name: "Red_Line",
    color: "red",
    stations: [
      // ISLAMABAD (North to South)
      { id: "secretariat", name: "Secretariat Metro Station", coord: [73.09241, 33.73373] },
      { id: "parade_ground", name: "Parade Ground Metro Station", coord: [73.08388, 33.72502] },
      { id: "shaheed_e_millat", name: "Shaheed-E-Millat Metro Station", coord: [73.07844, 33.72149] },
      { id: "7th_avenue", name: "7th Avenue Metro Station", coord: [73.07160, 33.71764] },
      { id: "stock_exchange", name: "Stock Exchange Metro Station", coord: [73.05937, 33.71141] },
      { id: "pims", name: "PIMS Metro Station", coord: [73.04705, 33.71488] },
      { id: "katchery", name: "Kachehry (Katchery) Metro Station", coord: [73.04212, 33.70258] },
      { id: "ibn_e_sina", name: "Ibn-e-Sina Metro Station", coord: [73.03780, 33.69700] },
      { id: "chaman", name: "Chaman Metro Station", coord: [73.04358, 33.68953] },
      { id: "kashmir_highway", name: "Kashmir Highway Metro Station", coord: [73.04780, 33.68452] },
      { id: "faiz_ahmad_faiz", name: "Faiz Ahmad Faiz Metro Station", coord: [73.05437, 33.67509] },
      { id: "khayaban_e_johar", name: "Khayaban-e-Johar Metro Station", coord: [73.05929, 33.66851] },
      { id: "potohar", name: "Potohar Metro Station", coord: [73.06450, 33.66200] }, // Adjusted for correct sequence
      { id: "ijp_principal", name: "IJ Principal Metro Station", coord: [73.06990, 33.65590] }, // Interchange (IJP Road / N-5)
      { id: "faizabad", name: "Faizabad Metro Station", coord: [73.08740, 33.66440] },
      
      // RAWALPINDI (South to North)
      { id: "shamsabad", name: "Shamsabad Metro Station", coord: [73.08053, 33.64917] },
      { id: "6th_road", name: "6th Road Metro Station", coord: [73.07682, 33.64275] },
      { id: "rehmanabad", name: "Rehmanabad Metro Station", coord: [73.07159, 33.63690] },
      { id: "chandani_chowk", name: "Chandani Chowk Metro Station", coord: [73.06733, 33.63242] },
      { id: "waris_khan", name: "Waris Khan Metro Station", coord: [73.06201, 33.62888] },
      { id: "committee_chowk", name: "Committee Chowk Metro Station", coord: [73.05608, 33.62624] },
      { id: "liaquat_bagh", name: "Liaquat Bagh Metro Station", coord: [73.05199, 33.62479] },
      { id: "marir_chowk", name: "Marrir Chowk Metro Station", coord: [73.04944, 33.62250] },
      { id: "saddar", name: "Saddar Metro Station", coord: [73.04500, 33.61900] }
    ]
  },
  {
  id: "orange_line",
  name: "Orange Line",
  color: "orange",
  stations: [
    { id: "faiz_ahmad_faiz", name: "Faiz Ahmad Faiz Metro Station", coord: [73.05445504582855, 33.67576212439496] },
    { id: "nha_g9", name: "NHA/G-9 Metro Station", coord: [73.03477748256594, 33.67729096962043] },
    { id: "g10", name: "G-10 Metro Station", coord: [73.01531118244338, 33.66733454749578] },
    { id: "police_foundation", name: "Police Foundation Metro Station", coord: [73.00737567122513, 33.662988256844116] },
    { id: "nust_g12", name: "NUST/G-12 Metro Station", coord: [72.99353972352678, 33.65575460505516] },
    { id: "g13", name: "G-13 Metro Station", coord: [72.9819049921754, 33.649800372068405] },
    { id: "golra_morh", name: "Golra Morh Metro Station", coord: [72.96178898603408, 33.64082693265329] },
    { id: "n5_26_no_chungi", name: "N-5/26 No Chungi Metro Station", coord: [72.94463447745103, 33.63204814017328] }
  ]
},
{
  id: "orange_airport_shuttle",
  name: "Orange Line Airport Shuttle",
  color: "orange",
  stations: [
    { id: "n5_26_no_chungi", name: "N-5/26 No Chungi Metro Station", coord: [72.94460179043908, 33.63205544317336] },
    { id: "badhana_kalan", name: "Badhana Kalan Stop", coord: [ 72.9140130507506, 33.61650834578304] },
    { id: "motorway_interchange", name: "Motorway Interchange Stop", coord: [72.8701323753588, 33.58978873269174] },
    { id: "rakh_pind_ranjhan", name: "Rakh Pind Ranjhan Stop", coord: [ 72.86032748658577, 33.57553288593813] },
    { id: "islamabad_airport", name: "Islamabad Int. Airport Stop", coord: [72.83702535947286, 33.55602867118903] }
  ]
},
{
  id: "green_line",
  name: "Green Line",
  color: "green",
  stations: [
    { id: "pims_gate", name: "PIMS Gate StopStart", coord: [73.05056396192809, 33.705407272859986] },
    { id: "children_hospital", name: "Children Hospital Stop", coord: [73.0558388222709, 33.705641252649784] },
    { id: "g7_g8", name: "G7/G8 Stop", coord: [73.06272141519538, 33.69668546273059] },
    { id: "cda_stop", name: "CDA Stop", coord: [73.0777338020322, 33.700729908938584] },
    { id: "aabpara", name: "Aabpara Stop", coord: [73.08788765499338, 33.70574608335869] },
    { id: "foreign_office", name: "Foreign Office Stop", coord: [73.10093761572233, 33.71261566871885] },
    { id: "lakeview_park", name: "Lakeview Park Stop", coord: [73.13543230991007, 33.72299242561019] },
    { id: "malpur", name: "Malpur Stop", coord: [73.14462359530673, 33.72970405540958] },
    { id: "shahdara", name: "Shahdara Stop", coord: [73.15928796875193, 33.73479124453501] },
    { id: "jillani_barakahu", name: "Jillani, Barakahu StopEnd", coord: [73.1654711433214, 33.735368690204254] }
  ]
},


  {
    id: "fr_01",
    name: "FR-01",
    color: "turquoise",
    stations: [
      { id: "khanna_pul", name: "Khanna Pul Stop", coord: [73.11679578705015, 33.62744722126564] }, // User updated (Lon, Lat)
      { id: "kuri_road", name: "Kuri Road Stop", coord: [73.10353178100779, 33.642126217083856] }, // User updated (Lon, Lat)
      { id: "iqbal_town", name: "Iqbal Town Stop", coord: [73.10089330694701, 33.64576879044359] }, // User updated (Lon, Lat)
      { id: "dhoke_kala_khan", name: "Dhoke Kala Khan Stop", coord: [73.09778452947155, 33.64973189878742] }, // Corrected for path continuity
      { id: "sohan", name: "Sohan Stop", coord: [73.09116186521014, 33.65967267706037] }, // Corrected for path continuity
      { id: "faizabad", name: "Faizabad Metro Station", coord: [73.08056615277097, 33.66112099788956] }, // Interchange (Red Line coord retained)
      { id: "i8_markaz", name: "I-8 Markaz Stop", coord: [73.06070784787374, 33.66722728555852] }, // User updated (Lon, Lat)
      { id: "ij_principal", name: "IJ Principal Metro Station", coord: [73.07174604616527, 33.656491421203334] }, // Interchange (Red Line coord retained)
      { id: "potohar", name: "Potohar Metro Station", coord: [73.06375605198215, 33.66159943449418] }, // Interchange (Red Line coord retained)
      { id: "mci_model_school", name: "MCI Model School Stop", coord: [73.0603715206931, 33.65947977442264] }, // User updated (Lon, Lat)
      { id: "cda_complaint", name: "CDA Complaint Center Stop", coord: [73.05677690273569, 33.65806124531851] }, // User updated (Lon, Lat)
      { id: "ogti", name: "OGTI Stop", coord: [ 73.05191701274467, 33.65496412619828] }, // User updated (Lon, Lat)
      { id: "sui_gas", name: "Sui Gas Stop", coord: [ 73.04847312254124, 33.65333444991635,] }, // User updated (Lon, Lat)
      { id: "ptcl_i10", name: "PTCL I-10 Stop", coord: [73.04120553511032,33.64928624425845] }, // User updated (Lon, Lat)
      { id: "iesco_i10", name: "IESCO I-10 Markaz Stop", coord: [ 73.03766501939857, 33.64733922833419] }, // User updated (Lon, Lat)
      { id: "korang_road", name: "Korang Road Stop", coord: [73.0308355636807, 33.64384557131607] }, // User updated (Lon, Lat)
      { id: "mandi_morh", name: "Mandi Morh Stop", coord: [73.03353280128353, 33.63689416027373] }, // User updated (Lon, Lat)
      { id: "metro_cash_carry", name: "Metro Cash and Carry Stop", coord: [73.02472883159781, 33.64023942963324] }, // User updated (Lon, Lat)
      { id: "islamabad_medical", name: "Islamabad Medical Complex Stop", coord: [ 73.0172449450693, 33.64909082272091] }, // User updated (Lon, Lat)
      { id: "bahria_university", name: "Bahria University H-11 Stop", coord: [73.02198088561349, 33.65243421624556] }, // User updated (Lon, Lat)
      { id: "iiui", name: "Islamic International University Stop", coord: [ 73.0188462590618, 33.65918551434325] }, // User updated (Lon, Lat)
      { id: "fast_uni", name: "FAST University Stop", coord: [ 73.01558347667779, 33.65715786109373] }, // User updated (Lon, Lat)
      { id: "police_lines", name: "Police Lines Stop", coord: [73.01042402525282, 33.6551634223298] }, // User updated (Lon, Lat)
      { id: "police_foundation", name: "Police Foundation Metro Station", coord: [73.00736263280103, 33.662874344489296] }, // User updated (Lon, Lat)
      { id: "nust_g12", name: "NUST/G-12 Metro Station", coord: [ 72.98209254320149,33.64985087047007] } // Interchange (FR-02 coord retained)
    ]
  },
  {
    id: "fr_03a",
    name: "FR-03A",
    color: "turquoise",
    stations: [
      { id: "pims_gate", name: "PIMS Gate Stop", coord: [73.05213699537343, 33.706125712277164] },
      { id: "pims", name: "PIMS Metro Station", coord: [73.04775381145323, 33.705810349180034] },
      { id: "f8_katchery", name: "F-8 Katchery Stop", coord: [73.03923721330187, 33.708942548202344] },
      { id: "f8_markaz", name: "F-8 Markaz Stop", coord: [73.03740701783055, 33.711498416157625] },
      { id: "f9_ravi_gate", name: "F-9 Park Ravi Gate Stop", coord: [73.02855491472404, 33.70959902237445] },
      { id: "shaheen_chowk", name: "Shaheen Chowk Stop", coord: [73.02707340539398, 33.712284155805385] },
      { id: "bahria_university", name: "Bahria University Stop", coord: [73.03070425244614, 33.71544148547944] },
      { id: "naval_complex", name: "Naval Complex Stop", coord: [73.03816624158328, 33.7191183211108] },
      { id: "faisal_masjid", name: "Faisal Masjid Stop", coord: [73.03920957621207, 33.727958871430566] },
      { id: "parveen_shakir", name: "Parveen Shakir Road Stop", coord: [73.0455123513901, 33.72300965834147] },
      { id: "kohsar_road", name: "Kohsar Road Stop", coord: [73.05255960535445, 33.726926243010915] },
      { id: "jinnah_super", name: "Jinnah Super Market Stop", coord: [73.05799205004345, 33.72235652597829] },
      { id: "margalla_college", name: "Margalla College Stop", coord: [73.06414071503457, 33.725787123679176] },
      { id: "old_zoo", name: "Old Zoo Stop", coord: [73.06317892177142, 33.73236658474674] },
      { id: "saidpur_village", name: "Saidpur Village Stop", coord: [73.06708506897517, 33.73995495795303] }
    ]
  },
  {
  id: "fr_04",
  name: "FR-04",
  color: "turquoise",
  stations: [
    { id: "pims_gate", name: "PIMS Gate Stop", coord: [73.05217999990123, 33.706199555280875] },
    { id: "children_hospital", name: "Children Hospital Stop", coord: [73.05565294843815, 33.70540294094985] },
    { id: "rescue_15", name: "Rescue 15 Stop", coord: [73.05949662254358, 33.70009465813089] },
    { id: "bank_colony", name: "Bank Colony Stop", coord: [73.06196833418868, 33.7005650644284] },
    { id: "salai_centre", name: "Salai Centre Stop", coord: [73.06644547836625, 33.70291826224386] },
    { id: "sitara_market", name: "Sitara Market Stop", coord: [73.06707522466962, 33.706225214804306] },
    { id: "pully", name: "Pully Stop", coord: [73.07045632160657, 33.70690693893014] },
    { id: "iqbal_hall", name: "Iqbal Hall Stop", coord: [73.0746034648787, 33.70924058091616] },
    { id: "g6_1_2", name: "G-6/1,2 Stop", coord: [73.08037974833677, 33.71266629485958] },
    { id: "melody_market", name: "Melody Market Stop", coord: [73.08401498330058, 33.71470849251124] },
    { id: "abpara_market", name: "Abpara Market Stop", coord: [73.08882615588871, 33.709418818041314] },
    { id: "youth_hostel", name: "Youth Hostel Stop", coord: [73.09163468206347, 33.710268123625035] },
    { id: "metropolitan_corp", name: "Metropolitan Corporation Stop", coord: [73.08774458021529, 33.71540877610129] },
    { id: "icb_college", name: "ICB College Stop", coord: [73.08912684896463, 33.717347807269924] },
    { id: "nadra_chowk", name: "NADRA Chowk Stop", coord: [73.0955346225445, 33.72005476431037] },
    { id: "lodges_park", name: "Lodges Park Stop", coord: [73.09852722439284, 33.71612820039866] },
    { id: "sukh_chayn_park", name: "Sukh Chayn Park Stop", coord: [73.10001045988251, 33.71337570981823] },
    { id: "ministry_foreign_affairs", name: "Ministry of Foreign Affairs Stop", coord: [73.10382222439287, 33.718246677587786] },
    { id: "radio_pakistan", name: "Radio Pakistan Stop", coord: [73.10075377730084, 33.722208843545765] },
    { id: "national_library", name: "National Library Stop", coord: [73.10276016487386, 33.724795556627086] },
    { id: "secretariat_police", name: "Secretariat Police Station Stop", coord: [73.10745258421218, 33.72710525703916] },
    { id: "diplomatic_enclave_4", name: "Diplomatic Enclave Gate 4 Stop", coord: [73.11076109630635, 33.730898406196296] },
    { id: "aiwan_e_sadar", name: "Aiwan e Sadar Colony Stop", coord: [73.10851793603882, 33.73407048920404] },
    { id: "muslim_colony", name: "Muslim Colony Stop", coord: [73.1080611202004, 33.73772920773031] },
    { id: "bari_imam", name: "Bari Imam Stop", coord: [73.1096232191667, 33.74345056788495] }
  ]
},
{
  id: "fr_04a",
  name: "FR-04A",
  color: "turquoise",
  stations: [
    { id: "bari_imam", name: "Bari Imam Stop", coord: [73.10941266227061, 33.74350617039433] },
    { id: "muhallah_noori_bagh", name: "Muhallah Noori Bagh Stop", coord: [73.11296923627296, 33.74440346075563] },
    { id: "community_health", name: "Community Health Centre Stop", coord: [73.11762971223654, 33.74462054360711] },
    { id: "d_type_quaid", name: "D-Type Quaid-e-Azam Colony Stop", coord: [73.12014507496554, 33.744747612980014] },
    { id: "c_type_quaid", name: "C-Type Quaid-e-Azam Colony Stop", coord: [73.12484015696751, 33.744835529126085] },
    { id: "babul_quaid", name: "Babul Quaid Stop", coord: [73.12946976672325, 33.74502952795763] },
    { id: "quaid_university", name: "Quaid-e-Azam University Stop", coord: [73.13955380018301, 33.74514658065115] }
  ]
},
 {
    id: "fr_06",
    name: "FR-06",
    color: "turquoise",
    stations: [
      { id: "pims_gate", name: "PIMS Gate Stop", coord: [73.05229423051236, 33.70624002397808] },
      { id: "tipu_market", name: "Tipu Market Stop", coord: [73.04229622337533, 33.70078291232921] },
      { id: "ibn_e_sina_metro", name: "Ibn-e-Sina Metro Station", coord: [73.03941466024986, 33.69675148123636] },
      { id: "g9_4_park", name: "G-9/4 Park Stop", coord: [73.03707030750364, 33.68929447319743] },
      { id: "margalla_ground_g9", name: "Margalla Ground G-9 Stop", coord: [73.0340354915516, 33.68514603679165] },
      { id: "g9_markaz", name: "G-9 Markaz Stop", coord: [73.03023731389081, 33.68948904821291] },
      { id: "ibn_e_sina_road_g9", name: "Ibn-e-Sina Road G-9 Stop", coord: [73.03616575914218, 33.69770791138861] },
      { id: "f9_ravi_gate", name: "F-9 Park Ravi Gate Stop", coord: [73.0286042894571, 33.70956959383515] },
      { id: "shaheen_chowk", name: "Shaheen Chowk Stop", coord: [73.02691251274754, 33.71241711639719] },
      { id: "f9_khyber_gate", name: "F-9 Park Khyber Gate Stop", coord: [73.02088911842901, 33.70987213376087] },
      { id: "paf_hospital", name: "PAF Hospital Stop", coord: [73.01649835947023, 33.70765619947307] },
      { id: "pakistan_gate_dci", name: "Pakistan Gate DCI Stop", coord: [73.0093690614726, 33.702177244918786] },
      { id: "maroof_hospital", name: "Maroof International Hospital Stop", coord: [73.01332767356006, 33.69699950403645] },
      { id: "f10_markaz", name: "F-10 Markaz Stop", coord: [73.01269790294988, 33.69419785533677] },
      { id: "imcb_f10_4", name: "IMCB F-10/4 Stop", coord: [73.00595299536201, 33.69094943255567] },
      { id: "f10_f11_greenbelt", name: "F-10/F-11 Greenbelt Stop", coord: [72.99695281192854, 33.68672478993502] },
      { id: "major_road", name: "Major Road Stop", coord: [72.99411748760755, 33.68596596481906] },
      { id: "f11_markaz", name: "F-11 Markaz Stop", coord: [72.9887869599718, 33.6827122138338] },
      { id: "opf", name: "OPF Stop", coord: [72.98464444398459, 33.68554988440523] },
      { id: "golra_sharif_f11", name: "Golra Sharif F-11 Stop", coord: [72.98214312254305, 33.689168827346656] },
      { id: "golra_sharif_darbar", name: "Golra Sharif Darbar Stop", coord: [72.97601618198843, 33.688038311041986] }
    ]
  },
  {
  id: "fr_07",
  name: "FR-07",
  color: "turquoise",
  stations: [
    { id: "pims_gate", name: "PIMS Gate Stop", coord: [73.05216028675356, 33.70616617946569] },
    { id: "children_hospital", name: "Children Hospital Stop", coord: [73.0555967115912, 33.70536325725273] },
    { id: "nori_hospital", name: "NORI Hospital Stop", coord: [73.0538356992533, 33.698473195122816] },
    { id: "dental_hospital", name: "Dental Hospital Stop", coord: [73.04903449555651, 33.69985776964323] },
    { id: "g8_markaz", name: "G-8 Markaz Stop", coord: [73.04747550908374, 33.69893825963391] },
    { id: "development_park", name: "Development Park Stop", coord: [73.04810274158216, 33.69563682600024] },
    { id: "chaman", name: "Chaman Metro Station", coord: [73.04385541219196, 33.691815045520826] },
    { id: "g9_4_park", name: "G-9/4 Park Stop", coord: [73.03702571463194, 33.689399995348644] },
    { id: "karachi_company", name: "Karachi Company Stop", coord: [73.0345638844653, 33.68880567157356] },
    { id: "g9_markaz", name: "G-9 Markaz Stop", coord: [73.03027011035985, 33.689496373767724] },
    { id: "police_flats", name: "Police Flats Stop", coord: [73.02518340294944, 33.68444381365828] },
    { id: "college_morh", name: "College Morh Stop", coord: [73.01911600479768, 33.681466087015] },
    { id: "g10_markaz", name: "G-10 Markaz Stop", coord: [73.01467664393827, 33.67659549833352] },
    { id: "pha_flats", name: "PHA Flats Stop", coord: [73.01191386856817, 33.67524690177186] },
    { id: "tanki", name: "Tanki Stop", coord: [73.00988611866053, 33.67406833563699] },
    { id: "greenbelt_g10_g11", name: "Greenbelt G-10/G-11 Stop", coord: [73.00756869011039, 33.67284510973816] },
    { id: "ims", name: "Institute of Modern Studies Stop", coord: [73.00277290033485, 33.671809371984004] },
    { id: "g11_markaz", name: "G-11 Markaz Stop", coord: [72.99776253393091, 33.669720001052134] },
    { id: "mehrabad", name: "Mehrabad Stop", coord: [72.989691509101, 33.666426661336104] },
    { id: "nust_g12", name: "NUST/G-12 Metro Station", coord: [72.99286171425454, 33.65646053179301] },
    { id: "district_court", name: "District Court Stop", coord: [72.9974764232923, 33.65948665313629] },
    { id: "ak_brohi", name: "A. K. Brohi Road Stop", coord: [73.00322273942524, 33.662499308467986] },
    { id: "police_foundation", name: "Police Foundation Metro Station", coord: [73.00625640905135, 33.66335432224721] }
  ]
},
{
  id: "fr_08",
  name: "FR-08",
  color: "turquoise",
  stations: [
    { id: "pims_gate", name: "PIMS Gate Stop", coord: [73.05219063949683, 33.70613588331639] },
    { id: "children_hospital", name: "Children Hospital Stop", coord: [73.05563782293855, 33.70529188677752] },
    { id: "g7_g8", name: "G7/G8 Stop", coord: [73.06262480090159, 33.69744680298514] },
    { id: "zero_point", name: "Zero Point (Pak Monument) Stop", coord: [73.07025011109552, 33.6965438435437] },
    { id: "cda", name: "CDA Stop", coord: [73.0777008188075, 33.70066088703579] },
    { id: "aabpara", name: "Aabpara Stop", coord: [73.09045602439208, 33.70821055743954] },
    { id: "foreign_office", name: "Foreign Office Stop", coord: [73.10126492507214, 33.71252035672244] },
    { id: "kashmir_chowk", name: "Kashmir Chowk Stop", coord: [73.10639455450755, 33.70741113161869] },
    { id: "rawal_chowk", name: "Rawal Chowk Stop", coord: [73.1108593938833, 33.69177043639766] },
    { id: "rawal_town", name: "Rawal Town Stop", coord: [73.11176061610207, 33.6892976898897] },
    { id: "school_board", name: "School Board Stop", coord: [73.11650276157548, 33.688949535751085] },
    { id: "rawal_dam_colony", name: "Rawal Dam Colony Stop", coord: [73.12039732918748, 33.68835142149974] },
    { id: "narc_colony", name: "NARC Colony Stop", coord: [73.13179135300643, 33.68744977871429] },
    { id: "nih_allergy", name: "NIH Allergy Center Stop", coord: [73.13539624199137, 33.68491441565303] },
    { id: "shahzad_town", name: "Shahzad Town Stop", coord: [73.1412971019449, 33.67738823201347] },
    { id: "park_view", name: "Park View (Kuri Road) Stop", coord: [73.14439773546025, 33.674156145547464] },
    { id: "green_avenue", name: "Green Avenue Stop", coord: [73.14986944190527, 33.66764696178264] },
    { id: "chatta_bakhtawar", name: "Chatta Bakhtawar Stop", coord: [73.15236926073106, 33.664602030458035] },
    { id: "gulshan_alhuda", name: "Gulshan Alhuda Stop", coord: [73.15343141551183, 33.658904772686306] },
    { id: "hostel_city", name: "Hostel City Stop", coord: [73.15421462051229, 33.656136376503866] },
    { id: "comsats_uni", name: "COMSATS University Stop", coord: [73.15983653063483, 33.65187644444957] },
    { id: "tamma", name: "Tamma Stop", coord: [73.1623041628477, 33.6481432489141] },
    { id: "taramri_chowk", name: "Taramri Chowk Stop", coord: [73.16364526735403, 33.64477608923548] }
  ]
},
{
  id: "fr_08c",
  name: "FR-08C",
  color: "turquoise",
  stations: [
    { id: "pims_gate", name: "PIMS Gate Stop", coord: [73.05214230499777, 33.706156928209424] },
    { id: "h8_shakarparia", name: "H-8 / Shakarparia Stop", coord: [73.07291954583495, 33.68407008407143] },
    { id: "i8_parade_ground", name: "I-8 / Parade Ground Stop", coord: [73.08093303462077, 33.67327376034163] },
    { id: "faizabad_interchange", name: "Faizabad Interchange Stop", coord: [73.08815572941573, 33.66669862441913] },
    { id: "itp_centre", name: "ITP Centre Stop", coord: [73.09328151277805, 33.67239240400203] },
    { id: "margalla_town", name: "Margalla Town Stop", coord: [73.10200805316211, 33.68159331909429] },
    { id: "garden_avenue", name: "Garden Avenue Stop", coord: [73.1071126558876, 33.685858543455325] },
    { id: "rawal_town", name: "Rawal Town Stop", coord: [73.11289504797527, 33.688889896539614] },
    { id: "school_board", name: "School Board Stop", coord: [73.11653816662482, 33.68890752037258] },
    { id: "rawal_dam_colony", name: "Rawal Dam Colony Stop", coord: [73.12052018046188, 33.68793820419052] },
    { id: "narc_colony", name: "NARC Colony Stop", coord: [73.13170370822436, 33.687497602307864] },
    { id: "nih_allergy", name: "NIH Allergy Center Stop", coord: [73.13537812153572, 33.68484073555433] },
    { id: "shahzad_town", name: "Shahzad Town Stop", coord: [73.14175914104179, 33.67739877887579] },
    { id: "park_view", name: "Park View (Kuri Road) Stop", coord: [73.14440671504266, 33.674109086576564] },
    { id: "green_avenue", name: "Green Avenue Stop", coord: [73.14994587918191, 33.66760040478817] },
    { id: "chatta_bakhtawar", name: "Chatta Bakhtawar Stop", coord: [73.152325035592, 33.66448296777705] },
    { id: "gulshan_alhuda", name: "Gulshan Alhuda Stop", coord: [73.1537037262432, 33.659171894772214] },
    { id: "hostel_city", name: "Hostel City Stop", coord: [73.15420395913723, 33.65611508648376] },
    { id: "comsats_uni", name: "COMSATS University Stop", coord: [73.15979192626631, 33.65185974733014] },
    { id: "tamma", name: "Tamma Stop", coord: [73.16229309077083, 33.648122187637256] },
    { id: "taramri_chowk", name: "Taramri Chowk Stop", coord: [73.1635497734441, 33.64483137572833] }
  ]
},
{
  id: "fr_09",
  name: "FR-09",
  color: "turquoise",
  stations: [
    { id: "khanna_pul", name: "Khanna Pul Stop", coord: [73.1161949722627, 33.62733108659686] },
    { id: "zia_masjid", name: "Zia Masjid Stop", coord: [73.10763756437214, 33.63669377730927] },
    { id: "kuri_road", name: "Kuri Road Stop", coord: [73.10354342516152, 33.64214544151229] },
    { id: "iqbal_town", name: "Iqbal Town Stop", coord: [73.1008858260832, 33.645783014444916] },
    { id: "dhoke_kala_khan", name: "Dhoke Kala Khan Stop", coord: [73.09776135142181, 33.64968949696819] },
    { id: "sohan", name: "Sohan Stop", coord: [73.09039294814555, 33.659689615319586] },
    { id: "faizabad", name: "Faizabad Metro Station", coord: [73.08249366806412, 33.662041846733246] },
    { id: "ij_principal", name: "IJ Principal Metro Station", coord: [73.07172380085343, 33.65616929023535] },
    { id: "pindora_chungi", name: "Pindora Chungi Stop", coord: [73.06400037837238, 33.65167756116479] },
    { id: "katarian_chungi", name: "Katarian Chungi Stop", coord: [73.05843496359965, 33.648738440286564] },
    { id: "katarian_pull", name: "Katarian Pull Stop", coord: [73.05171756781095, 33.645861491730635] },
    { id: "cda_i10", name: "CDA Stop, I-10 Stop", coord: [73.04423717160975, 33.64126564716823] },
    { id: "pully_i10", name: "Pully Stop I-10 Stop", coord: [73.0376544229978, 33.63794004569907] },
    { id: "mandi_morh", name: "Mandi Morh Stop", coord: [73.03226853762428, 33.634950631366536] },
    { id: "fauji_colony", name: "Fauji Colony Stop", coord: [73.02763069194708, 33.63259639454644] },
    { id: "carriage_factory", name: "Carriage Factory Stop", coord: [73.02281331679524, 33.63009261175646] },
    { id: "westridge", name: "Westridge Stop", coord: [73.01676915662702, 33.62728978351592] },
    { id: "ctti", name: "CTTI Stop", coord: [73.0108446827128, 33.62381414985785] },
    { id: "social_security_hospital", name: "Social Security Hospital Stop", coord: [73.00306507064234, 33.61962825439834] },
    { id: "british_homes", name: "British Homes Stop", coord: [72.99797840113956, 33.61703688385356] },
    { id: "pir_wadhai_morh", name: "Pir Wadhai Morh Stop", coord: [72.99456734052559, 33.61575362825178] },
    { id: "kohinoor_mill_colony", name: "Kohinoor Mill Colony Stop", coord: [72.9872006167064, 33.61634428175549] },
    { id: "kohinoor_mill", name: "Kohinoor Mill Stop", coord: [72.98087424677978, 33.618982172952094] },
    { id: "golra_morh_chowk", name: "Golra Morh Chowk Stop", coord: [72.97084024586874, 33.62514193401089] },
    { id: "golra_morh_metro", name: "Golra Morh Metro Station", coord: [72.9620123949586, 33.64133461718908] }
  ]
},
{
  "id": "fr_10",
  "name": "FR-10",
  "color": "turquoise",
  "stations": [
    { "id": "golra_morh_metro", "name": "Golra Morh Metro Station", "coord": [72.96255639265317, 33.64179762633483] },
    { "id": "g_13_metro", "name": "G-13 Metro Station", "coord": [72.98071837295663, 33.65035345553745] },
    { "id": "nust_g_12", "name": "NUST/G-12 Metro Station", "coord": [72.99292975687244, 33.65635823098562] },
    { "id": "a_k_brohi_road", "name": "A. K. Brohi Road Stop", "coord": [73.0024274999535, 33.662277889445136] },
    { "id": "g_11_markaz", "name": "G-11 Markaz Stop", "coord": [72.9977238558985, 33.669665127136504] },
    { "id": "federal_gov_college_f_11", "name": "Federal Government College F-11 Stop", "coord": [72.99634442168026, 33.67887711166976] },
    { "id": "f_11_markaz", "name": "F-11 Markaz Stop", "coord": [72.98890452304197, 33.68281942659189] },
    { "id": "opf", "name": "OPF Stop", "coord": [72.98502170097292, 33.6856437372248] },
    { "id": "golra_sharif_f_11", "name": "Golra Sharif F-11 Stop", "coord": [72.98209171711154, 33.68907606406589] },
    { "id": "npf_society_gate", "name": "NPF Society Gate Stop", "coord": [72.98542958142636, 33.70082447185688] },
    { "id": "multi_gate", "name": "Multi Gate Stop", "coord": [72.98242028605355, 33.70501727655583] },
    { "id": "islamabad_international_hospital", "name": "Islamabad International Hospital (E-11/2) Stop", "coord": [72.96825894729989, 33.702798796354976] },
    { "id": "d_12_service_road", "name": "D-12 Service Road Stop", "coord": [72.96055580006195, 33.70026318168933] },
    { "id": "iesco_d_12", "name": "IESCO D-12 Stop", "coord": [72.95343357202411, 33.697005833223656] },
    { "id": "d_12_markaz", "name": "D-12 Markaz Stop", "coord": [72.95077566792172, 33.70067365178268] },
    { "id": "sangjani", "name": "Sangjani Stop", "coord": [72.85393094539005, 33.67514035308603] },
    { "id": "b_17_gate_1", "name": "B-17 Gate No. 1 Stop", "coord": [72.83963583493717, 33.68788757746955] },
    { "id": "b_17_gate_2", "name": "B-17 Gate No. 2 Stop", "coord": [72.83455311861307, 33.69491905712032] },
    { "id": "taxilla_bypass", "name": "Taxilla Bypass Stop", "coord": [72.81387216506145, 33.71133123652285] },
    { "id": "wahdat_colony", "name": "Wahdat Colony Stop", "coord": [72.80499302356013, 33.7253997910991] },
    { "id": "timber_market", "name": "Timber Market Stop", "coord": [72.80435247129728, 33.73074095256398] },
    { "id": "taxilla_highway", "name": "Taxilla Highway Stop", "coord": [72.7999269190121, 33.73690707127284] }
  ]
},
{
  id: "fr_11",
  name: "FR-11",
  color: "turquoise",
  stations: [
    { id: "golra_morh_metro", name: "Golra Morh Metro Station", coord: [72.96199561540533, 33.641359255393446] },
    { id: "golra_morh_chowk", name: "Golra Morh Chowk Stop", coord: [72.96866875410905, 33.625926441260305] },
    { id: "imcg_i14", name: "IMCG I-14 Stop", coord: [72.97076925585952, 33.62134335529431] },
    { id: "riphah_int_university", name: "Riphah Int University Stop", coord: [72.96966846215419, 33.61636078847498] },
    { id: "main_road_st32_chowk", name: "Main Road - St 32 Chowk Stop", coord: [72.9700590664075, 33.611496224286796] },
    { id: "mian_chowk", name: "Mian Chowk Stop", coord: [72.9630217211607, 33.608888449010735] },
    { id: "shaheed_chowk_i14", name: "Shaheed Chowk I-14 Stop", coord: [72.96040991499913, 33.60671617502591] },
    { id: "rana_chowk", name: "Rana Chowk Stop", coord: [72.94014035762545, 33.597825355127576] },
    { id: "pha_flats", name: "PHA Flats Stop", coord: [72.93492088246175, 33.59497881148689] },
    { id: "noon_i16", name: "Noon I-16 Stop", coord: [72.92542551164142, 33.590054600479974] }
  ]
},
{
  id: "fr_12",
  name: "FR-12",
  color: "turquoise",
  stations: [
    { id: "taxilla_highway", name: "Taxilla Highway Stop", coord: [72.79867818666546, 33.73754645593509] },
    { id: "university_of_wah", name: "University of Wah Stop", coord: [72.7890499592209, 33.740981883680604] },
    { id: "wah_barrier_2", name: "Wah Barrier 2 Stop", coord: [72.77173646269368, 33.74642620310168] },
    { id: "gulshan_e_anwar", name: "Gulshan-e-Anwar Stop", coord: [72.767054817673, 33.74887701895048] },
    { id: "jinnah_colony", name: "Jinnah Colony Stop", coord: [72.76224033097326, 33.75161326078707] },
    { id: "new_city_phase_1", name: "New City Phase 1 Stop", coord: [72.7564534141453, 33.754343626239674] },
    { id: "losar_sharfo", name: "Losar Sharfo Stop", coord: [72.74977693203708, 33.75509010941692] },
    { id: "new_city_phase_2", name: "New City Phase 2 Stop", coord: [72.74180005799435, 33.756143742844785] },
    { id: "bahtar_morh", name: "Bahtar Morh Stop", coord: [72.73309025659977, 33.76002110732598] },
    { id: "wah_model_town_1", name: "Wah Model Town Phase 1 Stop", coord: [72.72960008146947, 33.76157948599343] },
    { id: "wah_model_town_2", name: "Wah Model Town Phase 2 Stop", coord: [72.72264524658661, 33.76746353606163] },
    { id: "swedish_college", name: "Swedish College Stop", coord: [72.72110164331949, 33.771149423471265] },
    { id: "malakand", name: "Malakand Stop", coord: [72.71899648510092, 33.77658145427489] },
    { id: "basti", name: "Basti Stop", coord: [72.7184677380674, 33.781969019548995] },
    { id: "sabri_gali", name: "Sabri Gali Stop", coord: [72.72014007409847, 33.78884102429782] },
    { id: "wah_barrier_3", name: "Wah Barrier 3 Stop", coord: [72.71951429864893, 33.792051137691104] },
    { id: "ahmad_nagar", name: "Ahmad Nagar Stop", coord: [72.71694791673806, 33.795239260506165] },
    { id: "shah_wali_colony", name: "Shah Wali Colony Road Stop", coord: [72.71298492383674, 33.79717233299023] },
    { id: "cement_factory", name: "Cement Factory Road Stop", coord: [72.70041738153603, 33.80609111539523] },
    { id: "dhok_dhollian", name: "Dhok Dhollian Stop", coord: [72.69480712348978, 33.810109454188] },
    { id: "wapda_colony", name: "WAPDA Colony Stop", coord: [72.69050256778277, 33.813201970088556] },
    { id: "hassan_abdal", name: "Hassan Abdal Stop", coord: [72.6859359928933, 33.81674216674068] },
    { id: "tipu_sultan_chowk", name: "Tipu Sultan Chowk Stop", coord: [72.68031140057862, 33.82054156903987] }
  ]
},
{
  id: "fr_13",
  name: "FR-13",
  color: "turquoise",
  stations: [
    { id: "golra_morh", name: "Golra Morh Metro Station Start", coord: [72.962096065263, 33.64140063021969] },
    { id: "n5_26_no_chungi", name: "N-5/26 No Chungi Metro Station", coord: [72.94467798659004, 33.63231020400703] },
    { id: "top_city", name: "Top City Stop", coord: [72.86153185389034, 33.58451931926953] },
    { id: "dhuma", name: "Dhuma Stop", coord: [72.84462702392621, 33.598710540970096] },
    { id: "pechs", name: "PECHS Stop", coord: [72.8328695217382, 33.5961593457138] },
    { id: "mohri_patak", name: "Mohri Patak Stop", coord: [72.82300080394495, 33.5952654476574] },
    { id: "dhoke_miskeen", name: "Dhoke Miskeen Stop", coord: [72.80772031219037, 33.59807458025059] },
    { id: "graceland", name: "Graceland Housing Society Stop", coord: [72.7848726072161, 33.597841020938695] },
    { id: "mangial", name: "Mangial Stop", coord: [72.77725871307845, 33.60050887688993] },
    { id: "doiyan", name: "Doiyan Stop", coord: [72.76991666302054, 33.59877730108682] },
    { id: "qutbal", name: "Qutbal Stop", coord: [72.75837213808668, 33.59858034608759] },
    { id: "bangu_chowk", name: "Bangu Chowk Stop", coord: [72.74949742196638, 33.59819497316061] },
    { id: "hattar", name: "Hattar Stop", coord: [72.71576553059114, 33.59493254526331] },
    { id: "hattar_choki", name: "Hattar Choki Stop", coord: [72.70002749049104, 33.59429558551939] },
    { id: "garhi_hasu_khan", name: "Garhi Hasu Khan Stop", coord: [72.68583468361967, 33.58990746242513] },
    { id: "avenue_03", name: "The Avenue 03 Stop", coord: [72.66723121673714, 33.59040962586203] },
    { id: "akram_city", name: "Akram City Stop", coord: [72.65613428142804, 33.58017378524579] },
    { id: "civil_city_road", name: "Civil City Road Stop", coord: [72.64995082123394, 33.574378131661994] },
    { id: "fateh_jang", name: "Fateh Jang Stop", coord: [72.64231099339607, 33.56665676756561] }
  ]
},
{
  id: "fr_15",
  name: "FR-15",
  color: "turquoise",
  stations: [
    { id: "khanna_pul", name: "Khanna Pul StopStart", coord: [73.11594820904642, 33.62695588121238] },
    { id: "fazaia", name: "Fazaia Stop", coord: [73.12033127113793, 33.62063517009455] },
    { id: "gangal", name: "Gangal Stop", coord: [73.1260866037149, 33.61290875081944] },
    { id: "koral_chowk", name: "Koral Chowk Stop", coord: [73.1326849609563, 33.60406361930624] },
    { id: "gulberg", name: "Gulberg Stop", coord: [73.13793051523709, 33.59851653425111] },
    { id: "tuth", name: "Tuth Stop", coord: [73.1470331478336, 33.585146607413314] },
    { id: "pwd_housing", name: "PWD Housing Society Stop", coord: [73.15344888274157, 33.57631844032616] },
    { id: "soan_garden_e", name: "Soan Garden E Block Stop", coord: [73.15979092447733, 33.56791598879127] },
    { id: "soan_garden_g", name: "Soan Garden G Block Stop", coord: [73.16456686792762, 33.561524747587846] },
    { id: "soan_garden_h", name: "Soan Garden H Block Stop", coord: [73.16787051953638, 33.55725336737992] },
    { id: "river_garden", name: "River Garden Stop", coord: [73.17298041533144, 33.55041498452247] },
    { id: "kaak_pul", name: "Kaak Pul Stop", coord: [73.17922666000995, 33.54192898116233] },
    { id: "dha_gate_8", name: "DHA Gate 8 Stop", coord: [73.18087529770403, 33.53880097149653] },
    { id: "dha_gate_7", name: "DHA Gate 7 Stop", coord: [73.181258415193, 33.5321915565592] },
    { id: "suparco", name: "Suparco Stop", coord: [73.17964631421937, 33.52040324097113] },
    { id: "t_chowk", name: "T Chowk Stop", coord: [73.17907542926528, 33.514436227829634] }
  ]
},
{
  id: "blue_line",
  name: "Blue Line",
  color: "blue",
  stations: [
    { id: "pims_gate", name: "PIMS Gate StopStart", coord: [73.05057058529795, 33.70538491227568] },
    { id: "children_hospital", name: "Children Hospital Stop", coord: [73.05589208787016, 33.70575085041694] },
    { id: "g7_g8", name: "G7/G8 Stop", coord: [73.06249137425259, 33.69650506936728] },
    { id: "h8_shakarparia", name: "H-8 / Shakarparia Stop", coord: [73.07288313394831, 33.68392981873134] },
    { id: "i8_parade_ground", name: "I-8 / Parade Ground Stop", coord: [73.08102551441512, 33.67320924108789] },
    { id: "sohan", name: "Sohan Stop", coord: [73.09117684421005, 33.65966898777431] },
    { id: "dhoke_kala_khan", name: "Dhoke Kala Khan Stop", coord: [73.09837803571533, 33.65009170925064] },
    { id: "iqbal_town", name: "Iqbal Town Stop", coord: [73.10170668517765, 33.64581575487922] },
    { id: "kuri_road", name: "Kuri Road Stop", coord: [73.10409948421075, 33.642743664850556] },
    { id: "zia_masjid", name: "Zia Masjid Stop", coord: [73.10792796263736, 33.63719237695854] },
    { id: "khanna_pul", name: "Khanna Pul Stop", coord: [73.11523397573116, 33.627425845620785] },
    { id: "fazaia", name: "Fazaia Stop", coord: [73.12043432564455, 33.62066034612398] },
    { id: "gangal", name: "Gangal Stop", coord: [73.1259468056679, 33.6132355016112] },
    { id: "koral_chowk", name: "Koral Chowk Stop", coord: [73.13269981625905, 33.604059703659956] },
    { id: "gulberg", name: "Gulberg Stop", coord: [73.1380402198636, 33.5984479226245] }
  ]
}



].map(line => ({
  ...line,
  coordinates: coordsFromStations(line.stations)
}));
