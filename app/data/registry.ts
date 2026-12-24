import type {RuntimeProfile} from './profile'
import profile1069 from '../../clients/1069-ritualnaya-sluzhba/profile.json'
import profile1070 from '../../clients/1070-gorodskaya-ritualnaya-sluzhba/profile.json'
import profile1071 from '../../clients/1071-grandmemoria/profile.json'
import profile1072 from '../../clients/1072-ritual/profile.json'
import profile1073 from '../../clients/1073-set-salonov-ritualnyh-uslug/profile.json'
import profile1074 from '../../clients/1074-dusha/profile.json'
import profile1075 from '../../clients/1075-danila-master/profile.json'
import profile1076 from '../../clients/1076-ladya/profile.json'
import profile1077 from '../../clients/1077-ritual-pro/profile.json'
import profile1078 from '../../clients/1078-danila-master/profile.json'
import profile1079 from '../../clients/1079-dusha/profile.json'
import profile1080 from '../../clients/1080-mfts-ritual/profile.json'
import profile1081 from '../../clients/1081-granitnaya-masterskaya/profile.json'
import profile1082 from '../../clients/1082-granitnaya-masterskaya/profile.json'
import profile1083 from '../../clients/1083-granitnaya-masterskaya/profile.json'
import profile1084 from '../../clients/1084-nizhegorodskaya-granitnaya-masterskaya/profile.json'
import profile1085 from '../../clients/1085-hudozhestvennaya-granitnaya-masterskaya/profile.json'
import profile1086 from '../../clients/1086-nizhegorodskaya-granitnaya-masterskaya/profile.json'
import profile1087 from '../../clients/1087-masterskaya-georgiya-zhilina/profile.json'
import profile1088 from '../../clients/1088-morozko/profile.json'
import profile1089 from '../../clients/1089-masterskaya-rozhkovyh/profile.json'
import profile1090 from '../../clients/1090-granitnaya-masterskaya/profile.json'
import profile1091 from '../../clients/1091-masterskaya-mihaila-zezina/profile.json'
import profile1092 from '../../clients/1092-masterskaya-georgiya-zhilina/profile.json'
import profile1093 from '../../clients/1093-masterskaya-po-izgotovleniyu-pamyatnikov/profile.json'
import profile1188 from '../../clients/1188-granit-pamyati/profile.json'
import profile1193 from '../../clients/1193-pf-veles/profile.json'
import profile1197 from '../../clients/1197-kamennoe-delo/profile.json'
import profile1205 from '../../clients/1205-ratusha/profile.json'
import profile959 from '../../clients/959-gorodskaya-ritualnaya-sluzhba/profile.json'
import profile960 from '../../clients/960-grandmemoria/profile.json'
import profile961 from '../../clients/961-ritual-pro/profile.json'
import profile962 from '../../clients/962-ritual-pro/profile.json'
import profile963 from '../../clients/963-kukmorskiy-kamneobrabatyvayushchiy-zavod/profile.json'
import profile967 from '../../clients/967-grandmemoria/profile.json'
import profile968 from '../../clients/968-ratusha/profile.json'
import profile970 from '../../clients/970-sirius/profile.json'
import profile971 from '../../clients/971-granit-master/profile.json'
import profile973 from '../../clients/973-memoris/profile.json'

// Route names are deliberately independent of the original profile keys. That
// keeps the actual client documents and their local UI state unchanged.
const canonical = new Map<string,RuntimeProfile>([
  ['1069-ritualnaya-sluzhba', profile1069 as RuntimeProfile],
  ['1070-gorodskaya-ritualnaya-sluzhba', profile1070 as RuntimeProfile],
  ['1071-grandmemoria', profile1071 as RuntimeProfile],
  ['1072-ritual', profile1072 as RuntimeProfile],
  ['1073-set-salonov-ritualnyh-uslug', profile1073 as RuntimeProfile],
  ['1074-dusha', profile1074 as RuntimeProfile],
  ['1075-danila-master', profile1075 as RuntimeProfile],
  ['1076-ladya', profile1076 as RuntimeProfile],
  ['1077-ritual-pro', profile1077 as RuntimeProfile],
  ['1078-danila-master', profile1078 as RuntimeProfile],
  ['1079-dusha', profile1079 as RuntimeProfile],
  ['1080-mfts-ritual', profile1080 as RuntimeProfile],
  ['1081-granitnaya-masterskaya', profile1081 as RuntimeProfile],
  ['1082-granitnaya-masterskaya', profile1082 as RuntimeProfile],
  ['1083-granitnaya-masterskaya', profile1083 as RuntimeProfile],
  ['1084-nizhegorodskaya-granitnaya-masterskaya', profile1084 as RuntimeProfile],
  ['1085-hudozhestvennaya-granitnaya-masterskaya', profile1085 as RuntimeProfile],
  ['1086-nizhegorodskaya-granitnaya-masterskaya', profile1086 as RuntimeProfile],
  ['1087-masterskaya-georgiya-zhilina', profile1087 as RuntimeProfile],
  ['1088-morozko', profile1088 as RuntimeProfile],
  ['1089-masterskaya-rozhkovyh', profile1089 as RuntimeProfile],
  ['1090-granitnaya-masterskaya', profile1090 as RuntimeProfile],
  ['1091-masterskaya-mihaila-zezina', profile1091 as RuntimeProfile],
  ['1092-masterskaya-georgiya-zhilina', profile1092 as RuntimeProfile],
  ['1093-masterskaya-po-izgotovleniyu-pamyatnikov', profile1093 as RuntimeProfile],
  ['1188-granit-pamyati', profile1188 as RuntimeProfile],
  ['1193-pf-veles', profile1193 as RuntimeProfile],
  ['1197-kamennoe-delo', profile1197 as RuntimeProfile],
  ['1205-ratusha', profile1205 as RuntimeProfile],
  ['959-gorodskaya-ritualnaya-sluzhba', profile959 as RuntimeProfile],
  ['960-grandmemoria', profile960 as RuntimeProfile],
  ['961-ritual-pro', profile961 as RuntimeProfile],
  ['962-ritual-pro', profile962 as RuntimeProfile],
  ['963-kukmorskiy-kamneobrabatyvayushchiy-zavod', profile963 as RuntimeProfile],
  ['967-grandmemoria', profile967 as RuntimeProfile],
  ['968-ratusha', profile968 as RuntimeProfile],
  ['970-sirius', profile970 as RuntimeProfile],
  ['971-granit-master', profile971 as RuntimeProfile],
  ['973-memoris', profile973 as RuntimeProfile],
])

// Original, exact directory keys are the only supported legacy spellings.
// An encoded path is matched only after one safe URI decode.
export const renamedRoutes = new Map<string,string>([
  [profile1069.key, '1069-ritualnaya-sluzhba'],
  [profile1070.key, '1070-gorodskaya-ritualnaya-sluzhba'],
  [profile1071.key, '1071-grandmemoria'],
  [profile1073.key, '1073-set-salonov-ritualnyh-uslug'],
  [profile1076.key, '1076-ladya'],
  [profile1077.key, '1077-ritual-pro'],
  [profile1080.key, '1080-mfts-ritual'],
  [profile1081.key, '1081-granitnaya-masterskaya'],
  [profile1082.key, '1082-granitnaya-masterskaya'],
  [profile1083.key, '1083-granitnaya-masterskaya'],
  [profile1084.key, '1084-nizhegorodskaya-granitnaya-masterskaya'],
  [profile1085.key, '1085-hudozhestvennaya-granitnaya-masterskaya'],
  [profile1086.key, '1086-nizhegorodskaya-granitnaya-masterskaya'],
  [profile1087.key, '1087-masterskaya-georgiya-zhilina'],
  [profile1088.key, '1088-morozko'],
  [profile1089.key, '1089-masterskaya-rozhkovyh'],
  [profile1090.key, '1090-granitnaya-masterskaya'],
  [profile1091.key, '1091-masterskaya-mihaila-zezina'],
  [profile1092.key, '1092-masterskaya-georgiya-zhilina'],
  [profile1093.key, '1093-masterskaya-po-izgotovleniyu-pamyatnikov'],
  [profile959.key, '959-gorodskaya-ritualnaya-sluzhba'],
  [profile960.key, '960-grandmemoria'],
  [profile961.key, '961-ritual-pro'],
  [profile962.key, '962-ritual-pro'],
  [profile963.key, '963-kukmorskiy-kamneobrabatyvayushchiy-zavod'],
  [profile967.key, '967-grandmemoria'],
  [profile968.key, '968-ratusha'],
  [profile970.key, '970-sirius'],
  [profile971.key, '971-granit-master'],
  [profile973.key, '973-memoris'],
])

// These previously shipped records identify the same branch as their target.
const duplicateRoutes = new Map<string,string>(Object.entries({
  "972-dusha": "1079-dusha",
  "965-dusha": "1074-dusha",
  "964-danila-master": "1078-danila-master",
  "966-danila-master": "1075-danila-master",
  "969-ritual": "1072-ritual"
}))
export const clientRoutes = [...canonical.keys(), ...duplicateRoutes.keys(), ...renamedRoutes.keys()]
export function matchClientRoute(input: string){
  let key = input
  if (key.includes('%')) {
    try { key = decodeURIComponent(key) } catch { return undefined }
  }
  const redirect = renamedRoutes.get(key)
  const canonicalKey = redirect ?? duplicateRoutes.get(key) ?? key
  const profile = canonical.get(canonicalKey)
  return profile ? {canonicalKey, profile, redirect: !!redirect} : undefined
}
