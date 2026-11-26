import { projects } from './projects.ts';
import type { Project } from './projects.ts';

// Reviewed English website copy. Original drawings and PDF documents retain their original language.
const translated: Record<string, { subtitle:string; type:string; studio:string; description:string; concept?:string; editorialTitle?:string; sections:[string,string,string[]][] }> = {
  crefet: {
    subtitle:'Physical Rehabilitation and Therapeutic Training Centre',type:'Health and wellbeing',studio:'Architecture thesis · Graduation project',editorialTitle:'A space to recover movement.',
    description:'CREFET proposes an outpatient facility that brings assessment, physical rehabilitation, physical reconditioning and therapeutic training together in a continuous sequence. The project connects the different stages of recovery through spaces that are close to one another, accessible and progressively more demanding.',
    concept:'The spine inspires the organisation of the complex: a longitudinal circulation axis connects specialised functional blocks, while courtyards introduce daylight, ventilation and moments of pause. Exposed concrete, glass and vegetation establish a relationship between solidity, transparency and a response to the warm, humid climate.',
    sections:[
      ['Architecture and the city','The building engages with the street through entrances, pedestrian routes, vegetation and transitional spaces. These views show its relationship with the urban context of Santa Cruz de la Sierra.', ['Entrance and meeting of façades','Main entrance','Relationship with the street corner','Outdoor space and pedestrian scale','Façade at dusk','Entrance at night','Materials and night lighting']],
      ['Concept and continuity','A longitudinal spine provides orientation and connects the transverse blocks. The form emerges from the relationship between the site, circulation and programme requirements.', ['Design concept · The spine','Development of the building volumes','Circulation and separated flows']],
      ['Site layout and floor plans','The plans show the relationship between clinical areas, training spaces and support circulation. Therapeutic and operational routes are organised separately.', ['Site plan and layout','Ground floor plan','First floor plan','Second floor plan']],
      ['Sections and elevations','The drawings describe the levels, spatial relationships and composition of the building envelope.', ['Architectural sections · Sheet 1','Architectural sections · Sheet 2','Elevations · Sheet 1','Elevations · Sheet 2']],
      ['Structure and construction','The reinforced-concrete frame and two-way waffle slabs follow the modular organisation of the programme and provide generous therapeutic spaces.', ['Structural system and modular grid','Construction detail · Integrated section']],
      ['Light, courtyards and places to meet','Interior voids, daylight and vegetation accompany the route through the building. Reception, administration and café areas complement the spaces for care and social interaction.', ['Atrium and vertical continuity','Courtyard with a flowering tajibo tree','Circulation and connections between levels','Reception and admission','Entrance and access control','Administrative area','Café and seating area']],
      ['Rehabilitation and training','Spaces range from individual treatment and hydrotherapy to mobility exercises, assessment and strength training. The images present settings within the proposed therapeutic programme.', ['Therapeutic training · Cardio and strength','Physiotherapy treatment room','Hydrotherapy pool','Gait retraining and mobility','Group therapeutic exercise','Functional assessment','Strength training room · Interior view']],
      ['The complex in its surroundings','Aerial views show the building volumes and their relationship with the road network and urban fabric. Vehicle access is integrated into the basement.', ['Aerial view of the complex','Overhead view and site layout','Car park access']]
    ]
  },
  hospital:{
    subtitle:'Secondary-level hospital',type:'Healthcare architecture',studio:'Design Studio VIII · Academic project',editorialTitle:'Care through space.',
    description:'Hospital El Tajibo is an academic proposal for a secondary-level hospital in Municipal District 12 of Santa Cruz de la Sierra. It brings together outpatient care, emergency care, diagnostics, surgery and inpatient care through an organisation that separates entrances and circulation routes for patients, staff and services.',
    concept:'The composition begins with rectangular and square geometries arranged in blocks of different heights. A comb-like circulation system connects the programme areas; courtyards, gardens and daylight accompany circulation routes and waiting spaces. The modular approach proposes a flexible structure that can adapt to future needs.',
    sections:[
      ['Architecture and context','The project is located in the El Tajibo neighbourhood, along Avenida 4 de Octubre. Vegetation and transitional spaces mediate between the hospital and its urban setting.', ['The complex and its urban frontage','Main entrance','Articulation of building volumes','Scale of the complex','Side entrance and relationship with the street','Car park and outdoor circulation','Façade and landscape']],
      ['Site layout and floor plans','The site and floor plans show the arrangement of the complex, ground-floor zoning and basement organisation. The complete PDF preserves all twelve original drawing pages.', ['General site plan · Sheet 1','Ground floor plan and zoning · Sheet 3','Basement and support areas · Sheet 2']],
      ['Sections and elevations','The sections and elevations document the differences in height between the blocks and the relationship between interior spaces and the complex as a whole.', ['Architectural sections · Sheet 11','Elevations of the complex · Sheet 12']],
      ['Light, courtyards and encounters','Lobbies and circulation spaces connect with gardens and transparent façades. Trees provide shade outdoors and visual reference points along the interior routes.', ['Main lobby','Interior garden and waiting area','Waiting spaces and daylight','Circulation alongside the garden','Meeting beneath the tree']],
      ['Care spaces','The visualisations show the emergency reception and treatment areas. These spaces form part of an academic design proposal and do not represent an operational healthcare facility.', ['Emergency reception','Treatment bays','Hospital treatment area','Inpatient care space']]
    ]
  },
  lumna:{subtitle:'Architecture, experience and wellbeing',type:'Hospitality',studio:'Design Studio VII · Academic project',description:'A hotel project with a conceptual exploration inspired by the BRCA1 and BRCA2 genes and the relationship between architecture, spatial experience and user wellbeing.',concept:'The conceptual exploration draws on the BRCA1 and BRCA2 genes. The original diagrams will illustrate its architectural development.',sections:[]},
  'noble-crest':{subtitle:'Spaces for learning and exploration',type:'Education',studio:'Design Studio VI · Academic project',description:'An educational project organised around spaces for learning, science, art and sport.',sections:[]}
};
const pendingSections:[string,string[]][]=[['Concept and process',['Concept diagram']],['Site layout and floor plans',['Site plan','Architectural floor plan']],['Sections and elevations',['Architectural section','Elevation']],['Axonometric views and details',['Axonometric view','Construction detail']],['Spatial experience',['Exterior rendering','Interior rendering']]];
const coverCopy:Record<string,[string,string]>={
  crefet:['CREFET · Boulevard-facing façade','Daytime rendering of CREFET showing a glass and exposed-concrete façade, palm trees and its urban frontage.'],
  hospital:['El Tajibo · Main façade','Rendering of Hospital El Tajibo with white building volumes, a glazed façade and palm trees in front of the building.'],
  lumna:['Main view · Lümna Hotel','Original image of Lümna Hotel to be added.'],
  'noble-crest':['Main view · Noble Crest Academy','Original image of Noble Crest Academy to be added.']
};

export const englishProjects:Project[]=projects.map(project=>{
  const copy=translated[project.slug];
  return {...project,...copy,
    cover:{...project.cover,caption:coverCopy[project.slug][0],alt:coverCopy[project.slug][1]},
    location:project.location?.replace('Distrito Municipal 12','Municipal District 12'),
    credits:project.credits?.map(credit=>({label:credit.label==='Autoría'?'Design authors':'Education',value:credit.value.replace(' y Nicole',' and Nicole').replace('Semestre II','Semester II')})),
    documents:project.documents?.map((document,index)=>({...document,title:index?'Presentation board':'Complete architectural drawings',description:index?'Complete original presentation board · Spanish':'Original document · 12 pages · Spanish'})),
    sections:project.sections.map((section,i)=>{
      const translatedSection=copy.sections[i];
      const captions=translatedSection?.[2]||pendingSections[i][1];
      return {...section,title:translatedSection?.[0]||pendingSections[i][0],text:translatedSection?.[1],images:section.images.map((image,j)=>({...image,caption:captions[j],alt:image.src?`${captions[j]}. ${section.kind==='drawings'?'Original architectural drawing':'Architectural rendering'} of ${project.name}.`:`${captions[j]}: original image to be added.`}))};
    })
  };
});
