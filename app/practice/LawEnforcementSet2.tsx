import * as Speech from "expo-speech";
import { getDatabase, ref, set } from "firebase/database";
import React, { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

interface Question {
  question: string;
  options: string[];
  answer: string;
}

// === Criminal Law Jurisprudence Set 1 Questions ===
const questions: Question[] = [
  {
    question:
      "It is an attempt by police administrators in trying to allocate anticipated resources to meet anticipated service demands. It is the systematic and orderly determination or facts and events as basis for policy formulation and decision affecting law enforcement management.",
    options: [
      "Operational planning",
      "Police Operational Planning",
      "Police Planning",
      "Planning",
    ],
    answer: "Police Planning",
  },
  {
    question:
      "PMSg Manny Yakis is being appraised for his performance satisfaction on police works. How many times in one year should PMSg Yakis be evaluated?",
    options: ["Once", "Twice", "Thrice", "annually"],
    answer: "Twice",
  },
  {
    question: "Republic Act 6975 is otherwise known as-",
    options: [
      "Department of Interior and Local Government Act of 1990",
      "Department of the Interior and Local Government Act of 1990",
      "Department of Interior and Local Government Acts of 1990",
      "Department of the Interior and the Local Government Act of 1990",
    ],
    answer: "Department of the Interior and Local Government Act of 1990",
  },
  {
    question:
      "In 2017, murder was accounted for twenty percent of all index crimes in Binalbagan. If the total index crime of the city was fifty thousand, how many were murder incidents?",
    options: [
      "Five thousand",
      "Seven thousand five hundred",
      "Ten thousand",
      "Twelve thousand five hundred",
    ],
    answer: "Ten thousand",
  },
  {
    question:
      "PLTCOL Randy Cabilatazan, the Chief of Police of Kabankalan City Police Station, wants that his subordinates be drawn closer to the people in the different barangays within their area of responsibility. He should adopt which of the following projects.",
    options: [
      "Police Barangay-Assembly",
      "Civilan Character",
      "Oplan Pakikisama",
      "COPS on the Block",
    ],
    answer: "Police Barangay-Assembly",
  },
  {
    question:
      "Randy owns a pawnshop and uses code operated locks to secure his money and valuables used in his business. What are the features of the said lock.",
    options: [
      "A combination lock and that no key is used. Pressing the series numbered button in the proper sequence opens them.",
      "A coded card notched, embosed or containing an embedded pattern of copper lock.",
      "An electrical unit consisting of the electromagnetic on metal holding sequence.",
      "A mechnaical, electrical, hydraulic, or electronic device to prevent. The removal of items without the consent of the owner.",
    ],
    answer:
      "A combination lock and that no key is used. Pressing the series numbered button in the proper sequence opens them.",
  },
  {
    question:
      "PSSg Frank Ramos and PCpl Gloria Reece were rendering police patrol duty through a mobile car. While doing so, they are called by the headquarter requiring them to observe all traffic laws and rules and ordered not to use the car’s flashing lights and siren while on their way to the scene. What type of call response did they perform?",
    options: [
      "Emergency Call",
      "Regular Call",
      "Ordinary Call",
      "Routine Call",
    ],
    answer: "Routine Call",
  },
  {
    question:
      "It is an ancient policing system whereby every male over twelve years old will join nine of his neighbor to form a tythingmen.",
    options: [
      "Frank Pledge System",
      "Mutual Pledge",
      "Either A and B",
      "Neither A and B",
    ],
    answer: "Frank Pledge System",
  },
  {
    question:
      "What law was amended by R.A. eight thousand five hundred fifty one?",
    options: [
      "R.A. Nr. seven thousand six hundred fifty nine",
      "R.A. Nr. six thousand four hundred twenty five",
      "R.A. six thousand nine hundred seventy five",
      "R.A. nine thousand one hundred sixty five",
    ],
    answer: "R.A. six thousand nine hundred seventy five",
  },
  {
    question:
      "A highway intersection designed to route traffic without interference, by means of a system of curving ramps from one level to another in the form of a four-leaf clover.",
    options: [
      "Leaf Ramp",
      "Clover Leaf",
      "Clover Intersection",
      "Clover Curve",
    ],
    answer: "Clover Leaf",
  },
  {
    question:
      "It is a series of preliminary decisions on a framework, which in turn quides subsequent decisions that generate the nature and direction of an organization. This is usually long range in nature.",
    options: [
      "Strategic planning",
      "Incremental planning",
      "Synoptic Planning",
      "Transactive Planning",
    ],
    answer: "Strategic planning",
  },
  {
    question:
      "These are rules of action for the rank and file to show them how they are expected to obtain the desired effect.",
    options: ["Guidelines", "Tactics", "Policies", "Procedures"],
    answer: "Procedures",
  },
  {
    question:
      "These are products of prudence or wisdom in the management of human affairs, or policy is a course of action which could be a program of actions adopted by an individual, group, organization, or government, or the set of principles on which they are based.",
    options: ["Guidelines", "Tactics", "Policies", "Procedures"],
    answer: "Policies",
  },
  {
    question:
      "These are sequences of activities to reach a point or to attain what is desired.",
    options: ["Guidelines", "Tactics", "Policies", "Procedures"],
    answer: "Procedures",
  },
  {
    question:
      "These are specific designs, methods, or courses of action to attain a particular objective in consonance with strategy.",
    options: ["Tactics", "Goals", "Objectives", "Strategies"],
    answer: "Tactics",
  },
  {
    question:
      "These are broad designs or methods; or plans to attain stated goal or objective.",
    options: ["Tactics", "Goals", "Objectives", "Strategies"],
    answer: "Strategies",
  },
  {
    question:
      "These are general statement of intention and typically with time horizon, or it is an achievable end state that can be measured and observed. Making choices about goals is one of the most important aspects of planning.",
    options: ["Tactics", "Goals", "Objectives", "Strategies"],
    answer: "Goals",
  },
  {
    question:
      "These are a specific commitment to achieve a measurable result within a specific period of time.",
    options: ["Tactics", "Goals", "Objectives", "Strategies"],
    answer: "Objectives",
  },
  {
    question:
      "It is the act of determining policies and guidelines for police activities and operations and providing controls and safeguards for such activities and operations in the department. It may also be the process of formulating coordinated sequence of methodical activities and allocation of resources to the line units of the police organization for the attainment of the mandated objectives or goals.",
    options: [
      "Operational planning",
      "Police Operational Planning",
      "Police Planning",
      "Planning",
    ],
    answer: "Police Planning",
  },
  {
    question:
      "It is the use of rational design or pattern for all departmental undertaking rather than relying on chance in an operational environment. It is the preparation and development of procedures and techniques in accomplishing of each of the primary tasks and functions of an organization.",
    options: [
      "Operational planning",
      "Police Operational Planning",
      "Police Planning",
      "Planning",
    ],
    answer: "Planning",
  },
  {
    question:
      "It relates to plan which are strategic or long range in application and it determine the organization's original goals and strategy.",
    options: [
      "Radical Planning",
      "Strategic or Long-Range Plan",
      "Advocacy Planning",
      "Operational or Short-Range Planning",
    ],
    answer: "Strategic or Long-Range Plan",
  },
  {
    question:
      "In this planning, the first mainstream involves collective actions to achieve concrete results in the immediate future. The second mainstream is critical of large-scale social processes and how they permeate the character of social and economic life at all levels, which, in turn, determine the structure and evolution of social problems.",
    options: [
      "Radical Planning",
      "Strategic or Long-Range Plan",
      "Intermediate or Medium Range Planning",
      "Operational or Short-Range Planning",
    ],
    answer: "Radical Planning",
  },
  {
    question:
      "The beneficial aspects of this approach include a greater sensitivity to the unintended and negative side effects of plans.",
    options: [
      "Radical Planning",
      "Strategic or Long-Range Plan",
      "Advocacy Planning",
      "Operational or Short-Range Planning",
    ],
    answer: "Advocacy Planning",
  },
  {
    question:
      "This method of selecting a preferred course of action combines the strengths of both strategic and cost effectiveness analysis. Must want analysis is concerned with both the subjective weights of suitability, feasibility, and acceptability and the objectives weights of cost versus benefits.",
    options: [
      "Cost-effectiveness Analysis",
      "Means End Analysis",
      "Strategic analysis",
      "Must-wants Analysis",
    ],
    answer: "Must-wants Analysis",
  },
  {
    question:
      "This technique is sometimes called cost-benefit or cost performance analysis. The purpose of this form of selection is that the alternative chosen should maximize the ratio benefit to cost.",
    options: [
      "Cost-Effectiveness Analysis",
      "Means End Analysis",
      "Strategic Analysis",
      "Must-Wants Analysis",
    ],
    answer: "Cost-Effectiveness Analysis",
  },
  {
    question:
      "This includes the study on the courses of actions; suitability studies; feasibility studies; acceptability studies; and judgment.",
    options: [
      "Cost-Effectiveness Analysis",
      "Means End Analysis",
      "Strategic Analysis",
      "Must-Wants Analysis",
    ],
    answer: "Strategic Analysis",
  },
  {
    question:
      "It is one method of trying to ensure that the police department's programmatic efforts and expenditures make an appropriate contribution toward arriving at the desired state. It is not a method for selecting alternatives but is an excellent method of brainstorming that assist the police chief in identifying alternative courses of action designed to achieve specific goals and objectives.",
    options: [
      "Cost-Effectiveness Analysis",
      "Means End Analysis",
      "Strategic Analysis",
      "Must-Wants Analysis",
    ],
    answer: "Means End Analysis",
  },
  {
    question:
      "It is carried out in face-to-face interaction with the people who are to be affected by the plan and not to an anonymous target community of beneficiaries. Techniques include field surveys and interpersonal dialogue marked by a process of mutual learning.",
    options: [
      "Strategic planning",
      "Incremental planning",
      "Synoptic Planning",
      "Transactive Planning",
    ],
    answer: "Transactive Planning",
  },
  {
    question:
      "It concludes that long range and comprehensive planning are not only too difficult, but inherently bad. The problems are seen as too difficult when they are grouped together and easier to solve when they are taken one at a time and broken down into gradual adjustments over time.",
    options: [
      "Strategic planning",
      "Incremental planning",
      "Synoptic Planning",
      "Transactive Planning",
    ],
    answer: "Incremental planning",
  },
  {
    question:
      "It is the dominant tradition in planning. It is also the point of departure for most other planning approaches. It relies heavily on the problem identification and analysis of the planning process. It can assist police administrators in formulating goals and priorities in terms that are focused on specific problems and solutions that often confront law enforcement.",
    options: [
      "Strategic planning",
      "Incremental planning",
      "Synoptic Planning",
      "Transactive Planning",
    ],
    answer: "Synoptic Planning",
  },
  {
    question: "It is the weakest link in, the security chain.",
    options: ["Managers", "Barriers", "Personnel", "Inspections"],
    answer: "Personnel",
  },
  {
    question: "In SWOT analysis, 'W' means:",
    options: ["Weaknesses", "Intelligence", "Threats", "Win"],
    answer: "Weaknesses",
  },
  {
    question:
      "Change key, Sub master key, master key, grand master key. Which group should they belong?",
    options: [
      "Key control",
      "Types of Keys",
      "Types of key locks",
      "Types of locking devices",
    ],
    answer: "Types of Keys",
  },
  {
    question: "Canine unit is an example of what type of barrier?",
    options: [
      "Structural Barriers",
      "Animal Barrier",
      "Human Barrier",
      "Energy Barrier",
    ],
    answer: "Animal Barrier",
  },
  {
    question:
      "Are physical barriers constructed by men that tend to delay the intruder.",
    options: [
      "Animal Barriers",
      "Human Barriers",
      "Energy Barriers",
      "Structural Barriers",
    ],
    answer: "Structural Barriers",
  },
  {
    question:
      "An industrial complex must establish its first line of physical defense. It must have.",
    options: [
      "The building itself",
      "perimeter barriers",
      "communication barrier",
      "window barriers",
    ],
    answer: "perimeter barriers",
  },
  {
    question:
      "Are developed in anticipation of problems. Although not all police problems are predictable, many are, and it is possible for a police department to prepare a response in advance.",
    options: [
      "Reactive Plans",
      "Visionary Plans",
      "Proactive Plans",
      "Operational or Short-Range Planning",
    ],
    answer: "Proactive Plans",
  },
  {
    question:
      "These are developed because of crisis. A particular problem may occur for which the department has no plan and must quickly develop one, sometimes without careful preparation.",
    options: [
      "Reactive Plans",
      "Visionary Plans",
      "Proactive Plans",
      "Operational or Short-Range Planning",
    ],
    answer: "Reactive Plans",
  },
  {
    question:
      "It refers to the productions of plans, which determine the schedule of special activity and are applicable from one week or less than one year. This is a Plan that addresses immediate needs which are specific and how It can be accomplished on time with available allocated resources.",
    options: [
      "Reactive Plans",
      "Intermediate or Medium Range Planning",
      "Proactive Plans",
      "Operational or Short Range Planning",
    ],
    answer: "Operational or Short Range Planning",
  },
  {
    question:
      "It relates to plans, which determine quantity and quality efforts and accomplishments. It refers to the process of determining the contribution on efforts that can make or provide with allocated resources.",
    options: [
      "Radical Planning",
      "Intermediate or Medium Range Planning",
      "Strategic or Long-Range Plan",
      "Operational or Short-Range Planning",
    ],
    answer: "Intermediate or Medium Range Planning",
  },
  {
    question:
      "The security force maintained and operated by any corporation or company for its own security unit only is known as:",
    options: [
      "Government Security Unit",
      "Company Security Unit",
      "Private Detective Agency",
      "Private Detective Unit",
    ],
    answer: "Company Security Unit",
  },
  {
    question:
      "The following are the qualifications for Security Consultant except:",
    options: [
      "Master’s in public administration",
      "Master in Business Administration",
      "Master in Criminology",
      "Bachelor of Law",
    ],
    answer: "Master in Criminology",
  },
  {
    question:
      "It is a type of lock that can be opened by inserting a coded card in a slot in the lock, or by pushing the correct button on the surface of the lock.",
    options: [
      "Combination lock",
      "Card Operated Lock",
      "Electronic Lock",
      "Key-operated Lock",
    ],
    answer: "Card Operated Lock",
  },
  {
    question:
      "It is one of the types of protective alarm that is an installation owned system which is a direct extension of the local enforcement agency or/fire department by special arrangement.",
    options: [
      "Proprietary System",
      "Local Alarm system",
      "Auxiliary System",
      "Central Station Alarm",
    ],
    answer: "Auxiliary System",
  },
  {
    question:
      "This system consists of ringing up a visual or audible alarm near the object to be protected.",
    options: [
      "Central Station System",
      "Proprietary system",
      "Local Alarm",
      "Auxiliary Alarm",
    ],
    answer: "Local Alarm",
  },
  {
    question:
      "It is a type of barbed wire or razor wire that is formed in large coils which can be expanded.",
    options: [
      "Full view Fence",
      "Solid Fence",
      "Barbed Wire Fence",
      "Concertina Wire or Dannert Wire",
    ],
    answer: "Concertina Wire or Dannert Wire",
  },
  {
    question:
      "The part of security measure which informs at once the authority about intrusion in establishment.",
    options: ["Alarm", "speed information", "Signal", "tactical notice"],
    answer: "Alarm",
  },
  {
    question: "PBI stands for...",
    options: [
      "Partial Background investigator",
      "Partial Background Investigation",
      "Philippine Background Investigator",
      "Philippine Background Investigation",
    ],
    answer: "Partial Background Investigation",
  },
  {
    question:
      "It is one of the types of security that refers to a system of barriers placed between the potential intruder and the objects/matter to be protected.",
    options: [
      "Personnel security",
      "Document security",
      "Information security",
      "Physical security",
    ],
    answer: "Physical security",
  },
  {
    question:
      "May duplicate the system in whole or in part and is used during power failure or emergencies.",
    options: [
      "Emergency lighting",
      "Movable lighting",
      "Standby lighting",
      "Stationary Luminary",
    ],
    answer: "Standby lighting",
  },
  {
    question:
      "It is one of the types of security guard force which is maintained and operated by any government entity other than military or police force.",
    options: [
      "Government Guard Force",
      "Company Guard Force",
      "Security Agency Service",
      "Private Guard Force",
    ],
    answer: "Government Guard Force",
  },
  {
    question:
      "Is it a type of lock that can be closed and opened remotely by electronic means?",
    options: [
      "Combination lock",
      "Card operated Lock",
      "Key operated Lock",
      "Electronic Lock",
    ],
    answer: "Electronic Lock",
  },
  {
    question:
      "One of the additional protective measures, it is an additional overhang or barbed wire place in vertical perimeter fences facing upward and outward with forty five-degree angle with three to four strands of barbed wire spaced six inches apart.",
    options: ["Clear zones", "Entry Stations", "Tower", "Top Guard"],
    answer: "Top Guard",
  },
  {
    question:
      "It refers to the grant of access to classified matter only to properly cleared persons when such classified information is required in the performance of their official duties and restricting it to the specific physical confine when feasible.",
    options: [
      "Need to know basis",
      "Security clearance",
      "Compartmentation",
      "Classify",
    ],
    answer: "Need to know basis",
  },
  {
    question:
      "The required type of training while applying for a new security guard license is:",
    options: [
      "In Service Training",
      "On Job Training",
      "Pre-Licensing Training",
      "Specialized Training",
    ],
    answer: "Pre-Licensing Training",
  },
  {
    question:
      "It is an authenticated list of personnel given to security allowing entry to a compound or installation thereof.",
    options: [
      "Controlling",
      "Exclusion area",
      "Access list",
      "Controlled area",
    ],
    answer: "Access list",
  },
  {
    question:
      "It is a fact-finding probe to determine a plant's adequacy and deficiency in all aspects of security.",
    options: [
      "Security Inspections",
      "Special Survey",
      "Security Survey",
      "Supplemental Survey",
    ],
    answer: "Security Survey",
  },
  {
    question:
      "This type of additional protective measures usually placed above the perimeter barrier serves as the look-out of the guard forces in giving security the area of responsibility.",
    options: ["Tower guard", "Top guard", "Top wire", "Guard control"],
    answer: "Tower guard",
  },
  {
    question:
      "The minimum age qualification to be issued a security guard license to exercise the profession is:",
    options: [
      "Eighteen years old",
      "Twenty years old",
      "Twenty one years old",
      "Twenty five years old",
    ],
    answer: "Eighteen years old",
  },
  {
    question:
      "It is one of the types of security guard force in which the security guards belonging to private licensed agency of contractual basis.",
    options: [
      "Government Guard Force",
      "Company Guard Force",
      "Security Agency Service",
      "Private Guard Force",
    ],
    answer: "Security Agency Service",
  },
  {
    question:
      "Randy owns a pawnshop and uses code operated locks to secure his money and valuables used in his business. What are the features of the said lock?",
    options: [
      "A combination—type lock and that no key is used. Pressing the series of numbered button in the proper sequence opens them.",
      "A coded card notched, embossed, or containing an embedded pattern of copper lock.",
      "An electrical unit consisting of the electromagnetic on metal holding sequence.",
      "A mechanical, electrical, hydraulic, or electronic device to prevent entry into a building, room, container or hiding place and to prevent the removal of items without the consent of the owner.",
    ],
    answer:
      "A combination—type lock and that no key is used. Pressing the series of numbered button in the proper sequence opens them.",
  },
  {
    question:
      "It is the office under the Civil Security group, which is charged with the supervision, direction, and control of all security agencies in the country.",
    options: ["PNP SOSIA", "PNP CIDG", "PNP SOSSIA", "PNP CSG"],
    answer: "PNP SOSSIA",
  },
  {
    question:
      "Real time video monitoring, it is a system consisting of television camera, video monitor and transmission medium connecting the two.",
    options: [
      "Vibration contact",
      "Panic Button",
      "CCTV System",
      "Passive Infrared Detector",
    ],
    answer: "CCTV System",
  },
  {
    question:
      "It is a type of built-in sprinklers which works by the increase of room temperature, and which automatically operates to put out the fire. It will go into action once a fire starts, and those that will open are those that are directly above the fire and water is delivered where it is needed.",
    options: [
      "Smoke detector",
      "standpipes",
      "Fire hydrant",
      "Automatic Sprinkler",
    ],
    answer: "Automatic Sprinkler",
  },
  {
    question:
      "It is erected where necessary in the management of unauthorized ingress and prelude accidental entry.",
    options: [
      "Clear Zones",
      "Signs and Notices",
      "Entry Stations",
      "Top Guard",
    ],
    answer: "Signs and Notices",
  },
  {
    question:
      "Unobstructed area maintains on both sides of the perimeter barrier. It affords better observation and patrol movement.",
    options: ["Clear Zones", "Tower", "Entry Stations", "Top Guard"],
    answer: "Clear Zones",
  },
  {
    question:
      "It is a metallic container used for safekeeping of documents or small items in office or installation.",
    options: ["File Room", "Comfort Room", "Vault", "Safe"],
    answer: "Safe",
  },
  {
    question:
      "It defines as the management of keys in a plant or business organization to prevent unauthorized individual access to the keys.",
    options: ["Locks", "Biometrics", "Key Control", "Alarm Devices"],
    answer: "Key Control",
  },
  {
    question:
      "It is a device placed at the ceilings of the floor that detects smoke, typically as an indicator of fire.",
    options: [
      "Smoke detector",
      "Fire hydrant",
      "Fire Bell",
      "Fire extinguisher",
    ],
    answer: "Smoke detector",
  },
  {
    question:
      "It is provided at main perimeter entrances to secure area located out of the doors and manned by the guards on full times basis.",
    options: ["Clear zones", "Tower", "Entry Stations", "Top Guard"],
    answer: "Entry Stations",
  },
  {
    question:
      "It is the process by which an individual police officer who is recruited into the Service receives formal instruction on the job for special and defined purposes and performs actual job functions, with periodic appraisal on his performance and progress.",
    options: [
      "SCHOOLING",
      "FIELD TRAINING",
      "ADMINISTRATIVE TRAINING",
      "OUTSIDE TRAINING",
    ],
    answer: "FIELD TRAINING",
  },
  {
    question:
      "The members of the commission shall be appointed by the President, one of whom must come from the law enforcement sector, and the three others are from civilian sector and one of whom must come from ______?",
    options: ["MILITARY SECTOR", "WOMAN SECTOR", "GOVERNMENT SECTOR", "NGO"],
    answer: "WOMAN SECTOR",
  },
  {
    question:
      "Highly qualified police applicants such as engineers, nurses and graduates of forensic sciences can enter the police service as officers through—",
    options: [
      "REGULAR PROMOTION",
      "LATERAL ENTRY",
      "COMMISSIONSHIP",
      "ATTRITION",
    ],
    answer: "LATERAL ENTRY",
  },
  {
    question:
      "It is otherwise known as Police Act of nineteen sixty six which created the office of the Police Commission that was later called National Police Commission under the office of the president.",
    options: [
      "REPUBLIC ACT NR. four thousand eight hundred forty six",
      "REPUBLIC ACT NR. four thousand six hundred forty eight",
      "REPUBLIC ACT NR. four thousand eight hundred sixty four",
      "REPUBLIC ACT NR. four thousand four hundred sixty eight",
    ],
    answer: "REPUBLIC ACT NR. four thousand eight hundred sixty four",
  },
  {
    question:
      "It is a type of personnel security investigation that consists of the investigation of the background of the individual but limited only to some of the circumstances of his personal life which are pertinent to the investigation.",
    options: [
      "Personnel Background Investigation",
      "Personal Background Investigation",
      "Complete Background Investigation",
      "Partial Background Investigation",
    ],
    answer: "Partial Background Investigation",
  },
  {
    question:
      "Police Brigadier General Albert Einstein was charged administratively before the PLEB for grave misconduct punishable by dismissal from the service. After hearings and trial, the PLEB rendered a decision dismissing him from the service. Can Police Brigadier General Einstein be dismissed from the service?",
    options: [
      "Yes, because due process was observed.",
      "Yes, because no one is above the law.",
      "No, because Police Brigadier General Einstein is a Presidential Appointee",
      "No, because Police Brigadier General Einstein has the right to appeal.",
    ],
    answer:
      "No, because Police Brigadier General Einstein is a Presidential Appointee",
  },
  {
    question:
      "It is the mandatory training course for Patrolman or woman for them to be promoted to Police Corporal or Police Staff Sergeant.",
    options: [
      "Public Safety Junior Leadership Course",
      "Public Safety Officer basic Course",
      "Public Safety Officer Orientation Course",
      "Public Safety Basic Recruit Course",
    ],
    answer: "Public Safety Junior Leadership Course",
  },
  {
    question:
      "PMSg Manny Yakis is being appraised for his performance satisfaction on police work. How many times in one year should PMSg Yakis be evaluated?",
    options: ["Once", "Twice", "thrice", "Annually"],
    answer: "Twice",
  },
  {
    question:
      "In twenty seventeen, murder was accounted for twenty percent of all index crimes in Vigan City. If the total index crime of the city was fifty thousand, how many were murder incidents?",
    options: [
      "Five thousand",
      "Seven thousand five hundred",
      "Ten thousand",
      "Twelve thousand five hundred",
    ],
    answer: "Ten thousand",
  },
  {
    question:
      "PLTCOL RANDY CABILATAZAN, the Chief of Police of Batangas city Police Office, wants that his subordinates be drawn closer to the people in the different barangays within their area of responsibility. He should adopt which of the following projects?",
    options: [
      "Police-Barangay Assembly",
      "Civilian Character",
      "Oplan Pakikisama",
      "COPS On The Block",
    ],
    answer: "Police-Barangay Assembly",
  },
  {
    question:
      "All the following are members of the People's Law Enforcement Board (PLEB), except.",
    options: [
      "Three members chosen by the Peace and Order Council from among the respected members of the community.",
      "Any barangay Captain of the city or municipality concerned chosen by the association of the Barangay Captains.",
      "Any member of the Sangguniang Pang lungsod or Pambayan",
      "A bar member chosen by the Integrated bar of the Philippines",
    ],
    answer:
      "Any barangay Captain of the city or municipality concerned chosen by the association of the Barangay Captains.",
  },
  {
    question:
      "It refers to the number of persons an individual can supervise effectively, it is also known as span of attention.",
    options: [
      "Unity of command",
      "Division of Work",
      "Span of Control",
      "Personnel Development",
    ],
    answer: "Span of Control",
  },
  {
    question:
      "You are the Patrol Supervisor for morning shift, you don't have enough men to cover all the patrol beats. Which of the following will you implement?",
    options: [
      "Assign roving patrol with no foot patrol.",
      "Assign mobile patrol only in strategic place.",
      "Maintain your patrolmen in the station and just wait for calls for police assistance.",
      "Assign foot patrol in congested and busy patrol beats but assign a roving mobile patrol to cover beats which are not covered by foot patrol",
    ],
    answer:
      "Assign foot patrol in congested and busy patrol beats but assign a roving mobile patrol to cover beats which are not covered by foot patrol",
  },
  {
    question:
      "A rigid screening is being conducted to applicants of the UN Special Action Team. One of which is the pre—qualifying examination, what is the second stage of the said examination?",
    options: [
      "Firing Proficiency Test",
      "Written Examination which covers Reading Comprehension, Listening Comprehension, Report Writing",
      "Written examination",
      "Driving Proficiency Test",
    ],
    answer:
      "Written Examination which covers Reading Comprehension, Listening Comprehension, Report Writing",
  },
  {
    question:
      "Decision the Chief, PNP in administrative cases where the penalty is dismissal, demotion and forced resignation may be appealed before this body .",
    options: [
      "Regional Appellate Board",
      "National Appellate Board",
      "Office of the President",
      "Chairman, NAPOLCOM",
    ],
    answer: "National Appellate Board",
  },
  {
    question:
      "These are facts that, within totality of the circumstances, lead an officer to reasonably Suspect, or to have probable cause to believe, that criminal activity has been, is being, or is about to be committed.",
    options: [
      "Sufficient conclusion",
      "Accurate assumption",
      "Reasonable Suspicion",
      "Wise Decision",
    ],
    answer: "Reasonable Suspicion",
  },
  {
    question:
      "What is given to a PNP member for every five years of satisfactory service rendered?",
    options: [
      "Promotion",
      "Longevity Pay",
      "Additional allowance",
      "Retirement Benefits",
    ],
    answer: "Longevity Pay",
  },
  {
    question:
      "It is the law which states that a police member who becomes permanently disabled receives monthly pension.",
    options: [
      "Republic Act Nr. six thousand nine hundred seventy five",
      "Republic Act Nr. four hundred eighty six",
      "Republic Act Nr. eight thousand five hundred fifty one",
      "Republic Act Nr. nine thousand one hundred sixty five",
    ],
    answer: "Republic Act Nr. four hundred eighty six",
  },
  {
    question:
      "It is the process of removal of undesirable unqualified applicants.",
    options: ["Recruitment", "Promotion", "Selection", "Retirement"],
    answer: "Selection",
  },
  {
    question:
      "Deployment of policemen in police blocks to provide police and public safety services. It also involves the breaking down of large and impersonal police departments into small units to create a series of mini police precincts, which are responsive to the smaller communities.",
    options: [
      "Police community relations system",
      "Community oriented policing system",
      "Direct deterrent system",
      "Team Policing System",
    ],
    answer: "Team Policing System",
  },
  {
    question:
      "A patrol team from Davao City Police Office uses a strategy wherein they are in plain cloth and patrol areas on foot or in unmarked vehicles where street crimes become high—risk crimes. What patrol strategy are they using?",
    options: [
      "Internal Security Patrol",
      "Low Visibility Patrol",
      "External Security Patrol",
      "High Visibility Patrol",
    ],
    answer: "Low Visibility Patrol",
  },
  {
    question:
      "Under R. A. eight thousand five hundred fifty one, who among the following shall be qualified to enter the police service in terms of educational attainment?",
    options: [
      "Troy, who earned seventy two units in Criminology course.",
      "Raisa, a graduate of baccalaureate degree in Accountancy",
      "Dion, a vocational degree holder in Forestry",
      "Charles, a high school graduate",
    ],
    answer: "Raisa, a graduate of baccalaureate degree in Accountancy",
  },
  {
    question:
      "A Field training Program for all PNP uniformed members is required for permanency of their appointment. Who among the following is exempted to undergo the Field Training Program and issued permanent appointment?",
    options: [
      "Susan, who is appointed Police Captain via Lateral entry.",
      "Atty. Johnny, who is appointed Police Captain via Lateral entry.",
      "Precious, a PNPA graduate who is appointed Police Lieutenant after graduation.",
      "Barny, a Licensed Criminologist and First Place in the Examination",
    ],
    answer:
      "Precious, a PNPA graduate who is appointed Police Lieutenant after graduation.",
  },
  {
    question:
      "It is the downsizing of PNP personnel on the basis provided by law.",
    options: ["Attrition", "Promotion", "Separation", "Retirement"],
    answer: "Attrition",
  },
  {
    question:
      "This is usually applied immediately after capture, apprehension, or arrest of subject. Its objective is to obtain background information about the interrogee (subject) and to determine his area of knowledge and ability.",
    options: ["Formal Interrogation", "Debriefing", "Screening", "Interview"],
    answer: "Screening",
  },
  {
    question:
      "It is designed against threat vehicle or car bomb and normally installed permanently at the perimeter of the facility. It has no moving parts.",
    options: [
      "Passive barrier",
      "Active barrier",
      "Structural Barrier",
      "Perimeter Barrier",
    ],
    answer: "Passive barrier",
  },
  {
    question:
      "This is the Particular provision of the New Philippine Constitution of nineteen eighty seven which mandated the establishment of a police which is civilian in character and national in scope.",
    options: [
      "Sec. twelve, Art. three",
      "Sec. sixteen, Art. VI",
      "Sec. six, Art. sixteen",
      "Sec. three, Art. twelve",
    ],
    answer: "Sec. six, Art. sixteen",
  },
  {
    question:
      "It is the world’s second and the Asia’s first police agency to operate with a modern policing system.",
    options: [
      "Hongkong Police Force",
      "Singapore Police Force",
      "Thailand Police Force",
      "National Police Agency",
    ],
    answer: "Singapore Police Force",
  },
  {
    question:
      "It is a concerted effort of the whole PNP organization with other government agencies for the purpose of effective performance of the general role Of the PNP, which is to deliver the basic public safety services to the community.",
    options: [
      "Coordinated Patrol System",
      "Interactive Patrol System",
      "Comprehensive Patrol System",
      "Integrated Patrol System",
    ],
    answer: "Integrated Patrol System",
  },
  {
    question: "Who is known as the first Chief of Police of Manila?",
    options: [
      "Capt. George Curry",
      "Capt. Columbus Piatt",
      "Capt. Henry Allen",
      "Capt. Howard Taft",
    ],
    answer: "Capt. George Curry",
  },
  {
    question: "What is the other term for appraisal?",
    options: [
      "Performance Assessment",
      "Performance Predictor",
      "Performance rating",
      "Performance Evaluation",
    ],
    answer: "Performance Evaluation",
  },
  {
    question:
      "It was the civil protection service in Germany in charge of air raid defense and rescue victims of bombings in connection with the technical emergency service and the fire brigades.",
    options: [
      "Bombing and Tactical Squad",
      "Security and Assistance Service",
      "Air Force police",
      "Raiding and protection Team",
    ],
    answer: "Security and Assistance Service",
  },
  {
    question:
      "Dr. Corpuz is a Doctor of Philosophy and opted to join the Philippine National Police, what would be his initial rank upon entry?",
    options: [
      "Police Captain",
      "Police Major",
      "Police Lieutenant",
      "Patrolman or Woman",
    ],
    answer: "Police Captain",
  },
  {
    question:
      "An operational support unit of PNP that supervises all security agency and guard as well the licensing of firearms.",
    options: [
      "Civil Security Group",
      "Special Action Force",
      "Aviation Security Group",
      "Criminal Investigation and Detection Group",
    ],
    answer: "Civil Security Group",
  },
  {
    question:
      "The Secretary of the Department of Interior and Local Government shall be at the same time the of the NAPOLCOM.",
    options: [
      "Ex-officio member",
      "Ex—Officio Chairperson",
      "Commissioner",
      "Chairman",
    ],
    answer: "Ex—Officio Chairperson",
  },
  {
    question: "What is the designation given to the head of the IAS?",
    options: [
      "Director General",
      "Inspector General",
      "Solicitor General",
      "IAS General",
    ],
    answer: "Inspector General",
  },
  {
    question: "What directorate is in-charge of supplies and equipment of PNP?",
    options: ["Logistics", "Comptrollership", "Intelligence", "Plans"],
    answer: "Logistics",
  },
  {
    question:
      "European Police (EUROPOL) is an agency which aims to prevent and combat serious international organized crime. What is the main function of this agency?",
    options: ["Investigation", "Patrol", "Intelligence", "Traffic"],
    answer: "Intelligence",
  },
  {
    question:
      "Uniformed policemen will go out to the field and patrol for the public see them which gives them the feeling of security and the elimination to opportunity to commit crime on the part of the criminal.",
    options: [
      "Police patrol",
      "Police Omnipresence",
      "Police Authority",
      "Police Opportunity",
    ],
    answer: "Police Omnipresence",
  },
  {
    question:
      "It is a method whereby policemen on patrol may interview within the bounds of law suspicious personalities at random to serve as a deterrent to those intended to commit a crime.",
    options: [
      "Street Questioning",
      "On-The-Spot-questioning",
      "Interval Questioning",
      "Interrogatory Questioning",
    ],
    answer: "Street Questioning",
  },
  {
    question:
      "The reorganization of the PNP is made by the NAPOLCOM who shall conduct management audit, and prepare a proposed reorganization plan to be approved by—",
    options: ["DI LG Secretary", "Congress", "PNP", "President"],
    answer: "Congress",
  },
  {
    question:
      "It is the law that gives Japanese police the authority to arrest people with 'wrong thoughts.'",
    options: [
      "Peace process law",
      "Peace talk law",
      "Peace Preservation Law",
      "Peace Agreement Law",
    ],
    answer: "Peace Preservation Law",
  },
  {
    question:
      "It is a situation where the subject under surveillance becomes aware that he is under observation and identifies the observer.",
    options: ["Made", "Burnout", "Either A Or B", "Neither A Or B"],
    answer: "Burnout",
  },
  {
    question:
      "Police Major Rimando was separated because he was assigned to a position lower than what is established for his grade in the PNP staffing pattern and was not assigned to a position commensurate to his grade within eighteen months after such demotion in position. What kind of attrition was applied to him?",
    options: [
      "Attrition by Non—Promotion",
      "Attrition by Relief",
      "Attrition by Demotion in Position Or Rank",
      "Attrition by Attainment of Maximum Tenure in Position",
    ],
    answer: "Attrition by Demotion in Position Or Rank",
  },
  {
    question:
      "The National Appellate Board and Regional Appellate Boards are the of the Philippine National Police.",
    options: [
      "Disciplinary appellate board",
      "Disciplinary machinery",
      "Juridical Authorities",
      "Central Receiving Entity",
    ],
    answer: "Disciplinary appellate board",
  },
  {
    question:
      "It is a kind of document according to security classification where the unauthorized disclosure of it would cause exceptionally grave damage to the nation, politically, economically, and militarily.",
    options: [
      "Top secret document",
      "Secret document",
      "Confidential Document",
      "Restricted Document",
    ],
    answer: "Top secret document",
  },
  {
    question:
      "This is an unobstructed area that should be maintained on both side of the perimeter.",
    options: ["Barrier", "Security Area", "Clear zone", "Perimeter"],
    answer: "Clear zone",
  },
  {
    question:
      "This principle of organization suggests that communications should ordinarily go upward through established channels in the hierarchy.",
    options: [
      "Chain of Command",
      "Span of Control",
      "Hierarchal Control",
      "Unity of Command",
    ],
    answer: "Chain of Command",
  },
  {
    question:
      "It is the body within the PNP organization tasked to take charge on investigation of complaints filed against a PNP member.",
    options: ["IAS", "PLEB", "NAB", "RAB"],
    answer: "IAS",
  },
  {
    question:
      "In cases of altered marital status in the police recruitment or selection procedure, careful investigation on matters upon which such alteration should be conducted for purpose of—",
    options: [
      "Promotion",
      "Appointment",
      "Disqualification",
      "Dismissal from Service",
    ],
    answer: "Disqualification",
  },
];
// Replace this with your auth system's user ID
const userId = "user_abc123";
const examName = "Law Enforcement";
const setName = "set2";

const LawEnforcementSet2: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);

  useEffect(() => {
    if (!completed) {
      const q = questions[currentQuestion];
      Speech.stop();
      Speech.speak(q.question);
    }
  }, [currentQuestion, completed]);

  // Stop speech when component unmounts
  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  const saveScoreToFirebase = (finalScore: number) => {
    const db = getDatabase();
    const timestamp = Date.now();
    const scoreRef = ref(db, `scores/${userId}/${examName}/${setName}`);
    return set(scoreRef, { score: finalScore, timestamp })
      .then(() => console.log("Score saved successfully!"))
      .catch((error) => console.error("Error saving score: ", error));
  };

  const handleAnswer = (option: string) => {
    const isCorrect = option === questions[currentQuestion].answer;
    const updatedScore = isCorrect ? score + 1 : score;

    if (currentQuestion + 1 < questions.length) {
      setScore(updatedScore);
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScore(updatedScore);
      setCompleted(true);
      saveScoreToFirebase(updatedScore); // Save score to Firebase
    }
  };

  const restartQuiz = async () => {
    await saveScoreToFirebase(0); // Reset score in Firebase
    setScore(0);
    setCurrentQuestion(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <View className="flex-1 justify-center items-center bg-gradient-to-b from-white to-gray-50 p-6">
        <View className="items-center mb-8">
          <View className="bg-[#800000] w-24 h-24 rounded-full justify-center items-center mb-6 shadow-lg">
            <Text className="text-white text-4xl font-bold">✓</Text>
          </View>
          <Text className="text-4xl font-bold mb-3 text-[#800000] tracking-tight">
            Quiz Completed!
          </Text>
          <Text className="text-gray-600 text-lg mb-2 text-center">
            You've finished all questions
          </Text>
        </View>

        <View className="bg-gradient-to-r from-[#5f1509] to-white p-8 rounded-2xl shadow-lg w-full max-w-md mb-8 border border-gray-100">
          <Text className="text-center text-2xl font-semibold text-gray-700 mb-3">
            Final Score
          </Text>
          <View className="flex-row justify-center items-baseline mb-2">
            <Text className="text-5xl font-bold text-[#800000]">{score}</Text>
            <Text className="text-2xl text-gray-500 ml-2">
              / {questions.length}
            </Text>
          </View>
          <View className="mt-4">
            <View className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <View
                className="h-full bg-[#800000] rounded-full"
                style={{ width: `${(score / questions.length) * 100}%` }}
              />
            </View>
            <Text className="text-center text-gray-600 mt-2 text-sm">
              {Math.round((score / questions.length) * 100)}% accuracy
            </Text>
          </View>
        </View>

        <TouchableOpacity
          className="bg-green-500 py-4 px-8 mt-2 rounded-xl shadow-lg active:scale-95 transition-transform w-full max-w-md"
          onPress={restartQuiz}
          activeOpacity={0.8}
        >
          <Text className="text-white text-lg font-semibold text-center tracking-wide">
            ↻ Restart Quiz
          </Text>
          <Text className="text-white/80 text-sm text-center mt-1">
            Try again to improve your score
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const q = questions[currentQuestion];

  return (
    <ScrollView
      className="flex-1 bg-gradient-to-b from-white to-gray-50"
      showsVerticalScrollIndicator={false}
    >
      <View className="p-5 pt-10">
        {/* Header with Progress */}
        <View className="flex-row justify-between items-center mb-8 px-2">
          <View>
            <Text className="text-lg font-semibold text-[#800000]">
              Question {currentQuestion + 1} of {questions.length}
            </Text>
            <View className="flex-row items-center mt-1">
              <View className="h-2 bg-gray-200 rounded-full w-48">
                <View
                  className="h-full bg-[#800000] rounded-full"
                  style={{
                    width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  }}
                />
              </View>
              <Text className="text-gray-500 text-sm ml-3">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              </Text>
            </View>
          </View>
          <View className="bg-[#800000]/10 px-4 py-2 rounded-full">
            <Text className="text-[#800000] font-bold text-lg">{score}</Text>
            <Text className="text-[#800000]/70 text-xs">Score</Text>
          </View>
        </View>

        {/* Question Card */}
        <View className=" rounded-2xl bg-red-400 p-6 mb-8 shadow-xl">
          <Text className="text-white  text-2xl font-semibold leading-relaxed">
            {q.question}
          </Text>
          <View className="flex-row items-center mt-4">
            <View className="w-2 h-2 bg-red/50 rounded-full mr-2"></View>
            <Text className="text-white/90 text-sm">
              Select the correct answer below
            </Text>
          </View>
        </View>

        {/* Options */}
        <View className="space-y-4 mb-8">
          {q.options.map((opt, index) => (
            <TouchableOpacity
              key={opt}
              className="bg-white border-2 border-gray-200 py-5 px-6 rounded-xl shadow-sm active:scale-[0.98] transition-transform"
              onPress={() => handleAnswer(opt)}
              activeOpacity={0.7}
            >
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-[#800000]/10 justify-center items-center mr-4">
                  <Text className="text-[#800000] font-bold">
                    {String.fromCharCode(65 + index)}
                  </Text>
                </View>
                <Text className="text-gray-800 text-lg font-medium flex-1">
                  {opt}
                </Text>
                <View className="w-5 h-5 rounded-full border-2 border-gray-300"></View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Current Score Card */}
        <View className="flex-row justify-between items-center bg-white p-5 rounded-2xl shadow-lg border border-gray-100">
          <View>
            <Text className="text-gray-500 text-sm">Current Score</Text>
            <Text className="text-3xl font-bold text-[#800000]">{score}</Text>
          </View>
          <View className="items-end">
            <Text className="text-gray-500 text-sm">Remaining</Text>
            <Text className="text-2xl font-bold text-gray-700">
              {questions.length - currentQuestion - 1}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default LawEnforcementSet2;
