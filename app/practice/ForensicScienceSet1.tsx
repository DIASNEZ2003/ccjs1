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
    question: "What part of the camera that controls the depth of field?",
    options: ["Shutter", "View Finder", "Focusing Scale", "Diaphragm"],
    answer: "Diaphragm",
  },
  {
    question:
      "Is that surface of the sensitized material which contains the light sensitive materials, and which appears glossy in a developed material?",
    options: ["Base", "Emulsion", "Anti halation backing", "Silver halide"],
    answer: "Emulsion",
  },
  {
    question:
      "What is that range of distance from the nearest object to the farthest object that is sharp when the lens is set or focused on a particular distance?",
    options: [
      "Focal Length",
      "Depth of field",
      "Focal distance",
      "Hyper-focal distance",
    ],
    answer: "Depth of field",
  },
  {
    question:
      "Films have a variety of ranges of sensitivity. Which of the following film is sensitive from ultraviolet color to all colors of white light?",
    options: [
      "Orthochromatic film",
      "Panchromatic film",
      "Blue sensitive film",
      "X-ray film",
    ],
    answer: "Panchromatic film",
  },
  {
    question:
      "That type of lens is thicker at the center and thinner at the side, which can enlarge the size of the object being photograph?",
    options: ["Converging lens", "Convex lens", "Concave lens", "A and C only"],
    answer: "A and C only",
  },
  {
    question:
      "The application of the principles of photography in relation to the police work and in the administration of justice refers to—",
    options: [
      "Police photography",
      "Police investigation",
      "Forensic",
      "Photography",
    ],
    answer: "Police photography",
  },
  {
    question: "The mechanical and chemical result of Photography is called___",
    options: [
      "Police photography",
      "Police investigation",
      "Photograph",
      "Photography",
    ],
    answer: "Photograph",
  },
  {
    question:
      "Which of the following lens defects will produce a sharp center object but with a blurred side?",
    options: [
      "Lateral aberration",
      "Chromatic aberration",
      "Spherical aberration",
      "Distortion",
    ],
    answer: "Spherical aberration",
  },
  {
    question:
      "The part of the camera which provides a means of determining the extent of the area coverage of a given lens is called___",
    options: ["Scale bed", "Focal length", "View finder", "Depth of field"],
    answer: "View finder",
  },
  {
    question:
      "The characteristics of a lens which controls the degree of sharpness of a given object refers to__",
    options: ["Scale bed", "Ground glass", "Split image focus", "Focusing"],
    answer: "Focusing",
  },
  {
    question: "The utmost use of photography in criminal investigation is__",
    options: [
      "Identification purposes",
      "Record purposes",
      "Investigation purposes",
      "Sketching purposes",
    ],
    answer: "Identification purposes",
  },
  {
    question:
      "What type of a camera is best suited for police photography due to its flexibility for adoption to any type of photographing due to its replaceable lens?",
    options: [
      "View finder type",
      "Twin lens reflex",
      "Single lens reflex",
      "View or press",
    ],
    answer: "Single lens reflex",
  },
  {
    question:
      "The distance between the optical centers of the lens to the film plane once the camera is focus in an infinite position is refers to",
    options: [
      "Focal distance",
      "Focal length",
      "Hyperfocal distance",
      "Depth of field",
    ],
    answer: "Focal length",
  },
  {
    question:
      "What part of the sensitized material is responsible for absorbing excess light does preventing light reflects?",
    options: ["Base", "Anti halation backing", "Emulsion", "Gelatin coating"],
    answer: "Anti halation backing",
  },
  {
    question:
      "The taking of a magnified photograph of small object through attaching a camera to the ocular of a compound microscope to show minute details of the physical evidence refers to---",
    options: [
      "Photomicrography",
      "Microphotography",
      "Photomacrography",
      "Macrophotography",
    ],
    answer: "Photomicrography",
  },
  {
    question:
      "When there is a choice between several deltas and one of which is a bifurcation, the one to be selected should be the ________.",
    options: ["Arch", "Bifurcation", "Core", "Eyelet"],
    answer: "Bifurcation",
  },
  {
    question: "The test used in textile fibers.",
    options: [
      "photography",
      "burning and solubility test",
      "lie detection",
      "comparison microscope",
    ],
    answer: "burning and solubility test",
  },
  {
    question:
      "Branch of Metallurgy that involves the microstructures of metals and alloys.",
    options: ["Metallography", "Alloygraphy", "Macro Etching", "Micro Etching"],
    answer: "Metallography",
  },
  {
    question: "Three (3) types of poisons.",
    options: [
      "Organic, Inorganic, Biological",
      "Hypnotic, Sedatives, Laxatives",
      "Emetics, Biological, Inorganic",
      "Organic, Sedatives, Biological",
    ],
    answer: "Organic, Inorganic, Biological",
  },
  {
    question: "“Did you ever steal anything?” is what kind of questions.",
    options: ["Relevant", "Irrelevant", "Control", "General question"],
    answer: "General question",
  },
  {
    question:
      "The Three (3) fingerprint classifications are Arch, Loops, and ________.",
    options: ["Tented Arch", "Accidental Whorl", "Whorls", "Ulnar Loop"],
    answer: "Whorls",
  },
  {
    question:
      "Breaking down of complex proteins into simpler components associated with foul smelling gasses and accompanied by chance in color of the body.",
    options: ["Putrefaction", "Maceration", "Mummification", "Marbolization"],
    answer: "Putrefaction",
  },
  {
    question:
      "It refers to the actual curve path of projectile from the moment it leaves the gun barrel until it hits the target.",
    options: ["Trajectory", "Stability", "Velocity", "Ricochet"],
    answer: "Trajectory",
  },
  {
    question:
      "These are guns designed to fire only one shot for every loading.",
    options: [
      "Single-shot firearm",
      "Repeating firearms",
      "Bolt action type",
      "Slide action type",
    ],
    answer: "Single-shot firearm",
  },
  {
    question: "In gunshot wounds, which is always greater in appearance?",
    options: ["Entrance", "Exit", "Contact", "Close"],
    answer: "Exit",
  },
  {
    question:
      "A condition in which the supply of oxygen to the blood has been reduced below working levels.",
    options: ["Asphyxia", "Syncope", "Homicide", "Coma"],
    answer: "Asphyxia",
  },
  {
    question:
      "Involuntary divergence of the pen line from the natural direction in the formation of letters.",
    options: ["Tremor", "Hiatus", "Shading", "loose writing"],
    answer: "Tremor",
  },
  {
    question:
      "How many percent of alcohol is needed to be considered that a person is intoxicated?",
    options: ["0.05%", "0.15%", "0.15%", "1.05%"],
    answer: "0.15%",
  },
  {
    question: "The poisonous gas that smells like a rotten egg.",
    options: [
      "Hydrogen sulfide",
      "Sulfur dioxide",
      "Hydrogen dioxide",
      "Hydrochloride",
    ],
    answer: "Hydrogen sulfide",
  },
  {
    question:
      "It is an adjustable mechanism that regulates the amount of light reaching the film by varying the length of time, and it is consider as the door of the camera.",
    options: ["Lens", "Shutter", "focusing Ring", "Aperture"],
    answer: "Shutter",
  },
  {
    question: "Covers the surface of the dermis with blunt peg-like formation.",
    options: ["Epidermis", "Dermal papillae", "Sweat pores", "Sweat gland"],
    answer: "Dermal papillae",
  },
  {
    question:
      "The depression between the ridges which maybe compared with the low areas in a tire tread.",
    options: ["Core", "Furrows", "Delta", "Sweat pores"],
    answer: "Furrows",
  },
  {
    question:
      "It is a sensitized material that has the primary function of recording the image that is focused upon it by the lens of the camera.",
    options: ["Photographic paper", "Film", "Filter", "Camera"],
    answer: "Film",
  },
  {
    question:
      "A component of a polygraph machine which is used to record the perspiration and breathing of a subject with the aid of a convoluted rubber tube.",
    options: ["Plethysmograph", "Pneumograph", "Galvanograph", "Kymograph"],
    answer: "Pneumograph",
  },
  {
    question:
      "This will serve as authority of polygraph examiner to examine the subject as evidence that subject voluntary submits to undergo the test.",
    options: [
      "Willingness of the subject to undergo Pre-test in interview",
      "Willingness of the subject to take the test to prove his innocence",
      "Willingness of the subject to give his personal data during the pre-test interview",
      "None of the foregoing",
    ],
    answer:
      "Willingness of the subject to take the test to prove his innocence",
  },
  {
    question: "When a shot is fired on an automatic pistol by a criminal.",
    options: [
      "The empty shells remain within the chamber",
      "The shell is rarely found at the crime scene",
      "The shell in most cases will be found at the scene of firing",
      "The shell is usually disposed by the perpetrator",
    ],
    answer: "The shell in most cases will be found at the scene of firing",
  },
  {
    question:
      "The retouching of a defective portion of a written stroke is known in questions document examination as –",
    options: ["Feathering", "Retracing", "Shading", "Patching"],
    answer: "Patching",
  },
  {
    question:
      "Is a kind of fingerprint pattern in which one or more ridges enter on either side of the impression by a recurve, pass out or terminate on the same side as the ridges enter?",
    options: ["Loop", "Radial loop", "Ulnar loop", "Tented arch"],
    answer: "Loop",
  },
  {
    question:
      "A characteristic of post-mortem symptom of carbon monoxide poisoning is a –",
    options: [
      "Vary texture and appearance of the skin",
      "Contorted position of the body",
      "Pinkish lividity of all part of the body",
      "Marked protuberance of the eyeballs",
    ],
    answer: "Pinkish lividity of all part of the body",
  },
  {
    question:
      "This condition mimics rigor mortis when the dead body is exposed to very low temperature.",
    options: [
      "Cold stiffening",
      "Heat stiffening",
      "Cadaveric spasm",
      "Instantaneous rigor",
    ],
    answer: "Cold stiffening",
  },
  {
    question:
      "To be able to make a positive identification of a person, document examiner must be able to observe the –",
    options: [
      "Characteristics of his handwriting",
      "Writing position of the writer",
      "Manner on how the writer moves the pain",
      "Distinguishing individual features of his handwriting",
    ],
    answer: "Distinguishing individual features of his handwriting",
  },
  {
    question:
      "A form of sexual perversion where a male individual derives pleasure from wearing the female apparels.",
    options: [
      "Homosexuality",
      "Tranvestism",
      "Transexualism",
      "Intersexuality",
    ],
    answer: "Tranvestism",
  },
  {
    question:
      "Maybe defined as the scientific examination of firearms, shell, bullets allegedly used in the commission of a crime.",
    options: [
      "Forensic ballistics",
      "Exterior ballistics",
      "Interior ballistics",
      "None of the foregoing",
    ],
    answer: "Forensic ballistics",
  },
  {
    question:
      "In ridge tracing, 3 or more ridges above the right delta is considered whorl type of pattern with –",
    options: [
      "Inner tracing",
      "Outer tracing",
      "Meeting Tracing",
      "IMO tracing",
    ],
    answer: "Inner tracing",
  },
  {
    question:
      "A wound produced by blunt object/instrument such as log and stone.",
    options: ["Punctured", "Lacerated", "Incised", "Stab wound"],
    answer: "Lacerated",
  },
  {
    question:
      "The rifling of a firearm is located inside the barrel. It consists of –",
    options: [
      "Raised portion",
      "Depressed portion",
      "Lands portion",
      "Lands and grooves",
    ],
    answer: "Lands and grooves",
  },
  {
    question:
      "Contemporary handwriting standards means that the age of the standard should be within –",
    options: [
      "5 years prior to the date of the questioned document",
      "10 years prior to the date of the questioned document",
      "8 years prior to the date of the questioned document",
      "12 years prior to the date of the questioned document",
    ],
    answer: "5 years prior to the date of the questioned document",
  },
  {
    question:
      "The marks left on a bullet by a gun barrel are different from those left by any other gun barrel. This fact is most useful in identifying the –",
    options: [
      "Direction from which a shot was fired",
      "Person who fired a particular gun",
      "Bullet which caused a fatal wound",
      "Gun from which the bullet was fire",
    ],
    answer: "Gun from which the bullet was fire",
  },
  {
    question:
      "Designed to fired at night which emits a bright flame at its base.",
    options: ["Tracer bullet", "Zip gun", "Dum-dum", "Blank ammunition"],
    answer: "Tracer bullet",
  },
  {
    question:
      "Condensed and compact set of authentic specimens which is adequate and proper, should contain a cross section of the material from known sources.",
    options: [
      "disguised document",
      "standard document",
      "questioned document",
      "requested document",
    ],
    answer: "standard document",
  },
  {
    question:
      "Specimens of handwriting or of typescript which is of known origin.",
    options: ["Letters", "Exemplars", "Samples", "Documents"],
    answer: "Exemplars",
  },
  {
    question: "The art of beautiful writing is known as",
    options: ["Drafting", "Calligraphy", "Art appreciation", "Gothic"],
    answer: "Calligraphy",
  },
  {
    question:
      "Any written instrument by which a right or obligation is established.",
    options: ["Certificate", "Warrant", "Subpoena", "Document"],
    answer: "Document",
  },
  {
    question:
      "A type of fingerprint pattern in which the slope or downward flow of the innermost sufficient recurve is towards the thumb of radius bone of the hand of origin.",
    options: ["Ulnar Loop", "Accidental Whorl", "Tented Arch", "Radial Loop"],
    answer: "Radial Loop",
  },
  {
    question: "The forking or dividing of one line to two or more branches.",
    options: ["Ridge", "Bifurcation", "Island", "Delta"],
    answer: "Bifurcation",
  },
  {
    question:
      "The point on a ridge at or in front of and nearest the center of the divergence of the type lines.",
    options: ["Divergence", "Delta", "Island", "Bifurcation"],
    answer: "Delta",
  },
  {
    question:
      "The following are considerations used for the identification of a loop except one:",
    options: [
      "Delta",
      "Core",
      "a sufficient recurve",
      "a ridge count across a looping bridge",
    ],
    answer: "a ridge count across a looping bridge",
  },
  {
    question: "The process of recording fingerprint using fingerprint ink.",
    options: ["Pathology", "Fingerprinting", "Dactyloscopy", "Printing press"],
    answer: "Fingerprinting",
  },
  {
    question: "The fingerprint method of identification.",
    options: ["Pathology", "Fingerprinting", "Dactyloscopy", "Printing press"],
    answer: "Dactyloscopy",
  },
  {
    question:
      "Two lines that run parallel or nearly parallel, diverge and surround the pattern area.",
    options: ["Ridges", "Delta", "Bifurcation", "Type line"],
    answer: "Type line",
  },
  {
    question:
      "Fingerprints left on various surfaces at the crime scene which are not clearly visible.",
    options: [
      "plane impressions",
      "visible fingerprints",
      "rolled impressions",
      "latent fingerprints",
    ],
    answer: "latent fingerprints",
  },
  {
    question:
      "The impressions left by the patterns of ridges and depressions on various surfaces.",
    options: ["kiss marks", "fingerprints", "finger rolls", "thumb marks"],
    answer: "fingerprints",
  },
  {
    question:
      "A person allowed who gives his/her opinion or conclusion on a given scientific evidence is considered",
    options: ["expert witness", "interrogator", "prosecutor", "judge"],
    answer: "expert witness",
  },
  {
    question:
      "The application of scientific knowledge and techniques in the detection of crime and apprehension of criminals.",
    options: [
      "Law Enforcement Administration",
      "Forensic Administration",
      "Criminal Psychology",
      "Criminalistics",
    ],
    answer: "Criminalistics",
  },
  {
    question:
      "This part of a camera is used to allow light to enter through the lens for a predetermined time interval.",
    options: [
      "holder of sensitised material",
      "shutter",
      "view finder",
      "view finder",
    ],
    answer: "shutter",
  },
  {
    question:
      "A lens with a focal length of less than the diagonal of its negative material.",
    options: ["wide angle lens", "telephoto lens", "long lens", "normal lens"],
    answer: "wide angle lens",
  },
  {
    question: "Chemical used as an accelerator in a developer solution.",
    options: [
      "Potassium Bromide",
      "Sodium Sulphite",
      "Sodium Carbonate",
      "Hydroquinone",
    ],
    answer: "Sodium Carbonate",
  },
  {
    question: "A part of a camera used in focusing the light from the subject.",
    options: ["view finder", "lens", "shutter", "light tight box"],
    answer: "lens",
  },
  {
    question:
      "A component of the polygraph instrument which records the breathing of the subject.",
    options: ["Pneumograph", "Cardiosphygmograph", "Galvanograph", "Kymograph"],
    answer: "Pneumograph",
  },
  {
    question:
      "A component of the polygraph instrument which records the blood pressure and the pulse rate of the subject.",
    options: ["Pneumograph", "Galvanograph", "Kymograph", "Cardiosphygmograph"],
    answer: "Cardiosphygmograph",
  },
  {
    question:
      "A component of the analog polygraph instrument which is a motor that drives or pulls the chart paper under the recording pen simultaneously at the rate of 6 or 12 inches per minute.",
    options: ["Cardiosphygmograph", "Pneumograph", "Kymograph", "Galvanograph"],
    answer: "Kymograph",
  },
  {
    question:
      "The following are specific rules to be followed in the formulation of the questions in a polygraph test except one.",
    options: [
      "Questions must all be in the form of accusations",
      "Questions must be clear and phrased in a language the subject can easily understand",
      "Questions must be answerable by yes or no",
      "Questions must be as short as possible",
    ],
    answer: "Questions must all be in the form of accusations",
  },
  {
    question: "The primary purpose of pre-test interview.",
    options: [
      "Prepare subject for polygraph test",
      "Obtain confession",
      "Make the subject calm",
      "Explain the polygraph test procedures",
    ],
    answer: "Prepare subject for polygraph test",
  },
  {
    question:
      "The study of the effect of the impact of a projectile on the target.",
    options: [
      "Internal Ballistics",
      "External Ballistics",
      "Terminal Ballistics",
      "Forensic Ballistics",
    ],
    answer: "Terminal Ballistics",
  },
  {
    question:
      "The part of the mechanism of a firearm that withdraws the shell or cartridge from the chamber.",
    options: ["Extractor", "Ejector", "Striker", "Trigger"],
    answer: "Extractor",
  },
  {
    question: "The pattern or curved path of the bullet in flight.",
    options: ["Yaw", "Range", "Velocity", "Trajectory"],
    answer: "Trajectory",
  },
  {
    question:
      "This refers to the deflection of the bullet from its normal path after striking a resistant surface.",
    options: ["Misfire", "Mushroom", "Keyhole shot", "Ricochet"],
    answer: "Ricochet",
  },
  {
    question:
      "This refers to the helical grooves cut in the interior surface of the bore.",
    options: ["Breaching", "Ogive", "swaging", "rifling"],
    answer: "rifling",
  },
  {
    question: "It refers to the unstable rotating motion of the bullet.",
    options: ["Trajectory", "Yaw", "Velocity", "Gyproscopic action"],
    answer: "Yaw",
  },
  {
    question: "It is the measurement of the bore diameter from land to land.",
    options: ["Calibre", "Mean diameter", "Gauge", "Rifling"],
    answer: "Calibre",
  },
  {
    question: "He is known as the Father of Ballistics.",
    options: [
      "Hans Gross",
      "Charles Waite",
      "Albert Osborne",
      "Calvin Goddard",
    ],
    answer: "Calvin Goddard",
  },
  {
    question:
      "A document in which some issues have been raised or is under scrutiny.",
    options: [
      "Illegal Document",
      "Questioned Document",
      "Void Document",
      "Forged Document",
    ],
    answer: "Questioned Document",
  },
  {
    question: "The following are characteristics of forgery except one:",
    options: [
      "Presence of Natural Variation",
      "Multiple Pen Lifts",
      "Show bad quality of ink lines",
      "Patchwork Appearance",
    ],
    answer: "Presence of Natural Variation",
  },
  {
    question:
      "Standards which are prepared upon the request of the investigator and for the purpose of comparison with the questioned document.",
    options: [
      "relative standards",
      "collected standards",
      "requested standards",
      "extended standards",
    ],
    answer: "requested standards",
  },
  {
    question: "Any stroke which goes back over another writing stroke.",
    options: ["natural variation", "rhythm", "retracing", "shading"],
    answer: "retracing",
  },
  {
    question:
      "The name of a person written by him/her in a document as a sign of acknowledgement.",
    options: ["Opinion", "Signature", "Document", "Handwriting"],
    answer: "Signature",
  },
  {
    question:
      "A kind of document which is executed by a private person without the intervention of a notary public, or of competent public official, by which some disposition of agreement is proved.",
    options: ["commercial document", "official document"],
    answer: "commercial document",
  },
  {
    question:
      "An instrument that can be legally used in comparison with a questioned document, its origin is known and can be proven.",
    options: [
      "standard document",
      "simulated document",
      "forged document",
      "compared document",
    ],
    answer: "standard document",
  },
  {
    question:
      "The process of making out what is illegible or what has been effaced.",
    options: ["Comparison", "Obliteration", "Collation", "Decipherment"],
    answer: "Decipherment",
  },
  {
    question:
      "A document which contains some changes either as an addition or deletion.",
    options: [
      "inserted document",
      "altered document",
      "disputed document",
      "obliterated document",
    ],
    answer: "altered document",
  },
  {
    question:
      "It is the periodic increase in pressure, characterized by widening of the ink stroke.",
    options: ["Shading", "pen lift", "pen pressure", "pen emphasis"],
    answer: "Shading",
  },
  {
    question:
      "A kind of document executed by a person in authority and by private parties but notarised by competent officials.",
    options: [
      "private document",
      "public document",
      "commercial document",
      "official document",
    ],
    answer: "public document",
  },
  {
    question: "The detection and identification of poisons.",
    options: ["Bacteriology", "Toxicology", "Posology", "Chemistry"],
    answer: "Toxicology",
  },
  {
    question:
      "The specimen that is preferably used in the determination of abused drugs in the body.",
    options: ["Blood", "body fluid", "saliva", "urine"],
    answer: "urine",
  },
  {
    question:
      "A forensic chemist is tasked to examine the chemical nature and composition of the following except one:",
    options: ["Fingerprint", "Blood", "Explosives", "Body fluids"],
    answer: "Fingerprint",
  },
  {
    question: "Who qualifies a forensic chemist as expert?",
    options: [
      "defense lawyer",
      "judge",
      "prosecutor",
      "the chemist himself/herself",
    ],
    answer: "judge",
  },
  {
    question: "Methamphetamine hydrochloride is commonly known as",
    options: ["Coke", "LSD", "Heroin", "shabu"],
    answer: "shabu",
  },
  {
    question: "An area surrounding the place where the crime occurred.",
    options: [
      "crime scene",
      "police line",
      "area of operation",
      "area of responsibility",
    ],
    answer: "crime scene",
  },
  {
    question: "The body of the crime.",
    options: [
      "Evidence",
      "Criminology",
      "body of the victim",
      "corpus delicti",
    ],
    answer: "corpus delicti",
  },
  {
    question: "One of the following is a derivative of the opium poppy.",
    options: ["Demerol", "Caffeine", "Morphine", "nicotine"],
    answer: "Morphine",
  },
  {
    question:
      "Number restoration is necessary in determining whether there is tampering of serial number in",
    options: ["Typewriter", "Firearm", "Prisoners", "Bank notes"],
    answer: "Firearm",
  },
  {
    question:
      "All the following are accurate tests for the presence of alcohol in the human body except one:",
    options: ["Saliva test", "Fecal test", "Harger Breath Test", "Blood test"],
    answer: "Fecal test",
  },
  {
    question:
      "The application of chemical principles and processes in the examination of evidence.",
    options: [
      "Forensic Medicine",
      "Criminalistics",
      "Forensic Evidence",
      "Forensic Chemistry",
    ],
    answer: "Forensic Chemistry",
  },
  {
    question: "The process in reproducing physical evidence by plaster moulds.",
    options: ["Casting", "Moulage", "Cementing", "Sticking"],
    answer: "Moulage",
  },
  {
    question:
      "The test used to determine the presence of semen particularly in stained clothing.",
    options: [
      "Florence Test",
      "Barberio’s Test",
      "Microscopic Test",
      "Ultra-Violet Test",
    ],
    answer: "Barberio’s Test",
  },
  {
    question:
      "The test used to determine the presence of blood in stained material.",
    options: [
      "Florence Test",
      "Barberio’s Test",
      "Takayama Test",
      "Phenolphthalein Test",
    ],
    answer: "Phenolphthalein Test",
  },
  {
    question:
      "The instruments especially designed to permit the firearm examiner to determine the similarity and dissimilarity between two fired bullets or two fired shells.",
    options: [
      "Bullet Comparison Microscope",
      "Bullet Microscope",
      "Bulet Comparison Microscope",
      "Bulet Microscope",
    ],
    answer: "Bullet Comparison Microscope",
  },
  {
    question:
      "It is generally used in the preliminary examination of fired bullets and fired shells to determine the relative distribution of the class characteristics.",
    options: [
      "Stereoscopic Microscope",
      "Sterioscopic microscope",
      "Stereouscopic Microscope",
      "Stereuoscopic Microscope",
    ],
    answer: "Stereoscopic Microscope",
  },
  {
    question:
      "A battery operated instruments used for the examination of the internal surface of the gun barrel to determine the irregularities that caused microscopic markings on the peripheral surface of the fired bullets.",
    options: ["Onosecope", "Onoscope", "Onscope", "Onoescope"],
    answer: "Onoscope",
  },
  {
    question:
      "This contains a series of microscopic lenses of different magnifications that can be used in examining fired bullets and fired shells to determine its class characteristics.",
    options: ["Shadowgraph", "Shadawgraph", "Shadowgrap", "Shadawgrap"],
    answer: "Shadowgraph",
  },
  {
    question: "Type of a weapon fired from the shoulder.",
    options: ["Pistol", "Revolver", "Machine Gun", "Rifle"],
    answer: "Rifle",
  },
  {
    question:
      "Instrument used in test firing suspected firearm or firearms to obtain test bullets for comparative purposes",
    options: [
      "BULLET RECOVERY BAX",
      "BULLET RECAVERY BOX",
      "BULLET RECOVERY BOX",
      "BULLET RECOVIRY BOX",
    ],
    answer: "BULLET RECOVERY BOX",
  },
  {
    question:
      "The depressed portion of the rifling as you looked inside a barrel of a gun",
    options: ["GROOVES", "LANDS", "BORE", "PITCH"],
    answer: "GROOVES",
  },
  {
    question: "The elevated rifling of the barrel of the gun.",
    options: ["GROOVES", "LANDS", "BORE", "PITCH"],
    answer: "LANDS",
  },
  {
    question:
      "Caliber .38 fired bullet found at the crime scene having 5 lands 5 grooves and right hand twist indicate that it was fired from.",
    options: ["COLT", "BROWNING", "REMINGTON", "SMITH AND WESSON"],
    answer: "SMITH AND WESSON",
  },
  {
    question: "Colt firearms has",
    options: [
      "5 Lands 5 Grooves, Left Hand Twist",
      "5 Lands 5 Grooves, Right Hand Twist",
      "6 Lands 6 Grooves, Left Hand twist",
      "6 Lands 6 Grooves, Right Hand Twist",
    ],
    answer: "6 Lands 6 Grooves, Left Hand twist",
  },
  {
    question:
      "Is the study of the firearms identification by means of the ammunition fired through them or fired through submitted suspected firearm.",
    options: [
      "Ballistics",
      "Forensic Ballistics",
      "Terminal Ballistics",
      "Internal Ballistics",
    ],
    answer: "Forensic Ballistics",
  },
  {
    question:
      "Instruments used for making measurement such as bullet diameter, bore diameter and barrel length.",
    options: ["Caleper", "Caliper", "Calleper", "Calliper"],
    answer: "Caliper",
  },
  {
    question:
      "Firearms which propels projectiles of less than one inch in diameter are generally classified as;",
    options: ["Artillery", "Small Arms", "Cannon", "Rifle"],
    answer: "Small Arms",
  },
  {
    question:
      "The still block which closes the rear of the bore against the forced of the charge is;",
    options: ["Breech Face", "Breech Block", "Chamber", "Bore"],
    answer: "Breech Block",
  },
  {
    question:
      "Characteristic which are determinable only after the manufacture of the firearm. They are characteristics whose existence is beyond the control of man and which have random distribution. Their existence in a firearm is brought about through wear and tear, abuse, mutilation, corrosion, erosion and other fortuitous causes;",
    options: [
      "Forensic Ballistics",
      "Rifling",
      "Class Characteristics",
      "Individual Characteristics",
    ],
    answer: "Individual Characteristics",
  },
  {
    question:
      "When the bullet enters the rifle bore from the stationery position and is forced abruptly into the rifling its natural tendency is to go straight forward before encountering the regular rifling twist, is called;",
    options: [
      "Shaving marks",
      "Skid Marks",
      "Individual Characteristics",
      "Slippage Marks",
    ],
    answer: "Skid Marks",
  },
  {
    question:
      "When a cartridge fails to explode on time or there is a delayed in combustion due to faulty functioning of the primer or faulty ignition of the propellant is;",
    options: ["Misfired", "Recoil", "Hang Fire", "Velocity"],
    answer: "Hang Fire",
  },
  {
    question:
      "A ring or serrated groove around the body of the bullet which contain substance in order to minimize friction during the passage of the bullet inside the bore.",
    options: [
      "Lead Bullet",
      "Wad Cutter Bullet",
      "Bullet Cannelure",
      "Plated Bullet",
    ],
    answer: "Bullet Cannelure",
  },
  {
    question:
      "Instrument used for the propulsion of the projectiles by the expansive force of gases coming from the burning powder.",
    options: [
      "Micrometer",
      "Firearms",
      "Stereoscopic Microscope",
      "Comparison",
    ],
    answer: "Firearms",
  },
];
// Replace this with your auth system's user ID
const userId = "user_abc123";
const examName = "Forensic Science";
const setName = "set1";

const ForensicScienceSet1: React.FC = () => {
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

export default ForensicScienceSet1;
