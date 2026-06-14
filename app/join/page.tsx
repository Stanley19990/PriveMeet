"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { User, Mail, Lock, MapPin, Calendar, Loader2, AlertCircle, Upload, Navigation } from "lucide-react"
import { BrandLogo } from "@/components/brand-logo"
import Link from "next/link"

// Worldwide countries and cities data
const worldwideLocations = {
  "United States": [
    "New York",
    "Los Angeles",
    "Chicago",
    "Houston",
    "Phoenix",
    "Philadelphia",
    "San Antonio",
    "San Diego",
    "Dallas",
    "San Jose",
    "Austin",
    "Jacksonville",
    "Fort Worth",
    "Columbus",
    "Charlotte",
    "San Francisco",
    "Indianapolis",
    "Seattle",
    "Denver",
    "Washington DC",
    "Boston",
    "El Paso",
    "Nashville",
    "Detroit",
    "Oklahoma City",
    "Portland",
    "Las Vegas",
    "Memphis",
    "Louisville",
    "Baltimore",
    "Milwaukee",
    "Albuquerque",
    "Tucson",
    "Fresno",
    "Sacramento",
    "Kansas City",
    "Mesa",
    "Atlanta",
    "Omaha",
    "Colorado Springs",
    "Raleigh",
    "Miami",
    "Oakland",
    "Minneapolis",
    "Tulsa",
    "Cleveland",
    "Wichita",
    "Arlington",
  ],
  Canada: [
    "Toronto",
    "Montreal",
    "Vancouver",
    "Calgary",
    "Edmonton",
    "Ottawa",
    "Winnipeg",
    "Quebec City",
    "Hamilton",
    "Kitchener",
    "London",
    "Victoria",
    "Halifax",
    "Oshawa",
    "Windsor",
    "Saskatoon",
    "Regina",
    "Sherbrooke",
    "St. John's",
    "Barrie",
    "Kelowna",
    "Abbotsford",
    "Kingston",
    "Sudbury",
    "Saguenay",
    "Trois-Rivières",
    "Guelph",
    "Cambridge",
    "Whitby",
    "Coquitlam",
    "Saanich",
    "Chatham-Kent",
    "Red Deer",
    "Kamloops",
    "Brantford",
    "Cape Breton",
    "Lethbridge",
    "Saint-Jean-sur-Richelieu",
    "Clarington",
    "Pickering",
    "Nanaimo",
    "Thunder Bay",
    "Waterloo",
    "Delta",
    "Chilliwack",
    "North Vancouver",
    "Maple Ridge",
  ],
  "United Kingdom": [
    "London",
    "Birmingham",
    "Manchester",
    "Glasgow",
    "Liverpool",
    "Leeds",
    "Sheffield",
    "Edinburgh",
    "Bristol",
    "Cardiff",
    "Leicester",
    "Coventry",
    "Bradford",
    "Belfast",
    "Nottingham",
    "Kingston upon Hull",
    "Newcastle upon Tyne",
    "Stoke-on-Trent",
    "Southampton",
    "Derby",
    "Portsmouth",
    "Brighton",
    "Plymouth",
    "Northampton",
    "Reading",
    "Luton",
    "Wolverhampton",
    "Bolton",
    "Bournemouth",
    "Norwich",
    "Swindon",
    "Swansea",
    "Southend-on-Sea",
    "Middlesbrough",
    "Peterborough",
    "Cambridge",
    "Doncaster",
    "York",
    "Poole",
    "Gloucester",
    "Burnley",
    "Huddersfield",
    "Telford",
    "Dundee",
    "Blackpool",
    "Aberdeen",
    "Exeter",
  ],
  Australia: [
    "Sydney",
    "Melbourne",
    "Brisbane",
    "Perth",
    "Adelaide",
    "Gold Coast",
    "Newcastle",
    "Canberra",
    "Sunshine Coast",
    "Wollongong",
    "Logan City",
    "Geelong",
    "Hobart",
    "Townsville",
    "Cairns",
    "Darwin",
    "Toowoomba",
    "Ballarat",
    "Bendigo",
    "Albury",
    "Launceston",
    "Mackay",
    "Rockhampton",
    "Bunbury",
    "Bundaberg",
    "Coffs Harbour",
    "Wagga Wagga",
    "Hervey Bay",
    "Mildura",
    "Shepparton",
    "Port Macquarie",
    "Gladstone",
    "Tamworth",
    "Traralgon",
    "Orange",
    "Dubbo",
    "Geraldton",
    "Bowral",
    "Bathurst",
    "Nowra",
    "Warrnambool",
    "Albany",
    "Warwick",
    "Devonport",
    "Mount Gambier",
    "Kalgoorlie",
  ],
  Germany: [
    "Berlin",
    "Hamburg",
    "Munich",
    "Cologne",
    "Frankfurt",
    "Stuttgart",
    "Düsseldorf",
    "Dortmund",
    "Essen",
    "Leipzig",
    "Bremen",
    "Dresden",
    "Hanover",
    "Nuremberg",
    "Duisburg",
    "Bochum",
    "Wuppertal",
    "Bielefeld",
    "Bonn",
    "Münster",
    "Karlsruhe",
    "Mannheim",
    "Augsburg",
    "Wiesbaden",
    "Gelsenkirchen",
    "Mönchengladbach",
    "Braunschweig",
    "Chemnitz",
    "Kiel",
    "Aachen",
    "Halle",
    "Magdeburg",
    "Freiburg",
    "Krefeld",
    "Lübeck",
    "Oberhausen",
    "Erfurt",
    "Mainz",
    "Rostock",
    "Kassel",
    "Hagen",
    "Potsdam",
    "Saarbrücken",
    "Hamm",
    "Mülheim",
    "Ludwigshafen",
    "Leverkusen",
  ],
  France: [
    "Paris",
    "Marseille",
    "Lyon",
    "Toulouse",
    "Nice",
    "Nantes",
    "Strasbourg",
    "Montpellier",
    "Bordeaux",
    "Lille",
    "Rennes",
    "Reims",
    "Le Havre",
    "Saint-Étienne",
    "Toulon",
    "Grenoble",
    "Dijon",
    "Angers",
    "Nîmes",
    "Villeurbanne",
    "Saint-Denis",
    "Le Mans",
    "Aix-en-Provence",
    "Clermont-Ferrand",
    "Brest",
    "Limoges",
    "Tours",
    "Amiens",
    "Perpignan",
    "Metz",
    "Besançon",
    "Boulogne-Billancourt",
    "Orléans",
    "Mulhouse",
    "Rouen",
    "Pau",
    "Caen",
    "La Rochelle",
    "Nancy",
    "Argenteuil",
    "Saint-Denis",
    "Montreuil",
    "Roubaix",
    "Tourcoing",
    "Nanterre",
    "Avignon",
  ],
  Italy: [
    "Rome",
    "Milan",
    "Naples",
    "Turin",
    "Palermo",
    "Genoa",
    "Bologna",
    "Florence",
    "Bari",
    "Catania",
    "Venice",
    "Verona",
    "Messina",
    "Padua",
    "Trieste",
    "Taranto",
    "Brescia",
    "Parma",
    "Prato",
    "Modena",
    "Reggio Calabria",
    "Reggio Emilia",
    "Perugia",
    "Livorno",
    "Ravenna",
    "Cagliari",
    "Foggia",
    "Rimini",
    "Salerno",
    "Ferrara",
    "Sassari",
    "Latina",
    "Giugliano",
    "Monza",
    "Syracuse",
    "Pescara",
    "Bergamo",
    "Forlì",
    "Trento",
    "Vicenza",
    "Terni",
    "Bolzano",
    "Novara",
    "Piacenza",
    "Ancona",
    "Andria",
    "Arezzo",
  ],
  Spain: [
    "Madrid",
    "Barcelona",
    "Valencia",
    "Seville",
    "Zaragoza",
    "Málaga",
    "Murcia",
    "Palma",
    "Las Palmas",
    "Bilbao",
    "Alicante",
    "Córdoba",
    "Valladolid",
    "Vigo",
    "Gijón",
    "Hospitalet",
    "A Coruña",
    "Vitoria-Gasteiz",
    "Granada",
    "Elche",
    "Oviedo",
    "Badalona",
    "Cartagena",
    "Terrassa",
    "Jerez",
    "Sabadell",
    "Móstoles",
    "Santa Cruz",
    "Pamplona",
    "Almería",
    "Alcalá de Henares",
    "Fuenlabrada",
    "Leganés",
    "Santander",
    "Burgos",
    "Castellón",
    "Alcorcón",
    "Albacete",
    "Getafe",
    "Salamanca",
    "Huelva",
    "Badajoz",
    "Logroño",
    "Tarragona",
    "Lleida",
    "Marbella",
  ],
  Japan: [
    "Tokyo",
    "Yokohama",
    "Osaka",
    "Nagoya",
    "Sapporo",
    "Fukuoka",
    "Kobe",
    "Kawasaki",
    "Kyoto",
    "Saitama",
    "Hiroshima",
    "Sendai",
    "Kitakyushu",
    "Chiba",
    "Sakai",
    "Niigata",
    "Hamamatsu",
    "Okayama",
    "Sagamihara",
    "Shizuoka",
    "Kumamoto",
    "Kagoshima",
    "Matsuyama",
    "Kanazawa",
    "Utsunomiya",
    "Matsudo",
    "Kawaguchi",
    "Ichikawa",
    "Suita",
    "Toyama",
    "Toyota",
    "Takamatsu",
    "Machida",
    "Gifu",
    "Fujisawa",
    "Kashiwa",
    "Toyonaka",
    "Nagano",
    "Toyohashi",
    "Ichinomiya",
    "Wakayama",
    "Okazaki",
    "Miyazaki",
    "Nara",
    "Suginami",
    "Takatsuki",
  ],
  China: [
    "Shanghai",
    "Beijing",
    "Chongqing",
    "Tianjin",
    "Guangzhou",
    "Shenzhen",
    "Wuhan",
    "Dongguan",
    "Chengdu",
    "Nanjing",
    "Foshan",
    "Shenyang",
    "Hangzhou",
    "Xi'an",
    "Harbin",
    "Qingdao",
    "Zhengzhou",
    "Shijiazhuang",
    "Suzhou",
    "Dalian",
    "Changchun",
    "Jinan",
    "Changsha",
    "Taiyuan",
    "Kunming",
    "Ürümqi",
    "Hefei",
    "Fuzhou",
    "Wuxi",
    "Zhongshan",
    "Wenzhou",
    "Nanning",
    "Nanchang",
    "Guiyang",
    "Zibo",
    "Xuzhou",
    "Lanzhou",
    "Changzhou",
    "Ningbo",
    "Baoding",
    "Shaoxing",
    "Cangzhou",
    "Luoyang",
    "Weifang",
    "Handan",
    "Yantai",
  ],
  India: [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Ahmedabad",
    "Chennai",
    "Kolkata",
    "Surat",
    "Pune",
    "Jaipur",
    "Lucknow",
    "Kanpur",
    "Nagpur",
    "Indore",
    "Thane",
    "Bhopal",
    "Visakhapatnam",
    "Pimpri-Chinchwad",
    "Patna",
    "Vadodara",
    "Ghaziabad",
    "Ludhiana",
    "Agra",
    "Nashik",
    "Faridabad",
    "Meerut",
    "Rajkot",
    "Kalyan-Dombivli",
    "Vasai-Virar",
    "Varanasi",
    "Srinagar",
    "Aurangabad",
    "Dhanbad",
    "Amritsar",
    "Navi Mumbai",
    "Allahabad",
    "Ranchi",
    "Howrah",
    "Coimbatore",
    "Jabalpur",
    "Gwalior",
    "Vijayawada",
    "Jodhpur",
    "Madurai",
    "Raipur",
    "Kota",
  ],
  Brazil: [
    "São Paulo",
    "Rio de Janeiro",
    "Brasília",
    "Salvador",
    "Fortaleza",
    "Belo Horizonte",
    "Manaus",
    "Curitiba",
    "Recife",
    "Goiânia",
    "Belém",
    "Porto Alegre",
    "Guarulhos",
    "Campinas",
    "São Luís",
    "São Gonçalo",
    "Maceió",
    "Duque de Caxias",
    "Nova Iguaçu",
    "Teresina",
    "Natal",
    "Osasco",
    "Campo Grande",
    "Santo André",
    "João Pessoa",
    "Jaboatão dos Guararapes",
    "Contagem",
    "São Bernardo do Campo",
    "Uberlândia",
    "Sorocaba",
    "Aracaju",
    "Feira de Santana",
    "Cuiabá",
    "Joinville",
    "Juiz de Fora",
    "Londrina",
    "Aparecida de Goiânia",
    "Ananindeua",
    "Porto Velho",
    "Serra",
    "Niterói",
    "Caxias do Sul",
    "Campos dos Goytacazes",
    "Vila Velha",
    "Florianópolis",
    "Mauá",
    "Carapicuíba",
  ],
  Mexico: [
    "Mexico City",
    "Guadalajara",
    "Monterrey",
    "Puebla",
    "Tijuana",
    "León",
    "Juárez",
    "Torreón",
    "Querétaro",
    "San Luis Potosí",
    "Mérida",
    "Mexicali",
    "Aguascalientes",
    "Cuernavaca",
    "Acapulco",
    "Saltillo",
    "Hermosillo",
    "Culiacán",
    "Chihuahua",
    "Morelia",
    "Tampico",
    "Xalapa",
    "Reynosa",
    "Tuxtla Gutiérrez",
    "Durango",
    "Toluca",
    "Chimalhuacán",
    "Tlalnepantla",
    "Cuautitlán Izcalli",
    "Atizapán",
    "Tonalá",
    "Mazatlán",
    "Irapuato",
    "Nuevo Laredo",
    "Xico",
    "Veracruz",
    "Villahermosa",
    "General Escobedo",
    "Tlaquepaque",
    "Matamoros",
    "Naucalpan",
    "Victoria",
    "Ciudad López Mateos",
    "Ensenada",
    "Gómez Palacio",
    "Uruapan",
    "Los Mochis",
  ],
  Russia: [
    "Moscow",
    "Saint Petersburg",
    "Novosibirsk",
    "Yekaterinburg",
    "Nizhny Novgorod",
    "Kazan",
    "Chelyabinsk",
    "Omsk",
    "Samara",
    "Rostov-on-Don",
    "Ufa",
    "Krasnoyarsk",
    "Perm",
    "Voronezh",
    "Volgograd",
    "Krasnodar",
    "Saratov",
    "Tyumen",
    "Tolyatti",
    "Izhevsk",
    "Barnaul",
    "Ulyanovsk",
    "Irkutsk",
    "Vladivostok",
    "Yaroslavl",
    "Habarovsk",
    "Makhachkala",
    "Tomsk",
    "Orenburg",
    "Kemerovo",
    "Novokuznetsk",
    "Ryazan",
    "Naberezhnye Chelny",
    "Astrakhan",
    "Penza",
    "Lipetsk",
    "Tula",
    "Kirov",
    "Cheboksary",
    "Kaliningrad",
    "Bryansk",
    "Kursk",
    "Ivanovo",
    "Magnitogorsk",
    "Tver",
    "Stavropol",
  ],
  "South Africa": [
    "Cape Town",
    "Johannesburg",
    "Durban",
    "Pretoria",
    "Port Elizabeth",
    "Pietermaritzburg",
    "Benoni",
    "Tembisa",
    "East London",
    "Vereeniging",
    "Bloemfontein",
    "Boksburg",
    "Welkom",
    "Newcastle",
    "Krugersdorp",
    "Diepsloot",
    "Botshabelo",
    "Brakpan",
    "Witbank",
    "Oberholzer",
    "Centurion",
    "Springs",
    "Uitenhage",
    "Roodepoort",
    "Paarl",
    "Potchefstroom",
    "Carletonville",
    "Klerksdorp",
    "Midrand",
    "Mmabatho",
    "Vanderbijlpark",
    "Secunda",
    "Kimberley",
    "Rustenburg",
    "Nigel",
    "Bisho",
    "Randfontein",
    "Westonaria",
    "Mthatha",
    "Polokwane",
    "Phuthaditjhaba",
    "Nelspruit",
    "Kroonstad",
    "Bethlehem",
    "Potgietersrus",
    "Standerton",
  ],
  Argentina: [
    "Buenos Aires",
    "Córdoba",
    "Rosario",
    "Mendoza",
    "Tucumán",
    "La Plata",
    "Mar del Plata",
    "Salta",
    "Santa Fe",
    "San Juan",
    "Resistencia",
    "Santiago del Estero",
    "Corrientes",
    "Posadas",
    "Neuquén",
    "Bahía Blanca",
    "Paraná",
    "Formosa",
    "San Luis",
    "La Rioja",
    "Catamarca",
    "Río Cuarto",
    "Comodoro Rivadavia",
    "San Rafael",
    "Concordia",
    "San Nicolás",
    "San Salvador de Jujuy",
    "Tandil",
    "Venado Tuerto",
    "Reconquista",
    "Olavarría",
    "Azul",
    "Pergamino",
    "San Francisco",
    "Rafaela",
    "Campana",
    "Villa María",
    "Río Gallegos",
    "Ushuaia",
    "Trelew",
    "Puerto Madryn",
    "Viedma",
    "San Carlos de Bariloche",
    "General Roca",
    "Cipolletti",
    "Villa Mercedes",
  ],
  Chile: [
    "Santiago",
    "Valparaíso",
    "Concepción",
    "La Serena",
    "Antofagasta",
    "Temuco",
    "Rancagua",
    "Talca",
    "Arica",
    "Chillán",
    "Iquique",
    "Los Ángeles",
    "Puerto Montt",
    "Valdivia",
    "Osorno",
    "Quilpué",
    "Villa Alemana",
    "Curicó",
    "Melipilla",
    "Copiapó",
    "La Pintana",
    "Coquimbo",
    "San Antonio",
    "Calama",
    "Linares",
    "Talagante",
    "Limache",
    "Ovalle",
    "Quillota",
    "Los Andes",
    "Cauquenes",
    "Rengo",
    "Buin",
    "Constitución",
    "Parral",
    "Illapel",
    "San Felipe",
    "Lota",
    "Tomé",
    "Lebu",
    "Angol",
    "Castro",
    "Ancud",
    "Coyhaique",
    "Puerto Aysén",
    "Punta Arenas",
  ],
  Colombia: [
    "Bogotá",
    "Medellín",
    "Cali",
    "Barranquilla",
    "Cartagena",
    "Cúcuta",
    "Bucaramanga",
    "Pereira",
    "Santa Marta",
    "Ibagué",
    "Pasto",
    "Manizales",
    "Neiva",
    "Soledad",
    "Armenia",
    "Villavicencio",
    "Soacha",
    "Valledupar",
    "Montería",
    "Itagüí",
    "Palmira",
    "Buenaventura",
    "Floridablanca",
    "Sincelejo",
    "Popayán",
    "Barrancabermeja",
    "Dos Quebradas",
    "Tulúa",
    "Envigado",
    "Cartago",
    "Girardot",
    "Bello",
    "Maicao",
    "Facatativá",
    "Sogamoso",
    "Riohacha",
    "Duitama",
    "Tunja",
    "Guadalajara de Buga",
    "Turbo",
    "Malambo",
    "Sahagún",
    "Espinal",
    "Girón",
    "Piedecuesta",
    "Fusagasugá",
    "Apartadó",
  ],
  Peru: [
    "Lima",
    "Arequipa",
    "Trujillo",
    "Chiclayo",
    "Huancayo",
    "Piura",
    "Iquitos",
    "Cusco",
    "Chimbote",
    "Tacna",
    "Juliaca",
    "Ica",
    "Sullana",
    "Ayacucho",
    "Chincha Alta",
    "Huánuco",
    "Pucallpa",
    "Tarapoto",
    "Puno",
    "Tumbes",
    "Talara",
    "Jaén",
    "Huaraz",
    "Chachapoyas",
    "Cerro de Pasco",
    "Moyobamba",
    "Catacaos",
    "Chulucanas",
    "Juanjuí",
    "Santiago de Cao",
    "Moquegua",
    "Abancay",
    "Huacho",
    "Ferreñafe",
    "Yurimaguas",
    "Espinar",
    "Sicuani",
    "Tingo María",
    "Huamachuco",
    "Bagua Grande",
    "Tarata",
    "Contamana",
    "Ilave",
    "Nazca",
    "Chancay",
    "La Unión",
  ],
  Venezuela: [
    "Caracas",
    "Maracaibo",
    "Valencia",
    "Barquisimeto",
    "Maracay",
    "Ciudad Guayana",
    "Barcelona",
    "Maturín",
    "San Cristóbal",
    "Ciudad Bolívar",
    "Cumana",
    "Mérida",
    "Cabimas",
    "Turmero",
    "Barinas",
    "Catia La Mar",
    "Petare",
    "Punto Fijo",
    "Los Teques",
    "Guarenas",
    "Acarigua",
    "Araure",
    "El Tigre",
    "Coro",
    "Guacara",
    "Carúpano",
    "Porlamar",
    "La Guaira",
    "Guanare",
    "San Fernando de Apure",
    "Calabozo",
    "Valle de la Pascua",
    "Upata",
    "Machiques",
    "San Juan de los Morros",
    "Ocumare del Tuy",
    "Charallave",
    "Santa Teresa del Tuy",
    "Cagua",
    "Puerto Cabello",
    "Tinaquillo",
    "San Carlos",
    "Villa de Cura",
    "Yaritagua",
    "Chivacoa",
    "Nirgua",
  ],
  Ecuador: [
    "Quito",
    "Guayaquil",
    "Cuenca",
    "Santo Domingo",
    "Machala",
    "Durán",
    "Manta",
    "Portoviejo",
    "Loja",
    "Ambato",
    "Esmeraldas",
    "Quevedo",
    "Riobamba",
    "Milagro",
    "Ibarra",
    "La Libertad",
    "Babahoyo",
    "Sangolquí",
    "Daule",
    "Latacunga",
    "Pasaje",
    "Montecristi",
    "Chone",
    "El Carmen",
    "Salinas",
    "Azogues",
    "Macas",
    "Santa Elena",
    "Ventanas",
    "Jipijapa",
    "Puyo",
    "Rosa Zarate",
    "Atuntaqui",
    "Cayambe",
    "Guaranda",
    "Zamora",
    "Nueva Loja",
    "Tena",
    "Tulcán",
    "Bahía de Caráquez",
    "Calceta",
    "El Triunfo",
    "Playas",
    "Pedro Carbo",
    "Samborondón",
    "Vinces",
  ],
  Uruguay: [
    "Montevideo",
    "Salto",
    "Paysandú",
    "Las Piedras",
    "Rivera",
    "Maldonado",
    "Tacuarembó",
    "Melo",
    "Mercedes",
    "Artigas",
    "Minas",
    "San José de Mayo",
    "Durazno",
    "Florida",
    "Barros Blancos",
    "Ciudad de la Costa",
    "San Carlos",
    "Rocha",
    "Fray Bentos",
    "Trinidad",
    "Canelones",
    "Carmelo",
    "Colonia del Sacramento",
    "Nueva Helvecia",
    "Pando",
    "Young",
    "Dolores",
    "Río Branco",
    "Chuy",
    "Treinta y Tres",
    "Juan Lacaze",
    "Bella Unión",
    "La Paz",
    "Progreso",
    "Atlántida",
    "Sauce",
    "Santa Lucía",
    "Tala",
    "San Ramón",
    "Rosario",
    "Sarandí Grande",
    "Toledo",
    "Paso de los Toros",
    "Guichón",
    "Cardona",
    "Sarandi del Yi",
  ],
  Paraguay: [
    "Asunción",
    "Ciudad del Este",
    "San Lorenzo",
    "Luque",
    "Capiatá",
    "Lambaré",
    "Fernando de la Mora",
    "Limpio",
    "Ñemby",
    "Encarnación",
    "Mariano Roque Alonso",
    "Pedro Juan Caballero",
    "Coronel Oviedo",
    "Concepción",
    "Villa Elisa",
    "Itauguá",
    "Villa Hayes",
    "Caaguazú",
    "Villarrica",
    "Caacupé",
    "Paraguarí",
    "Itá",
    "Hernandarias",
    "Presidente Franco",
    "Carapeguá",
    "San Antonio",
    "Ypacaraí",
    "Areguá",
    "Tobatí",
    "Eusebio Ayala",
    "Guarambaré",
    "San Pedro",
    "Pilar",
    "Ayolas",
    "Villa Rica",
    "Coronel Bogado",
    "Bella Vista",
    "Horqueta",
    "Santaní",
    "San Estanislao",
    "Yby Yaú",
    "Caazapá",
    "San Juan Nepomuceno",
    "Quiindy",
    "Mbuyapey",
    "Acahay",
  ],
  Bolivia: [
    "La Paz",
    "Santa Cruz",
    "Cochabamba",
    "Oruro",
    "Sucre",
    "Potosí",
    "Tarija",
    "Sacaba",
    "Quillacollo",
    "Montero",
    "Trinidad",
    "El Alto",
    "Riberalta",
    "Tiquipaya",
    "Cobija",
    "Yacuiba",
    "Warnes",
    "Llallagua",
    "Tupiza",
    "Camiri",
    "Colcapirhua",
    "Guayaramerín",
    "Villamontes",
    "Mizque",
    "Vinto",
    "Puerto Suárez",
    "Cliza",
    "Punata",
    "San Ignacio de Velasco",
    "Mineros",
    "Villazón",
    "Bermejo",
    "Uyuni",
    "San Borja",
    "Rurrenabaque",
    "Coroico",
    "Copacabana",
    "Sorata",
    "Achacachi",
    "Viacha",
    "Patacamaya",
    "Caranavi",
    "Chulumani",
    "Ivirgarzama",
    "Villa Tunari",
    "Shinahota",
  ],
  Netherlands: [
    "Amsterdam",
    "Rotterdam",
    "The Hague",
    "Utrecht",
    "Eindhoven",
    "Tilburg",
    "Groningen",
    "Almere",
    "Breda",
    "Nijmegen",
    "Enschede",
    "Haarlem",
    "Arnhem",
    "Zaanstad",
    "Amersfoort",
    "Apeldoorn",
    "'s-Hertogenbosch",
    "Hoofddorp",
    "Maastricht",
    "Leiden",
    "Dordrecht",
    "Zoetermeer",
    "Zwolle",
    "Deventer",
    "Delft",
    "Alkmaar",
    "Leeuwarden",
    "Sittard",
    "Venlo",
    "Helmond",
    "Groningen",
    "Purmerend",
    "Roosendaal",
    "Schiedam",
    "Spijkenisse",
    "Almelo",
    "Vlaardingen",
    "Hilversum",
    "Gouda",
    "Hoorn",
    "Velsen",
    "Assen",
    "Ridderkerk",
    "Emmen",
    "Amstelveen",
    "Veenendaal",
  ],
  Belgium: [
    "Brussels",
    "Antwerp",
    "Ghent",
    "Charleroi",
    "Liège",
    "Bruges",
    "Namur",
    "Leuven",
    "Mons",
    "Aalst",
    "Mechelen",
    "La Louvière",
    "Kortrijk",
    "Hasselt",
    "Sint-Niklaas",
    "Ostend",
    "Genk",
    "Seraing",
    "Roeselare",
    "Mouscron",
    "Verviers",
    "Dendermonde",
    "Beringen",
    "Turnhout",
    "Vilvoorde",
    "Lokeren",
    "Sint-Truiden",
    "Herstal",
    "Brasschaat",
    "Grimbergen",
    "Waregem",
    "Lier",
    "Mortsel",
    "Geraardsbergen",
    "Ieper",
    "Deinze",
    "Bilzen",
    "Wavre",
    "Lommel",
    "Ninove",
    "Geel",
    "Genk",
    "Halle",
    "Oudenaarde",
    "Aarschot",
    "Tongeren",
  ],
  Switzerland: [
    "Zurich",
    "Geneva",
    "Basel",
    "Bern",
    "Lausanne",
    "Winterthur",
    "Lucerne",
    "St. Gallen",
    "Lugano",
    "Biel",
    "Thun",
    "Köniz",
    "La Chaux-de-Fonds",
    "Schaffhausen",
    "Fribourg",
    "Chur",
    "Vernier",
    "Neuchâtel",
    "Uster",
    "Sion",
    "Emmen",
    "Zug",
    "Yverdon-les-Bains",
    "Dübendorf",
    "Dietikon",
    "Montreux",
    "Frauenfeld",
    "Kreuzlingen",
    "Rapperswil-Jona",
    "Carouge",
    "Nyon",
    "Baar",
    "Lancy",
    "Bulle",
    "Wettingen",
    "Olten",
    "Pully",
    "Renens",
    "Wädenswil",
    "Allschwil",
    "Meyrin",
    "Steffisburg",
    "Kriens",
    "Bellinzona",
    "Horgen",
  ],
  Austria: [
    "Vienna",
    "Graz",
    "Linz",
    "Salzburg",
    "Innsbruck",
    "Klagenfurt",
    "Villach",
    "Wels",
    "Sankt Pölten",
    "Dornbirn",
    "Steyr",
    "Wiener Neustadt",
    "Feldkirch",
    "Bregenz",
    "Leonding",
    "Klosterneuburg",
    "Baden",
    "Wolfsberg",
    "Leoben",
    "Krems",
    "Traun",
    "Amstetten",
    "Kapfenberg",
    "Mödling",
    "Hallein",
    "Kufstein",
    "Traiskirchen",
    "Schwechat",
    "Braunau am Inn",
    "Stockerau",
    "Saalfelden",
    "Ansfelden",
    "Tulln",
    "Hohenems",
    "Spittal an der Drau",
    "Telfs",
    "Ternitz",
    "Perchtoldsdorf",
    "Feldkirchen",
    "Bludenz",
    "Bad Ischl",
    "Eisenstadt",
    "Seekirchen",
    "Kitzbühel",
    "Lienz",
    "Gmunden",
  ],
  Sweden: [
    "Stockholm",
    "Gothenburg",
    "Malmö",
    "Uppsala",
    "Västerås",
    "Örebro",
    "Linköping",
    "Helsingborg",
    "Jönköping",
    "Norrköping",
    "Lund",
    "Umeå",
    "Gävle",
    "Borås",
    "Södertälje",
    "Eskilstuna",
    "Halmstad",
    "Växjö",
    "Karlstad",
    "Sundsvall",
    "Trollhättan",
    "Östersund",
    "Borlänge",
    "Falun",
    "Skövde",
    "Karlskrona",
    "Kristianstad",
    "Kalmar",
    "Vänersborg",
    "Nyköping",
    "Motala",
    "Sandviken",
    "Örnsköldsvik",
    "Landskrona",
    "Åkersberga",
    "Falköping",
    "Trelleborg",
    "Lidköping",
    "Uddevalla",
    "Katrineholm",
    "Boden",
    "Kungälv",
    "Huskvarna",
    "Strängnäs",
    "Partille",
    "Lerum",
  ],
  Norway: [
    "Oslo",
    "Bergen",
    "Stavanger",
    "Trondheim",
    "Fredrikstad",
    "Kristiansand",
    "Sandnes",
    "Tromsø",
    "Sarpsborg",
    "Skien",
    "Ålesund",
    "Sandefjord",
    "Haugesund",
    "Tønsberg",
    "Moss",
    "Drammen",
    "Grimstad",
    "Bodø",
    "Arendal",
    "Hamar",
    "Ytrebygda",
    "Larvik",
    "Halden",
    "Lillehammer",
    "Mo i Rana",
    "Molde",
    "Horten",
    "Gjøvik",
    "Harstad",
    "Askøy",
    "Kristiansund",
    "Narvik",
    "Mandal",
    "Steinkjer",
    "Jessheim",
    "Portør",
    "Lørenskog",
    "Sandnessjøen",
    "Elverum",
    "Tromsdalen",
    "Ski",
    "Ås",
    "Kongsberg",
    "Hokksund",
    "Askim",
  ],
  Denmark: [
    "Copenhagen",
    "Aarhus",
    "Odense",
    "Aalborg",
    "Esbjerg",
    "Randers",
    "Kolding",
    "Horsens",
    "Vejle",
    "Roskilde",
    "Herning",
    "Hørsholm",
    "Helsingør",
    "Silkeborg",
    "Næstved",
    "Fredericia",
    "Viborg",
    "Køge",
    "Holstebro",
    "Taastrup",
    "Slagelse",
    "Hillerød",
    "Sønderborg",
    "Svendborg",
    "Hjørring",
    "Frederikshavn",
    "Glostrup",
    "Haderslev",
    "Nørresundby",
    "Ringsted",
    "Ølstykke-Stenløse",
    "Skive",
    "Korsør",
    "Holbæk taastrup",
    "Tåstrup",
    "Charlottenlund",
    "Birkerød",
    "Høje-Taastrup",
    "Albertslund",
    "Farum",
    "Lillerød",
    "Ishøj",
    "Ballerup",
    "Gentofte",
    "Gladsaxe",
    "Lyngby-Taarbæk",
  ],
  Finland: [
    "Helsinki",
    "Espoo",
    "Tampere",
    "Vantaa",
    "Oulu",
    "Turku",
    "Jyväskylä",
    "Lahti",
    "Kuopio",
    "Pori",
    "Kouvola",
    "Joensuu",
    "Lappeenranta",
    "Hämeenlinna",
    "Vaasa",
    "Seinäjoki",
    "Rovaniemi",
    "Mikkeli",
    "Kotka",
    "Salo",
    "Porvoo",
    "Kokkola",
    "Hyvinkää",
    "Lohja",
    "Järvenpää",
    "Rauma",
    "Tuusula",
    "Kirkkonummi",
    "Kajaani",
    "Kerava",
    "Savonlinna",
    "Nokia",
    "Ylöjärvi",
    "Tornio",
    "Riihimäki",
    "Vihti",
    "Iisalmi",
    "Raisio",
    "Raahe",
    "Valkeakoski",
    "Imatra",
    "Hamina",
    "Forssa",
    "Äänekoski",
    "Heinola",
    "Kuusamo",
  ],
  Iceland: [
    "Reykjavik",
    "Kópavogur",
    "Hafnarfjörður",
    "Akureyri",
    "Reykjanesbær",
    "Garðabær",
    "Mosfellsbær",
    "Árborg",
    "Akranes",
    "Fjarðabyggð",
    "Mulathing",
    "Selfoss",
    "Seltjarnarnes",
    "Vestmannaeyjar",
    "Grindavík",
    "Ísafjörður",
    "Álftanes",
    "Garður",
    "Egilsstaðir",
    "Húsavík",
    "Sandgerði",
    "Þorlákshöfn",
    "Vogar",
    "Hveragerði",
    "Bolungarvík",
    "Dalvík",
    "Stykkishólmur",
    "Eskifjörður",
    "Ólafsfjörður",
    "Blönduós",
    "Höfn",
    "Siglufjörður",
    "Þórshöfn",
    "Vík",
    "Sauðárkrókur",
    "Borgarnes",
    "Reyðarfjörður",
    "Patreksfjörður",
    "Djúpivogur",
    "Neskaupstaður",
    "Grundarfjörður",
    "Stokkseyri",
    "Flateyri",
    "Súðavík",
    "Tálknafjörður",
    "Bíldudalur",
  ],
  Portugal: [
    "Lisbon",
    "Porto",
    "Vila Nova de Gaia",
    "Amadora",
    "Braga",
    "Funchal",
    "Coimbra",
    "Setúbal",
    "Almada",
    "Agualva-Cacém",
    "Queluz",
    "Rio Tinto",
    "Barreiro",
    "Montijo",
    "Sacavém",
    "Venda Nova",
    "Odivelas",
    "Corroios",
    "Loures",
    "Matosinhos",
    "Gondomar",
    "Vila Franca de Xira",
    "Moita",
    "Maia",
    "Faro",
    "Canidelo",
    "Vila do Conde",
    "Marinha Grande",
    "Póvoa de Varzim",
    "Beja",
    "Vila Real",
    "Ermesinde",
    "Portimão",
    "Évora",
    "Angra do Heroísmo",
    "Costa da Caparica",
    "Santarém",
    "Carcavelos",
    "Paços de Ferreira",
    "Torres Vedras",
    "São Mamede de Infesta",
    "Sintra",
    "Fafe",
    "Famalicão",
    "Leiria",
    "Aveiro",
  ],
  Greece: [
    "Athens",
    "Thessaloniki",
    "Patras",
    "Piraeus",
    "Larissa",
    "Heraklion",
    "Peristeri",
    "Kallithea",
    "Acharnes",
    "Kalamaria",
    "Nikaia",
    "Glyfada",
    "Volos",
    "Ilio",
    "Ilioupoli",
    "Keratsini",
    "Evosmos",
    "Chalandri",
    "Nea Ionia",
    "Marousi",
    "Nea Smyrni",
    "Galatssi",
    "Aigaleo",
    "Vyronas",
    "Kavala",
    "Galatsi",
    "Chalcis",
    "Serres",
    "Alexandroupoli",
    "Xanthi",
    "Katerini",
    "Trikala",
    "Lamia",
    "Chios",
    "Veria",
    "Komotini",
    "Rethymno",
    "Agrinio",
    "Mytilene",
    "Karditsa",
    "Giannitsa",
    "Eleusis",
    "Corfu",
    "Pyrgos",
    "Kozani",
    "Drama",
  ],
  Turkey: [
    "Istanbul",
    "Ankara",
    "Izmir",
    "Bursa",
    "Adana",
    "Gaziantep",
    "Konya",
    "Antalya",
    "Kayseri",
    "Mersin",
    "Eskişehir",
    "Diyarbakır",
    "Samsun",
    "Denizli",
    "Şanlıurfa",
    "Adapazarı",
    "Malatya",
    "Kahramanmaraş",
    "Erzurum",
    "Van",
    "Batman",
    "Elâzığ",
    "İzmit",
    "Manisa",
    "Sivas",
    "Gebze",
    "Balıkesir",
    "Tarsus",
    "Kütahya",
    "Trabzon",
    "Çorum",
    "Adıyaman",
    "Osmaniye",
    "Kırıkkale",
    "Antakya",
    "Aydın",
    "İskenderun",
    "Uşak",
    "Aksaray",
    "Afyon",
    "Isparta",
    "İnegöl",
    "Tekirdağ",
    "Edirne",
    "Darıca",
    "Ordu",
  ],
  Egypt: [
    "Cairo",
    "Alexandria",
    "Giza",
    "Shubra El Kheima",
    "Port Said",
    "Suez",
    "Luxor",
    "Mansoura",
    "El Mahalla El Kubra",
    "Tanta",
    "Asyut",
    "Ismailia",
    "Fayyum",
    "Zagazig",
    "Aswan",
    "Damietta",
    "Damanhur",
    "Minya",
    "Beni Suef",
    "Hurghada",
    "Qena",
    "Sohag",
    "Shibin El Kom",
    "Banha",
    "Kafr el-Sheikh",
    "Arish",
    "Mallawi",
    "10th of Ramadan City",
    "Bilbays",
    "Marsa Matruh",
    "Idfu",
    "Mit Ghamr",
    "Al Hamidiyya",
    "Desouk",
    "Qalyub",
    "Abu Kabir",
    "Kafr el-Dawwar",
    "Girga",
    "Akhmim",
    "Matareya",
    "Samalut",
    "Qus",
    "Dikirnis",
    "Rosetta",
    "Al Fashn",
    "Kom Hamada",
  ],
  "South Korea": [
    "Seoul",
    "Busan",
    "Incheon",
    "Daegu",
    "Daejeon",
    "Gwangju",
    "Suwon",
    "Ulsan",
    "Changwon",
    "Goyang",
    "Yongin",
    "Seongnam",
    "Bucheon",
    "Cheongju",
    "Ansan",
    "Jeonju",
    "Anyang",
    "Cheonan",
    "Pohang",
    "Uijeongbu",
    "Siheung",
    "Gimhae",
    "Pyeongtaek",
    "Jinju",
    "Yangsan",
    "Hwaseong",
    "Gunpo",
    "Osan",
    "Gwangmyeong",
    "Jeju City",
    "Iksan",
    "Wonju",
    "Suncheon",
    "Gunsan",
    "Mokpo",
    "Gimpo",
    "Jeju",
    "Paju",
    "Gangneung",
    "Hanam",
    "Asan",
    "Namyangju",
    "Chuncheon",
    "Gyeongju",
    "Guri",
    "Gwacheon",
  ],
  Thailand: [
    "Bangkok",
    "Samut Prakan",
    "Mueang Nonthaburi",
    "Udon Thani",
    "Chon Buri",
    "Nakhon Ratchasima",
    "Chiang Mai",
    "Hat Yai",
    "Pak Kret",
    "Si Racha",
    "Phra Pradaeng",
    "Lampang",
    "Khon Kaen",
    "Nakhon Si Thammarat",
    "Ubon Ratchathani",
    "Surat Thani",
    "Rayong",
    "Phitsanulok",
    "Phuket",
    "Nakhon Pathom",
    "Chiang Rai",
    "Yala",
    "Chaophraya Surasak",
    "Pattaya",
    "Phrae",
    "Songkhla",
    "Saraburi",
    "Nong Khai",
    "Trang",
    "Krabi",
    "Kanchanaburi",
    "Prachuap Khiri Khan",
    "Ratchaburi",
    "Samut Songkhram",
    "Phetchaburi",
    "Hua Hin",
    "Cha-am",
    "Chumphon",
    "Ranong",
    "Phang Nga",
    "Satun",
    "Pattani",
    "Narathiwat",
    "Tak",
    "Mae Hong Son",
    "Nan",
  ],
  Malaysia: [
    "Kuala Lumpur",
    "George Town",
    "Ipoh",
    "Shah Alam",
    "Petaling Jaya",
    "Johor Bahru",
    "Seremban",
    "Kuala Terengganu",
    "Kota Bharu",
    "Kota Kinabalu",
    "Sandakan",
    "Kuching",
    "Tawau",
    "Miri",
    "Alor Setar",
    "Kangar",
    "Kuantan",
    "Taiping",
    "Sibu",
    "Malacca City",
    "Bintulu",
    "Kulim",
    "Muar",
    "Batu Pahat",
    "Klang",
    "Pasir Gudang",
    "Kuala Langat",
    "Temerloh",
    "Bentong",
    "Raub",
    "Segamat",
    "Kluang",
    "Bera",
    "Mersing",
    "Pontian",
    "Tangkak",
    "Ledang",
    "Labis",
    "Chaah",
    "Yong Peng",
    "Ayer Hitam",
    "Benut",
    "Kulai",
    "Senai",
    "Masai",
    "Gelang Patah",
  ],
  Singapore: [
    "Singapore",
    "Jurong West",
    "Bedok",
    "Tampines",
    "Woodlands",
    "Sengkang",
    "Hougang",
    "Yishun",
    "Ang Mo Kio",
    "Toa Payoh",
    "Pasir Ris",
    "Punggol",
    "Bishan",
    "Clementi",
    "Geylang",
    "Kallang",
    "Queenstown",
    "Choa Chu Kang",
    "Serangoon",
    "Bukit Merah",
    "Bukit Batok",
    "Bukit Panjang",
    "Jurong East",
    "Marine Parade",
    "Central Water Catchment",
    "Sembawang",
    "Mandai",
    "Novena",
    "Tanglin",
    "Orchard",
    "River Valley",
    "Rochor",
    "Straits View",
    "Marina East",
    "Marina South",
    "Outram",
    "Singapore River",
    "Museum",
    "Newton",
    "Bukit Timah",
    "Holland",
    "Lim Chu Kang",
    "Choa Chu Kang",
    "Tengah",
    "Western Water Catchment",
    "Western Islands",
  ],
  Philippines: [
    "Manila",
    "Quezon City",
    "Caloocan",
    "Las Piñas",
    "Makati",
    "Pasig",
    "Taguig",
    "Marikina",
    "Muntinlupa",
    "Parañaque",
    "Valenzuela",
    "Malabon",
    "Mandaluyong",
    "Navotas",
    "San Juan",
    "Pasay",
    "Cebu City",
    "Davao City",
    "Zamboanga City",
    "Antipolo",
    "Cagayan de Oro",
    "Iloilo City",
    "Bacolod",
    "General Santos",
    "Butuan",
    "Iligan",
    "Olongapo",
    "Baguio",
    "Ormoc",
    "Biñan",
    "Bacoor",
    "Imus",
    "Dasmariñas",
    "General Trias",
    "Kawit",
    "Noveleta",
    "Rosario",
    "Tanza",
    "Trece Martires",
    "Carmona",
    "GMA",
    "Silang",
    "Tagaytay",
    "Alfonso",
    "Amadeo",
    "Gen. Emilio Aguinaldo",
  ],
  Indonesia: [
    "Jakarta",
    "Surabaya",
    "Bandung",
    "Bekasi",
    "Medan",
    "Tangerang",
    "Depok",
    "Semarang",
    "Palembang",
    "Makassar",
    "South Tangerang",
    "Batam",
    "Bogor",
    "Pekanbaru",
    "Bandar Lampung",
    "Padang",
    "Malang",
    "Samarinda",
    "Tasikmalaya",
    "Balikpapan",
    "Banjarmasin",
    "Denpasar",
    "Pontianak",
    "Cimahi",
    "Surakarta",
    "Serang",
    "Jambi",
    "Mataram",
    "Yogyakarta",
    "Kupang",
    "Cilegon",
    "Sukabumi",
    "Palu",
    "Manado",
    "Bengkulu",
    "Kediri",
    "Ambon",
    "Jayapura",
    "Banda Aceh",
    "Cirebon",
    "Sumedang",
    "Probolinggo",
    "Mojokerto",
    "Madiun",
    "Pasuruan",
    "Blitar",
  ],
  Vietnam: [
    "Ho Chi Minh City",
    "Hanoi",
    "Haiphong",
    "Da Nang",
    "Bien Hoa",
    "Hue",
    "Nha Trang",
    "Can Tho",
    "Rach Gia",
    "Qui Nhon",
    "Vung Tau",
    "Nam Dinh",
    "Phan Thiet",
    "Long Xuyen",
    "Ha Long",
    "Thai Nguyen",
    "Thanh Hoa",
    "Buon Ma Thuot",
    "My Tho",
    "Vinh",
    "Da Lat",
    "Cao Lanh",
    "Pleiku",
    "Thai Binh",
    "Ninh Binh",
    "Phan Rang",
    "Kon Tum",
    "Dong Hoi",
    "Chau Doc",
    "Hoi An",
    "Ben Tre",
    "Tra Vinh",
    "Soc Trang",
    "Bac Lieu",
    "Ca Mau",
    "Tay Ninh",
    "Dong Xoai",
    "Yen Bai",
    "Son La",
    "Lai Chau",
    "Dien Bien Phu",
    "Ha Giang",
    "Cao Bang",
    "Lang Son",
    "Lao Cai",
    "Mong Cai",
  ],
  "New Zealand": [
    "Auckland",
    "Wellington",
    "Christchurch",
    "Hamilton",
    "Tauranga",
    "Napier-Hastings",
    "Dunedin",
    "Palmerston North",
    "Nelson",
    "Rotorua",
    "New Plymouth",
    "Whangarei",
    "Invercargill",
    "Whanganui",
    "Gisborne",
    "Timaru",
    "Oamaru",
    "Blenheim",
    "Pukekohe",
    "Masterton",
    "Levin",
    "Taupo",
    "Cambridge",
    "Rangiora",
    "Ashburton",
    "Feilding",
    "Tokoroa",
    "Te Awamutu",
    "Dargaville",
    "Kaitaia",
    "Greymouth",
    "Westport",
    "Hokitika",
    "Whakatane",
    "Te Kuiti",
    "Huntly",
    "Morrinsville",
    "Matamata",
    "Thames",
    "Whitianga",
    "Coromandel",
    "Paeroa",
    "Te Aroha",
    "Katikati",
    "Waihi",
    "Mount Maunganui",
  ],
  Israel: [
    "Jerusalem",
    "Tel Aviv",
    "Haifa",
    "Rishon LeZion",
    "Petah Tikva",
    "Ashdod",
    "Netanya",
    "Beer Sheva",
    "Bnei Brak",
    "Holon",
    "Ramat Gan",
    "Ashkelon",
    "Rehovot",
    "Bat Yam",
    "Beit Shemesh",
    "Kfar Saba",
    "Herzliya",
    "Hadera",
    "Modi'in-Maccabim-Re'ut",
    "Nazareth",
    "Lod",
    "Ramla",
    "Ra'anana",
    "Givatayim",
    "Nahariya",
    "Beitar Illit",
    "Kiryat Ata",
    "Um al-Fahm",
    "Kiryat Gat",
    "Eilat",
    "Rosh HaAyin",
    "Afula",
    "Ness Ziona",
    "Akko",
    "Elad",
    "Rahat",
    "Kiryat Motzkin",
    "Migdal HaEmek",
    "Dimona",
    "Sderot",
    "Netivot",
    "Kiryat Yam",
    "Sakhnin",
    "Qalansawe",
    "Ma'alot-Tarshiha",
    "Tiberias",
  ],
  "United Arab Emirates": [
    "Dubai",
    "Abu Dhabi",
    "Sharjah",
    "Al Ain",
    "Ajman",
    "Ras Al Khaimah",
    "Fujairah",
    "Umm Al Quwain",
    "Khor Fakkan",
    "Kalba",
    "Dibba Al-Fujairah",
    "Dibba Al-Hisn",
    "Madinat Zayed",
    "Liwa Oasis",
    "Ghayathi",
    "Ruwais",
    "Jebel Ali",
    "Al Hamriyah",
    "Masafi",
    "Hatta",
    "Al Hajar",
    "Al Madam",
    "Manama",
    "Al Sila",
    "Delma",
    "Sir Bani Yas",
    "Das Island",
    "Zirku",
    "Arzanah",
    "Mubarraz",
    "Bu Tinah",
    "Al Yasat",
    "Halat al Bahrani",
    "Qarnein",
    "Al Aryam",
    "Al Faqa",
    "Sweihan",
    "Al Khatam",
    "Al Mirfa",
    "Tarif",
    "Habshan",
    "Shah",
    "Asab",
    "Bida Zayed",
    "Al Ruwais",
    "Gayathi",
  ],
  "Saudi Arabia": [
    "Riyadh",
    "Jeddah",
    "Mecca",
    "Medina",
    "Dammam",
    "Khobar",
    "Tabuk",
    "Buraidah",
    "Khamis Mushait",
    "Hail",
    "Hafar Al-Batin",
    "Jubail",
    "Dhahran",
    "Taif",
    "Najran",
    "Qatif",
    "Abha",
    "Yanbu",
    "Al Mubarraz",
    "Sakaka",
    "Jizan",
    "Arar",
    "Al Bahah",
    "Bisha",
    "Al Qunfudhah",
    "Unaizah",
    "Al Rass",
    "Ras Tanura",
    "Thuwal",
    "Al Lith",
    "Rabigh",
    "Al Wajh",
    "Umluj",
    "Haql",
    "Turaif",
    "Al Khafji",
    "Rafha",
    "Al Artawiyah",
    "Qurayyat",
    "Dawadmi",
    "Al Aflaj",
    "Wadi al-Dawasir",
    "Sulayil",
    "Al Kharj",
    "Al Majma'ah",
    "Shaqra",
  ],
  Qatar: [
    "Doha",
    "Al Rayyan",
    "Umm Salal",
    "Al Khor",
    "Al Wakrah",
    "Madinat ash Shamal",
    "Al Daayen",
    "Al Shahaniya",
    "Dukhan",
    "Mesaieed",
    "Al Wukair",
    "Al Khawr",
    "Simaisma",
    "Al Thakhira",
    "Al Ruwais",
    "Fuwayrit",
    "Ras Laffan",
    "Al Jumayliyah",
    "Al Ghuwariyah",
    "Al Arish",
    "Umm Bab",
    "Al Karaana",
    "Abu Samra",
    "Al Utouriya",
    "Rawdat Rashed",
    "Al Nasraniya",
    "Al Jeryan",
    "Ain Sinan",
    "Al Thumama",
    "Al Wabra",
    "Al Kheesa",
    "Al Egla",
    "Al Sailiya",
    "Rawdat Al Hamama",
    "Al Luqta",
    "Al Kharaitiyat",
    "Umm Qarn",
    "Al Wasail",
    "Al Kharrara",
    "Al Mashaf",
    "Al Ghaf",
    "Al Sheehaniya",
    "Al Khor Community",
    "Al Shamal",
    "Al Zubarah",
    "Ras Abrouq",
  ],
  Kuwait: [
    "Kuwait City",
    "Hawalli",
    "As Salimiyah",
    "Sabah as Salim",
    "Al Farwaniyah",
    "Al Ahmadi",
    "Ar Riqqah",
    "Ar Rabiyah",
    "Al Fahahil",
    "Al Jahra",
    "Khaitan",
    "Ar Rumaythiyah",
    "Bayan",
    "Al Fintas",
    "Jleeb Al-Shuyoukh",
    "Mahboula",
    "Abu Halifa",
    "Mangaf",
    "Al Mahbula",
    "Fintās",
    "Al Wafrah",
    "Kabd",
    "Al Khiran",
    "Mina Abdullah",
    "Mina Al Ahmadi",
    "Al Zour",
    "Wafra",
    "Abdali",
    "Sulaibiya",
    "Doha",
    "Umm Al Haiman",
    "Al Khiran Resort",
    "Sabah Al Ahmad Sea City",
    "Al Nuwaiseeb",
    "Bubiyan Island",
    "Failaka Island",
    "Miskan",
    "Kaifan",
    "Qadsia",
    "Dasma",
    "Daiya",
    "Shamiya",
    "Shuwaikh",
    "Qibla",
    "Mirqab",
    "Dasman",
  ],
  Bahrain: [
    "Manama",
    "Riffa",
    "Muharraq",
    "Hamad Town",
    "A'ali",
    "Isa Town",
    "Sitra",
    "Budaiya",
    "Jidhafs",
    "Al-Malikiyah",
    "Sanabis",
    "Tubli",
    "Barbar",
    "Galali",
    "Malkiya",
    "Sanad",
    "Karzakan",
    "Duraz",
    "Bani Jamra",
    "Jaw",
    "Zallaq",
    "Askar",
    "Diraz",
    "Janabiyah",
    "Khamis",
    "Ma'ameer",
    "Samaheej",
    "Abu Saiba",
    "Dair",
    "Hillah",
    "Jannusan",
    "Karrana",
    "Nuwaidrat",
    "Sadad",
    "Salmabad",
    "Shahrakkan",
    "Umm Al Hassam",
    "Zinj",
    "Adliya",
    "Gudaibiya",
    "Hoora",
    "Juffair",
    "Mahooz",
    "Naim",
    "Seef",
    "Umm Al Hassam",
  ],
  Oman: [
    "Muscat",
    "Seeb",
    "Salalah",
    "Bawshar",
    "Sohar",
    "As Suwayq",
    "Ibri",
    "Saham",
    "Barka",
    "Rustaq",
    "Al Buraymi",
    "Nizwa",
    "Sur",
    "Bahla",
    "Khasab",
    "Shinas",
    "Izki",
    "Jabrin",
    "Bidbid",
    "Al Hamra",
    "Manah",
    "Adam",
    "Al Mudaybi",
    "Ibra",
    "Al Qabil",
    "Sinaw",
    "Bidiyah",
    "Al Ashkharah",
    "Masirah",
    "Duqm",
    "Hayma",
    "Al Jazer",
    "Thumrait",
    "Mirbat",
    "Taqa",
    "Rakhyut",
    "Shalim",
    "Al Mazyunah",
    "Dalkut",
    "Sadah",
    "Al Ghaydah",
    "Hasik",
    "Al Hallaniyat",
    "Qairoon Hairiti",
    "Al Duqm",
    "Mahout",
  ],
  Jordan: [
    "Amman",
    "Zarqa",
    "Irbid",
    "Russeifa",
    "Wadi as-Sir",
    "Aqaba",
    "Madaba",
    "As-Salt",
    "Mafraq",
    "Jerash",
    "Ma'an",
    "Sahab",
    "Fuheis",
    "Ajloun",
    "At-Tafilah",
    "Karak",
    "Qadisiyah",
    "Marj al-Hamam",
    "Ain al-Basha",
    "Kufranja",
    "Jubeiha",
    "Sweileh",
    "Tla al-Ali",
    "Abu Nsair",
    "Khalda",
    "Shafa Badran",
    "Um Uthaina",
    "Tabarbour",
    "Jabal al-Hussein",
    "Jabal al-Weibdeh",
    "Abdoun",
    "Sweifieh",
    "Deir Ghbar",
    "Al-Jubeiha",
    "Naour",
    "Al-Jiza",
    "Mahis",
    "Faqqu'a",
    "Umm al-Basatin",
    "Khirbet as-Suq",
    "Al-Muwaqqar",
    "Dhiban",
    "Al-Qastal",
    "Umm Qais",
    "Pella",
    "Abila",
  ],
  Lebanon: [
    "Beirut",
    "Tripoli",
    "Sidon",
    "Tyre",
    "Nabatieh",
    "Jounieh",
    "Zahle",
    "Baalbek",
    "Byblos",
    "Aley",
    "Bint Jbeil",
    "Jezzine",
    "Marjeyoun",
    "Rashaya",
    "Hasbaya",
    "Hermel",
    "Akkar",
    "Miniyeh-Danniyeh",
    "Koura",
    "Zgharta",
    "Bsharri",
    "Batroun",
    "Jbeil",
    "Keserwan",
    "Matn",
    "Baabda",
    "Chouf",
    "Aley",
    "West Bekaa",
    "Rachaya",
    "Hasbaya",
    "Marjaayoun",
    "Nabatieh",
    "Bint Jbeil",
    "Tyre",
    "Sidon",
    "Jezzine",
    "Akkar",
    "Miniyeh-Danniyeh",
    "Tripoli",
    "Zgharta",
    "Koura",
    "Bsharri",
    "Batroun",
    "Jbeil",
  ],
  Cyprus: [
    "Nicosia",
    "Limassol",
    "Larnaca",
    "Famagusta",
    "Paphos",
    "Kyrenia",
    "Protaras",
    "Paralimni",
    "Deryneia",
    "Sotira",
    "Frenaros",
    "Achna",
    "Xylophagou",
    "Ormidhia",
    "Pyla",
    "Dhekelia",
    "Xylotymbou",
    "Livadia",
    "Athienou",
    "Geri",
    "Tseri",
    "Dali",
    "Potamia",
    "Sia",
    "Alampra",
    "Kotsiatis",
    "Deftera",
    "Psimolofou",
    "Pera",
    "Analiontas",
    "Tamassos",
    "Politiko",
    "Episkopio",
    "Peristerona",
    "Akaki",
    "Meniko",
    "Kokkinotrimithia",
    "Astromeritis",
    "Kato Deftera",
    "Latsia",
    "Lakatamia",
    "Strovolos",
    "Aglandjia",
    "Engomi",
    "Makedonitissa",
  ],
}

export default function JoinPage() {
  const [step, setStep] = useState(1)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [locationSuggestions, setLocationSuggestions] = useState<string[]>([])
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    dateOfBirth: "",
    gender: "",
    lookingFor: "",
    location: "",
    profession: "",
    education: "",
    bio: "",
    interests: "",
    lifestyle: "",
    relationshipGoals: "",
    favoriteExperiences: "",
    languages: "",
    height: "",
    bodyType: "",
    smoking: "",
    drinking: "",
    children: "",
    travelFrequency: "",
    idealFirstDate: "",
    seekingAgeMin: "25",
    seekingAgeMax: "40",
    seekingLocation: "",
    faqQuestion1: "",
    faqAnswer1: "",
    faqQuestion2: "",
    faqAnswer2: "",
    faqQuestion3: "",
    faqAnswer3: "",
    faqQuestion4: "",
    faqAnswer4: "",
    profilePhoto: null as File | null,
    profilePhotos: [] as File[],
    income: "",
    incomeDocument: "",
    agreeTerms: false,
    agreePrivacy: false,
  })

  const { register, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push("/dashboard")
    }
  }, [isAuthenticated, isLoading, router])

  // Handle location input with auto-suggestions
  const handleLocationChange = (value: string) => {
    setFormData({ ...formData, location: value })

    if (value.length > 2) {
      const suggestions: string[] = []

      // Search through all countries and cities
      Object.entries(worldwideLocations).forEach(([country, cities]) => {
        // Check if country matches
        if (country.toLowerCase().includes(value.toLowerCase())) {
          suggestions.push(country)
        }

        // Check if any city matches
        cities.forEach((city) => {
          if (city.toLowerCase().includes(value.toLowerCase())) {
            suggestions.push(`${city}, ${country}`)
          }
        })
      })

      // Remove duplicates and limit to 10 suggestions
      const uniqueSuggestions = [...new Set(suggestions)].slice(0, 10)
      setLocationSuggestions(uniqueSuggestions)
    } else {
      setLocationSuggestions([])
    }
  }

  // Get user's current location using GPS
  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          try {
            // Use reverse geocoding to get location name
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
            )
            const data = await response.json()
            const locationString = `${data.city || data.locality}, ${data.countryName}`
            setFormData({ ...formData, location: locationString })
            setLocationSuggestions([])
          } catch (error) {
            console.error("Error getting location:", error)
            alert("Unable to detect location. Please enter manually.")
          }
        },
        (error) => {
          console.error("Error getting location:", error)
          alert("Unable to detect location. Please enter manually.")
        },
      )
    } else {
      alert("Geolocation is not supported by this browser.")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsSubmitting(true)

    try {
      const result = await register({
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        lookingFor: formData.lookingFor,
        location: formData.location,
        profession: formData.profession,
        education: formData.education,
        bio: formData.bio,
        interests: formData.interests
          .split(",")
          .map((interest) => interest.trim())
          .filter(Boolean),
        lifestyle: formData.lifestyle
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        relationshipGoals: formData.relationshipGoals
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        favoriteExperiences: formData.favoriteExperiences
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        languages: formData.languages
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        profileDetails: {
          education: formData.education,
          height: formData.height,
          bodyType: formData.bodyType,
          smoking: formData.smoking,
          drinking: formData.drinking,
          children: formData.children,
          travelFrequency: formData.travelFrequency,
          idealFirstDate: formData.idealFirstDate,
          seekingAgeMin: Number(formData.seekingAgeMin || 25),
          seekingAgeMax: Number(formData.seekingAgeMax || 40),
          seekingLocation: formData.seekingLocation,
        },
        profileFaqs: [
          { question: formData.faqQuestion1, answer: formData.faqAnswer1 },
          { question: formData.faqQuestion2, answer: formData.faqAnswer2 },
          { question: formData.faqQuestion3, answer: formData.faqAnswer3 },
          { question: formData.faqQuestion4, answer: formData.faqAnswer4 },
        ].filter((faq) => faq.question.trim() && faq.answer.trim()),
        profilePhoto: formData.profilePhoto,
        profilePhotos: formData.profilePhotos,
        income: formData.income,
        incomeDocument: formData.incomeDocument,
      })

      if (!result.success) {
        throw new Error(result.error || "Registration failed")
      }

      router.push("/dashboard")
    } catch (err: any) {
      setError(err.message || "Registration failed")
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextStep = () => {
    if (step < 5) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <BrandLogo size="md" />
          </div>
          <CardTitle>Join Our Elite Community</CardTitle>
          <p className="text-sm text-gray-600">Step {step} of 5</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="John"
                        className="pl-10"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Doe"
                        className="pl-10"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className="pl-10"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className="pl-10"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="dateOfBirth"
                      type="date"
                      className="pl-10"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <Button type="button" onClick={nextStep} className="w-full">
                  Next Step
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <Label htmlFor="gender">Gender</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) => setFormData({ ...formData, gender: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="non-binary">Non-binary</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="lookingFor">Looking For</Label>
                  <Select
                    value={formData.lookingFor}
                    onValueChange={(value) => setFormData({ ...formData, lookingFor: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="What are you looking for?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="serious-relationship">Serious Relationship</SelectItem>
                      <SelectItem value="casual-dating">Casual Dating</SelectItem>
                      <SelectItem value="friendship">Friendship</SelectItem>
                      <SelectItem value="networking">Professional Networking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="location"
                      type="text"
                      placeholder="Start typing your city or country..."
                      className="pl-10 pr-10"
                      value={formData.location}
                      onChange={(e) => handleLocationChange(e.target.value)}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1 h-8 w-8 p-0"
                      onClick={detectLocation}
                      title="Detect my location"
                    >
                      <Navigation className="h-4 w-4" />
                    </Button>
                  </div>

                  {locationSuggestions.length > 0 && (
                    <div className="mt-2 border rounded-md bg-white shadow-sm max-h-40 overflow-y-auto">
                      {locationSuggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          type="button"
                          className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                          onClick={() => {
                            setFormData({ ...formData, location: suggestion })
                            setLocationSuggestions([])
                          }}
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="profession">Profession</Label>
                  <Input
                    id="profession"
                    type="text"
                    placeholder="e.g., Software Engineer, Doctor, Lawyer"
                    value={formData.profession}
                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="education">Education</Label>
                  <Input
                    id="education"
                    type="text"
                    placeholder="e.g., Harvard Business School, Stanford University"
                    value={formData.education}
                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="button" onClick={prevStep} variant="outline" className="flex-1 bg-transparent">
                    Previous
                  </Button>
                  <Button type="button" onClick={nextStep} className="flex-1">
                    Next Step
                  </Button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <Label htmlFor="profilePhoto">Profile Photos</Label>
                  <div className="relative">
                    <Upload className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="profilePhoto"
                      type="file"
                      accept="image/*"
                      className="pl-10"
                      multiple
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []).slice(0, 8)
                        setFormData({ ...formData, profilePhoto: files[0] || null, profilePhotos: files })
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Upload 3-8 real photos when possible. Your first image becomes the profile card photo.
                  </p>
                </div>

                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell premium members who you are, what you value, and what kind of connection you want."
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="min-h-24"
                  />
                </div>

                <div>
                  <Label htmlFor="interests">Interests</Label>
                  <Input
                    id="interests"
                    placeholder="Fine dining, travel, fitness, art, entrepreneurship"
                    value={formData.interests}
                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                  />
                  <p className="text-xs text-gray-500 mt-1">Separate interests with commas.</p>
                </div>

                <div>
                  <Label htmlFor="favoriteExperiences">Favorite Experiences</Label>
                  <Input
                    id="favoriteExperiences"
                    placeholder="Michelin dining, yacht weekends, art galleries, private events"
                    value={formData.favoriteExperiences}
                    onChange={(e) => setFormData({ ...formData, favoriteExperiences: e.target.value })}
                  />
                  <p className="text-xs text-gray-500 mt-1">Separate experiences with commas.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="faqQuestion1">Profile Question</Label>
                    <Input
                      id="faqQuestion1"
                      placeholder="What does luxury mean to you?"
                      value={formData.faqQuestion1}
                      onChange={(e) => setFormData({ ...formData, faqQuestion1: e.target.value })}
                    />
                    <Textarea
                      placeholder="Your answer"
                      value={formData.faqAnswer1}
                      onChange={(e) => setFormData({ ...formData, faqAnswer1: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="faqQuestion2">Another Question</Label>
                    <Input
                      id="faqQuestion2"
                      placeholder="What kind of connection are you open to?"
                      value={formData.faqQuestion2}
                      onChange={(e) => setFormData({ ...formData, faqQuestion2: e.target.value })}
                    />
                    <Textarea
                      placeholder="Your answer"
                      value={formData.faqAnswer2}
                      onChange={(e) => setFormData({ ...formData, faqAnswer2: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="faqQuestion3">Lifestyle Question</Label>
                    <Input
                      id="faqQuestion3"
                      placeholder="What makes a connection meaningful to you?"
                      value={formData.faqQuestion3}
                      onChange={(e) => setFormData({ ...formData, faqQuestion3: e.target.value })}
                    />
                    <Textarea
                      placeholder="Your answer"
                      value={formData.faqAnswer3}
                      onChange={(e) => setFormData({ ...formData, faqAnswer3: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="faqQuestion4">Compatibility Question</Label>
                    <Input
                      id="faqQuestion4"
                      placeholder="What should someone know before messaging you?"
                      value={formData.faqQuestion4}
                      onChange={(e) => setFormData({ ...formData, faqQuestion4: e.target.value })}
                    />
                    <Textarea
                      placeholder="Your answer"
                      value={formData.faqAnswer4}
                      onChange={(e) => setFormData({ ...formData, faqAnswer4: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="income">Annual Income Range (Optional)</Label>
                  <Select
                    value={formData.income}
                    onValueChange={(value) => setFormData({ ...formData, income: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your income range (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-50k">Under $50,000</SelectItem>
                      <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                      <SelectItem value="100k-200k">$100,000 - $200,000</SelectItem>
                      <SelectItem value="200k-500k">$200,000 - $500,000</SelectItem>
                      <SelectItem value="500k+">$500,000+</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-500 mt-1">
                    Income information helps us provide better matches but is not required
                  </p>
                </div>

                <div>
                  <Label htmlFor="incomeDocument">Income Verification Document (Optional)</Label>
                  <div className="relative">
                    <Upload className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="incomeDocument"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="pl-10"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          setFormData({ ...formData, incomeDocument: file.name })
                        }
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Optional: Upload pay stub, tax return, or employment letter for faster verification (PDF, JPG, PNG)
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={formData.agreeTerms}
                      onCheckedChange={(checked) => setFormData({ ...formData, agreeTerms: checked as boolean })}
                    />
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the{" "}
                      <Link href="/terms" className="text-pink-600 hover:underline">
                        Terms of Service
                      </Link>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="privacy"
                      checked={formData.agreePrivacy}
                      onCheckedChange={(checked) => setFormData({ ...formData, agreePrivacy: checked as boolean })}
                    />
                    <Label htmlFor="privacy" className="text-sm">
                      I agree to the{" "}
                      <Link href="/privacy" className="text-pink-600 hover:underline">
                        Privacy Policy
                      </Link>
                    </Label>
                  </div>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="flex gap-2">
                  <Button type="button" onClick={prevStep} variant="outline" className="flex-1 bg-transparent">
                    Previous
                  </Button>
                  <Button type="button" onClick={nextStep} className="flex-1">
                    Next Step
                  </Button>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div>
                  <Label htmlFor="relationshipGoals">Relationship Goals</Label>
                  <Input
                    id="relationshipGoals"
                    placeholder="Serious relationship, luxury lifestyle, adventure partner"
                    value={formData.relationshipGoals}
                    onChange={(e) => setFormData({ ...formData, relationshipGoals: e.target.value })}
                  />
                  <p className="text-xs text-gray-500 mt-1">These power the looking-for tags on profile cards.</p>
                </div>

                <div>
                  <Label htmlFor="lifestyle">Lifestyle Tags</Label>
                  <Input
                    id="lifestyle"
                    placeholder="Fine dining, private events, fitness, philanthropy, business"
                    value={formData.lifestyle}
                    onChange={(e) => setFormData({ ...formData, lifestyle: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="languages">Languages</Label>
                  <Input
                    id="languages"
                    placeholder="English, French, Spanish"
                    value={formData.languages}
                    onChange={(e) => setFormData({ ...formData, languages: e.target.value })}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="height">Height</Label>
                    <Input
                      id="height"
                      placeholder="5'8 / 173 cm"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="bodyType">Body Type</Label>
                    <Select
                      value={formData.bodyType}
                      onValueChange={(value) => setFormData({ ...formData, bodyType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select body type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="slim">Slim</SelectItem>
                        <SelectItem value="athletic">Athletic</SelectItem>
                        <SelectItem value="average">Average</SelectItem>
                        <SelectItem value="curvy">Curvy</SelectItem>
                        <SelectItem value="prefer-private">Prefer private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="smoking">Smoking</Label>
                    <Select value={formData.smoking} onValueChange={(value) => setFormData({ ...formData, smoking: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Smoking preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="no">No</SelectItem>
                        <SelectItem value="occasionally">Occasionally</SelectItem>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="prefer-private">Prefer private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="drinking">Drinking</Label>
                    <Select value={formData.drinking} onValueChange={(value) => setFormData({ ...formData, drinking: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Drinking preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="no">No</SelectItem>
                        <SelectItem value="socially">Socially</SelectItem>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="prefer-private">Prefer private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="children">Children</Label>
                    <Select value={formData.children} onValueChange={(value) => setFormData({ ...formData, children: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Children" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="no">No children</SelectItem>
                        <SelectItem value="yes">Have children</SelectItem>
                        <SelectItem value="open">Open to children</SelectItem>
                        <SelectItem value="prefer-private">Prefer private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="travelFrequency">Travel Frequency</Label>
                    <Input
                      id="travelFrequency"
                      placeholder="Monthly, often, a few times a year"
                      value={formData.travelFrequency}
                      onChange={(e) => setFormData({ ...formData, travelFrequency: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="idealFirstDate">Ideal First Date</Label>
                  <Textarea
                    id="idealFirstDate"
                    placeholder="Describe the kind of first meeting that feels refined, safe, and enjoyable."
                    value={formData.idealFirstDate}
                    onChange={(e) => setFormData({ ...formData, idealFirstDate: e.target.value })}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="seekingAgeMin">Seeking Age Min</Label>
                    <Input
                      id="seekingAgeMin"
                      type="number"
                      min="18"
                      value={formData.seekingAgeMin}
                      onChange={(e) => setFormData({ ...formData, seekingAgeMin: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="seekingAgeMax">Seeking Age Max</Label>
                    <Input
                      id="seekingAgeMax"
                      type="number"
                      min="18"
                      value={formData.seekingAgeMax}
                      onChange={(e) => setFormData({ ...formData, seekingAgeMax: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="seekingLocation">Seeking Location</Label>
                    <Input
                      id="seekingLocation"
                      placeholder="Same city, worldwide, Europe"
                      value={formData.seekingLocation}
                      onChange={(e) => setFormData({ ...formData, seekingLocation: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button type="button" onClick={prevStep} variant="outline" className="flex-1 bg-transparent">
                    Previous
                  </Button>
                  <Button type="button" onClick={nextStep} className="flex-1">
                    Review Profile
                  </Button>
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <div className="rounded-lg border bg-white p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Profile Preview Data</h3>
                  <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-600">
                    <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                    <p><strong>Location:</strong> {formData.location || "Not set"}</p>
                    <p><strong>Profession:</strong> {formData.profession || "Not set"}</p>
                    <p><strong>Education:</strong> {formData.education || "Not set"}</p>
                    <p><strong>Photos:</strong> {formData.profilePhotos.length || 0} selected</p>
                    <p><strong>Interests:</strong> {formData.interests || "Not set"}</p>
                    <p><strong>Looking for:</strong> {formData.relationshipGoals || formData.lookingFor || "Not set"}</p>
                    <p><strong>Income:</strong> {formData.income || "Private"}</p>
                  </div>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="flex gap-2">
                  <Button type="button" onClick={prevStep} variant="outline" className="flex-1 bg-transparent">
                    Previous
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isSubmitting || !formData.agreeTerms || !formData.agreePrivacy}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                </div>
              </>
            )}
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="text-pink-600 hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
