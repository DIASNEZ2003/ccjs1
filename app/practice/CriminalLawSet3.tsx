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
      "This right of the accused is founded on the principle of justice and is intended not to protect the guilty but to prevent as far as human agencies can the conviction of an innocent person.",
    options: [
      "right to due process of law",
      "presumption of innocence",
      "right to remain silent",
      "right against self-incrimination",
    ],
    answer: "presumption of innocence",
  },
  {
    question:
      "A sworn written statement charging a person with an offense, subscribed by the offended party, any peace officer or other public officer charged with the enforcement of the law violated.",
    options: ["subpoena", "information", "complaint", "Writ"],
    answer: "complaint",
  },
  {
    question:
      "An act which would be an offense against persons or property if it was not for the inherent impossibility of its accomplishment.",
    options: [
      "compound crime",
      "impossible crime",
      "complex crime",
      "accidental crime",
    ],
    answer: "impossible crime",
  },
  {
    question: "Ignorance of the law excuses no one from compliance therewith.",
    options: [
      "ignorantia legis non excusat",
      "parents patriae",
      "res ipsa loquitur",
      "dura lex sed lex",
    ],
    answer: "ignorantia legis non excusat",
  },
  {
    question: "Infanticide is committed by killing a child not more than….",
    options: ["36 hours", "24 hours", "48 hours", "72 hours"],
    answer: "24 hours",
  },
  {
    question:
      "A question which arises in a case the resolution of which is the logical antecedent of the issue involved in said case and the cognizance of which pertains to another tribunal.",
    options: [
      "legal question",
      "juridical question",
      "prejudicial question",
      "judicial",
    ],
    answer: "prejudicial question",
  },
  {
    question:
      "Felony committed when a person is killed or wounded during the confusion attendant to a quarrel among several persons not organized into groups and the parties responsible cannot be ascertained.",
    options: [
      "alarm and scandal",
      "mysterious homicide",
      "death under exceptional circumstances",
      "tumultuous affray",
    ],
    answer: "tumultuous affray",
  },
  {
    question:
      "Refers to relational processes in society that have the effect of limiting or harming a group’s social status, social class, and social circle.",
    options: ["Equality", "Social Inequality", "Inequity", "Social rights"],
    answer: "Social Inequality",
  },
  {
    question:
      "Rights of everyone to form trade unions join the trade union of his choice.",
    options: [
      "Right of a person to form or join international trade union organization",
      "Subject only to rules of the organization concerned, for the promotion and protection of his economic and social interest.",
      "Both A and B",
      "None of the above",
    ],
    answer: "Both A and B",
  },
  {
    question:
      "An article of ICESCR that ensures the equality of men and women to the enjoyment of all economic, social, and cultural rights set forth in the present covenant.",
    options: ["Article 2", "Article 4", "Article 3", "Article 5"],
    answer: "Article 3",
  },
  {
    question:
      "This requirement imports the degree of proof necessary to convict an accused of the crime of treason consisting of the testimony of two witnesses to the same over act.",
    options: [
      "Dangerous tendency rule",
      "Two witness rules",
      "All of the foregoing",
      "None of the foregoing",
    ],
    answer: "Two witness rules",
  },
  {
    question: "Can a husband testify against the wife in an adultery case?",
    options: [
      "Yes, the privilege of marital communication rule is already abolished",
      "Yes, under the law she is a competent witness",
      "Yes, because crime charge is one committed by wife against the husband",
      "No",
    ],
    answer: "No",
  },
  {
    question:
      "Who are criminally liable, when having knowledge of the commission of the crime, without having principally participated therein, takes part subsequent to the commission, either in profiting by the effects of the crime or by concealing or destroying the body of the crime?",
    options: ["Witnesses", "Principals", "Accessories", "Accomplices"],
    answer: "Accessories",
  },
  {
    question:
      "What doctrine allows evidence obtained by the police officers in an illegal searched and seizures to be used against the accused?",
    options: [
      "Exclusionary doctrine",
      "Fruit of poisonous tree",
      "Miranda ruling",
      "Silver plate",
    ],
    answer: "Exclusionary doctrine",
  },
  {
    question:
      "It is defined as an accusation in writing charging a person with an offense subscribed by the fiscal and filed with the court.",
    options: ["Information", "Action", "Complaint", "Police blotter"],
    answer: "Information",
  },
  {
    question:
      "What crime is committed when A, driving a truck, ran over a girl crossing the street during a torrential rain and the girl died?",
    options: [
      "Homicide",
      "Murder",
      "Serious physical injuries",
      "Reckless imprudence resulting to homicide",
    ],
    answer: "Reckless imprudence resulting to homicide",
  },
  {
    question:
      "Maybe defined as the security given for the release of a person in custody of law, furnished by him or a bondsman, to guarantee his appearance before any court as required under the conditions herein specified.",
    options: ["Pardon", "Probation", "Bail", "Parole"],
    answer: "Bail",
  },
  {
    question:
      "The following are the requisites for the issuance of a search warrant EXCEPT:",
    options: [
      "It must be issued upon probable cause.",
      "The probable cause must be determined personally by the judge",
      "Particularly describing the place to be searched",
      "Particularly describing the person to be seized.",
    ],
    answer: "The probable cause must be determined personally by the judge",
  },
  {
    question:
      "It refers to a territorial unit where the power of the court is to be exercised.",
    options: ["Jurisdiction", "Venue", "Trial courts", "Territory"],
    answer: "Jurisdiction",
  },
  {
    question:
      "It refers to a territorial unit where the power of the court is to be exercised.",
    options: ["jurisdiction", "jurisprudence", "bench", "venue"],
    answer: "venue",
  },
  {
    question:
      "Which of the following is not covered by the Rules on Summary Procedure?",
    options: [
      "Violation of rental laws",
      "Violation of traffic laws",
      "The penalty is more than six months of imprisonment",
      "The penalty does not exceed six months imprisonment",
    ],
    answer: "The penalty is more than six months of imprisonment",
  },
  {
    question: "A person designated by the court to assist destitute litigants.",
    options: [
      "Counsel de officio",
      "Attorney on record",
      "Attorney at law",
      "Special Council",
    ],
    answer: "Counsel de officio",
  },
  {
    question:
      "The authority of the court to take cognizance of the case in the first instance.",
    options: [
      "Appellate Jurisdiction",
      "Original Jurisdiction",
      "General Jurisdiction",
      "Exclusive Jurisdiction",
    ],
    answer: "Original Jurisdiction",
  },
  {
    question:
      "It refers to family history or descent transmitted from one generation to another.",
    options: ["culture", "inheritance", "heritage", "pedigree"],
    answer: "heritage",
  },
  {
    question: "Factum probans means __.",
    options: [
      "preponderance of evidence",
      "ultimate fact",
      "evidentiary fact",
      "sufficiency of evidence",
    ],
    answer: "evidentiary fact",
  },
  {
    question:
      "Which of the following is the exemption to the hearsy rule made under the consciousness of an impending death?",
    options: [
      "Dead man statute",
      "Ante mortem statement",
      "Parol Evidence",
      "Suicide notes",
    ],
    answer: "Ante mortem statement",
  },
  {
    question:
      "A warrant of arrest was issued against Fred for the killing of his parents. When PO2 Tapang tried to arrest him, Fred gave him 1 million pesos to set him free. PO2 Tapang refrained in arresting Fred. What was the crime committed by PO2 Tapang?",
    options: [
      "Indirect Bribery",
      "Direct Bribery",
      "Corruption of Public Officials",
      "Qualified Bribery",
    ],
    answer: "Indirect Bribery",
  },
  {
    question:
      "Prof. Jose gave a failing grade to one of his students, Lito. When the two met the following day, Lito slapped Prof. Jose on the face. What was the crime committed by Lito?",
    options: [
      "Corruption of Public Officials",
      "Slight Physical Injuries",
      "Direct Assault",
      "Grave Coercion",
    ],
    answer: "Slight Physical Injuries",
  },
  {
    question:
      "Charlie and Lea had been married for more than 6 months. They live together with the children of Lea from her first husband. Charlie had sexual relation with Jane, the 14-year-old daughter of Lea. Jane loves Charlie very much. What was the crime committed by Charlie?",
    options: ["Simple Seduction", "Qualified Seduction", "Conse", "Rape"],
    answer: "Rape",
  },
  {
    question:
      "PO3 Bagsik entered the dwelling of Totoy against the latter’s will on suspicion that Bitoy keeps unlicensed firearms in his home. What was the crime committed by PO3 Bagsik?",
    options: [
      "Trespass to Dwelling",
      "Violation of Domicile",
      "Usurpation Of Authority",
      "Forcible Trespassing",
    ],
    answer: "Violation of Domicile",
  },
  {
    question:
      "The adjudication by the court that the accused is guilty or not guilty of the offense charged, and the imposition of the proper penalty.",
    options: ["trial", "Pre-trial", "Arraignment", "Judgment"],
    answer: "Judgment",
  },

  {
    question:
      "The process whereby the accused and the prosecutor in a criminal case work out a mutually satisfactory disposition on the case subject to court approval.",
    options: [
      "Arraignment",
      "plea bargaining",
      "preliminary investigation",
      "trial",
    ],
    answer: "plea bargaining",
  },
  {
    question:
      "At what time may the accused move to quash the complaint or information?",
    options: [
      "at any time before his arrest",
      "only after entering his plea",
      "any time before entering his plea",
      "Monday morning",
    ],
    answer: "any time before entering his plea",
  },
  {
    question:
      "If the accused refuse to plead, or make conditional plea of guilty, what shall be entered for him?",
    options: [
      "a plea of not guilty",
      "a plea of guilty",
      "a plea of mercy",
      "a plea of surrender",
    ],
    answer: "a plea of not guilty",
  },
  {
    question: "Deliberate planning of act before execution.",
    options: ["Treachery", "evident premeditation", "ignominy", "Cruelty"],
    answer: "evident premeditation",
  },
  {
    question:
      "The willful and corrupt assertion of falsehood under oath of affirmation, administered by authority of law on a material matter.",
    options: ["libel", "falsification", "perjury", "Slander"],
    answer: "perjury",
  },
  {
    question:
      "Felony committed by a public officer who agrees to commit an act in consideration of a gift and this act is connected with the discharge of his public duties.",
    options: [
      "qualified bribery",
      "direct bribery",
      "estafa",
      "indirect bribery",
    ],
    answer: "qualified bribery",
  },
  {
    question:
      "Infractions of mere rules of convenience designed to secure a more orderly regulation of the affairs of the society.",
    options: [
      "mala prohibita",
      "mala in se",
      "private crimes",
      "public crimes",
    ],
    answer: "mala prohibita",
  },
  {
    question:
      "Kind of executive clemency whereby the execution of penalty is suspended.",
    options: ["Pardon", "commutation", "amnesty", "Reprieve"],
    answer: "Reprieve",
  },
  {
    question:
      "The loss or forfeiture of the right of the government to execute the final sentence after the lapse of a certain time fixed by law.",
    options: [
      "prescription of crime",
      "prescription of prosecution",
      "prescription of judgement",
      "prescription of penalty",
    ],
    answer: "prescription of prosecution",
  },
  {
    question:
      "MAGDA, a prostitute, agreed to have sex with a customer for the amount of P1,000.00. While in the motel, the customer started kissing MAGDA. MAGDA noticed that the customer has bad breath. Eventually, she pulled away from the customer and refused to have sex with him. Angered by the refusal, the customer forced himself on MAGDA who was able to accomplish his carnal desires on the latter. What crime, if any, did the customer commit?",
    options: [
      "Rape",
      "Seduction",
      "Acts of lasciviousness",
      "No crime was committed",
    ],
    answer: "Rape",
  },
  {
    question: "Republic act no. 8353 is also known as:",
    options: [
      "Comprehensive dangerous drugs act of 2002",
      "Anti-torture law",
      "Anti-rape law of 1997",
      "None of these",
    ],
    answer: "Anti-rape law of 1997",
  },
  {
    question:
      "Berto was sentenced in the regional trial court. He appealed the case to the court of appeals. During the pendency of his appeal, Berto died. What will happen to his civil and criminal liability?",
    options: [
      "The civil and criminal liability is not extinguished.",
      "The civil and environmental liability is extinguished.",
      "The civil and criminal liability will be suspended.",
      "The civil and criminal liability is set aside.",
    ],
    answer: "The civil and criminal liability is extinguished.",
  },
  {
    question:
      "Amado was charged with homicide during the pendency of the case. Amado died. What will happen to the case filed against him?",
    options: [
      "The case will continue to be heard.",
      "The case will be suspended.",
      "The case will set aside.",
      "The case will be dismissed.",
    ],
    answer: "The case will be dismissed.",
  },
  {
    question:
      "It is not one of the grounds of extinction of criminal liability of the accused.",
    options: [
      "By voluntary surrender",
      "By service of sentence",
      "By absolute pardon",
      "By prescription of the crime",
    ],
    answer: "By absolute pardon",
  },
  {
    question:
      "The pecuniary liability of the convict is extinguished only when the death of the offender occurs.",
    options: [
      "After the final judgment",
      "Before the Final Judgment",
      "During the pendency of the case",
      "During the hearing of the case",
    ],
    answer: "After the final judgment",
  },
  {
    question:
      "As the personal penalties, criminal liability of the accused is totally extinguished upon his",
    options: ["Incarceration", "Conviction", "Death", "Confinement"],
    answer: "Death",
  },
  {
    question:
      "The penalty of ____________ shall be served in the municipal jail or in the house of the defendant under the surveillance of an officer of the law.",
    options: [
      "Arresto Mayor",
      "Arresto Menor",
      "Prision correccional",
      "Prision Mayor",
    ],
    answer: "Arresto Menor",
  },
  {
    question:
      "It is the disposition under which a defendant after conviction and sentence is released subject to conditions imposed by the court and to the supervision of a probation officer.",
    options: ["Parole", "Recognition", "Probation", "Pardon"],
    answer: "Probation",
  },
  {
    question:
      "During this lucid interval, an insane person acts with _________.",
    options: ["Emotions", "Anxiety", "Intelligence", "Depression"],
    answer: "Intelligence",
  },
  {
    question:
      "Those who, not being principals cooperate in the execution of the offense by previous or simultaneous acts.",
    options: ["Accomplices", "Suspects", "principal actors", "Accessories"],
    answer: "Accomplices",
  },

  //52-99
  {
    question: "Age of absolute irresponsibility in the commission of a crime.",
    options: [
      "15-18 years old",
      "18-70 years old",
      "9 years old and below",
      "between 9- and 15-years",
    ],
    answer: "9 years old and below",
  },
  {
    question:
      "An offense committed by a married woman through carnal knowledge with a man not her husband who knows her to be married, although the marriage can be later declared void.",
    options: ["concubinage", "bigamy", "adultery", "Immorality"],
    answer: "adultery",
  },
  {
    question:
      "The deprivation of a private person of the liberty of another person without legal grounds.",
    options: [
      "illegal detention",
      "arbitrary detention",
      "forcible abduction",
      "forcible detention",
    ],
    answer: "illegal detention",
  },
  {
    question:
      "The unauthorized act of a public officer who compels another person to change his residence.",
    options: [
      "violation of domicile",
      "arbitrary detention",
      "expulsion",
      "direct assault",
    ],
    answer: "expulsion",
  },
  {
    question:
      "These are persons having no apparent means of subsistence but have the physical ability to work and neglect to apply himself or herself to lawful calling.",
    options: ["Pimps", "prostitutes", "gang members", "Vagrants"],
    answer: "Vagrants",
  },
  {
    question:
      "Felony committed when a person compels another by means of force, violence, or intimidation to do something against his will, whether right or wrong.",
    options: [
      "grave threat",
      "grave coercion",
      "direct assault",
      "slander by deed",
    ],
    answer: "grave coercion",
  },
  {
    question:
      "The taking of another person’s personal property, with intent to gain, by means of force and intimidation.",
    options: ["qualified theft", "robbery", "theft", "malicious mischief"],
    answer: "robbery",
  },
  {
    question: "The Anti-Bouncing Check Law.",
    options: ["RA 6425", "RA 8353", "BP 22", "RA 6975"],
    answer: "BP 22",
  },
  {
    question: "Persons who take direct part in the execution of a crime.",
    options: ["Accomplices", "Accessories", "Instigators", "Principal"],
    answer: "Principal",
  },
  {
    question:
      "A method fixed by law for the apprehension and prosecution of persons alleged to have committed a crime, and or their punishment in case of conviction",
    options: [
      "Criminal Law",
      "Criminal Evidence",
      "Criminal Procedure",
      "Criminal Jurisprudence",
    ],
    answer: "Criminal Procedure",
  },
  {
    question:
      "These questions suggest to the witness the answers to which an examining party requires.",
    options: ["leading", "misleading", "stupid", "Hearsay"],
    answer: "leading",
  },
  {
    question: "A kind of evidence which cannot be rebutted or overcome.",
    options: ["Primary", "Best", "Secondary", "Conclusive"],
    answer: "Conclusive",
  },
  {
    question:
      "A person if within a period of 10 years from the date of his release or last conviction of the crime of serious or less serious physical injuries, robbery, theft, estafa or falsification, he is found guilty of any of the said crimes a third time or oftener.",
    options: [
      "Recidivist",
      "quasi-recidivist",
      "habitual delinquent",
      "hardened criminal",
    ],
    answer: "Recidivist",
  },
  {
    question:
      "The law hears before it condemns, proceeds upon inquiry, and render judgment after a fair trial.",
    options: [
      "ex post facto law",
      "equal protection of the law",
      "rule of law",
      "due process of law",
    ],
    answer: "due process of law",
  },
  {
    question:
      "One, who at the time of his trial for one crime shall have been previously convicted by final judgment of another crime embraced in the same title of the Revised Penal Code.",
    options: [
      "Recidivism",
      "habitual delinquency",
      "reiteracion",
      "quasi-Recidivism",
    ],
    answer: "habitual delinquency",
  },
  {
    question:
      "When the offender enjoys and delights in making his victim suffers slowly and gradually, causing him unnecessary physical pain in the consummation of the criminal act.",
    options: ["Ignominy", "cruelty", "treachery", "masochism"],
    answer: "cruelty",
  },
  {
    question:
      "Circumstances wherein the acts of the person are in accordance with the law, and hence, he incurs no criminal and civil liability.",
    options: ["exempting", "alternative", "justifying", "Aggravating"],
    answer: "justifying",
  },
  {
    question:
      "Circumstances wherein there is an absence in the agent of the crime any of all the conditions that would make an act voluntary and hence, though there is no criminal liability there is civil liability.",
    options: ["Exempting", "alternative", "justifying", "Aggravating"],
    answer: "Exempting",
  },
  {
    question:
      "Known in other countries as the body of principles, practices, usages, and rules of action which are not recognized in our country.",
    options: ["penal laws", "special laws", "common laws", "statutory laws"],
    answer: "common laws",
  },
  {
    question:
      "A person considered as _________ is exempt in all cases from criminal liability.",
    options: ["Insane", "Imbecile", "Feebleminded", "Epileptic"],
    answer: "Insane",
  },
  {
    question:
      "In defense of relatives, one of the relatives that can be defended are those relatives by consanguinity within the fourth civil degree, such as _____________.",
    options: [
      "Brothers and sisters",
      "Uncle and niece",
      "First Cousin",
      "Second cousin",
    ],
    answer: "Brothers and sisters",
  },
  {
    question:
      "A single out act constitute two or more grave or less grave felonies is a ____________ crime.",
    options: [
      "Grave offense",
      "Complex Crime",
      "Less grave offense",
      "Continuing Crime",
    ],
    answer: "Complex Crime",
  },
  {
    question:
      "When can confiscation of the proceeds or property or instruments of the crimes be ordered by the court.",
    options: [
      "When it submitted in evidence",
      "When it is not placed at the disposal of the court",
      "When it is owned by the victim",
      "When it is owned by the accused",
    ],
    answer: "When it is not placed at the disposal of the court",
  },
  {
    question:
      "The proceeds and instruments or tools of the crime shall be taken in favor of the __________.",
    options: ["Victim", "Accused", "Third party", "Government"],
    answer: "Government",
  },
  {
    question:
      "Every penalty imposed for the commission of a felony shall carry with it the ___________ of the proceeds of the crime and the instruments or tools with which it was committed.",
    options: ["Destruction", "Auction", "Forfeiture", "Removal"],
    answer: "Forfeiture",
  },
  {
    question: "What is the accessory penalty of Destierro.",
    options: [
      "Civil interdiction for life",
      "Suspension from public office, profession or calling",
      "Suspension of the right to suffrage",
      "No accessory penalty",
    ],
    answer: "Civil interdiction for life",
  },
  {
    question:
      "What is the accessory penalty of reclusion perpetua and reclusion temporal.",
    options: [
      "Civil interdiction for life",
      "Suspension of the right to hold office",
      "Suspension of the right of suffrage",
      "No accessory penalty",
    ],
    answer: "Civil interdiction for life",
  },
  {
    question:
      "If the property of the accused is not sufficient for the payment of all the pecuniary liabilities, which will be given the priority to be paid?",
    options: [
      "The cost of the proceedings",
      "The fine",
      "The indemnification of the consequential damages",
      "The reparation of the damaged cause",
    ],
    answer: "The cost of the proceedings",
  },
  {
    question:
      "The right of everyone to the opportunity to gain his living by work which he freely chooses or accepts and will take appropriate steps to safeguard his right.",
    options: [
      "Right to work",
      "Right to wages",
      "Right to economy",
      "Right to union",
    ],
    answer: "Right to work",
  },
  {
    question:
      "Consists of 5 core human rights treaties of the UN that function to advance the fundamentals freedoms and to protect the basic human rights of all the people.",
    options: [
      "Human Rights education",
      "Human Rights",
      "Bill of Rights",
      "International Bill of Rights",
    ],
    answer: "Human Rights",
  },
  {
    question:
      "Is a list of the most important rights to the citizens of the country.",
    options: [
      "Bill of Rights",
      "Human Rights",
      "Human Rights Education",
      "international Bill of Rights",
    ],
    answer: "Bill of Rights",
  },
  {
    question:
      "Aims to build an understanding and appreciation for human rights through learning about rights and learning through rights.",
    options: [
      "Human Rights",
      "Human Rights education",
      "United Nations",
      "Human Rights",
    ],
    answer: "Human Rights education",
  },
  {
    question:
      "The unlawful destruction or the bringing forth prematurely, of human fetus before the natural time of birth which results in death.",
    options: ["abortion", "infanticide", "murder", "Parricide"],
    answer: "abortion",
  },
  {
    question:
      "All persons who can perceive and perceiving, can make known their perception to others.",
    options: ["Suspects", "witnesses", "victims", "Informers"],
    answer: "witnesses",
  },
  {
    question:
      "A form of evidence supplied by written instruments or derived from conventional symbols, such as letters, by which ideas are represented on material substances.",
    options: [
      "documentary evidence",
      "testimonial evidence",
      "material evidence",
      "real evidence",
    ],
    answer: "documentary evidence",
  },
  {
    question:
      "It is that which, standing alone, unexplained or uncontradicted is sufficient to maintain the proposition affirmed.",
    options: [
      "secondary evidence",
      "prima facie evidence",
      "corroborative evidence",
      "best evidence",
    ],
    answer: "prima facie evidence",
  },
  {
    question: "is evidence of the same kind and to the same state of facts.",
    options: [
      "secondary evidence",
      "prima facie evidence",
      "corroborative evidence",
      "best evidence",
    ],
    answer: "corroborative evidence",
  },
  {
    question:
      "It is an inquiry or proceeding for the purpose of determining whether there is sufficient ground to engender a well founded belief that an offense has been committed and the offender is probably guilty thereof and should be held for trial.",
    options: [
      "pre-trial",
      "arraignment",
      "preliminary investigation",
      "plea bargaining",
    ],
    answer: "preliminary investigation",
  },
  {
    question:
      "Berto, with evident premeditation and treachery killed his father. What was the crime committed?",
    options: ["Murder", "Parricide", "Homicide", "Qualified Homicide"],
    answer: "Parricide",
  },
  {
    question:
      "It is the rule followed by the Philippines whenever a crime is committed inside a Philippine ship or airship while in a foreign territory.",
    options: ["French Rule", "English Rule", "Spanish Rule", "General Rule"],
    answer: "French Rule",
  },
  {
    question:
      "The offender performs all acts of execution, that would produce the felony as a consequence, but the felony was not produced, by reason of causes independent of the will of the perpetrator are the requisites of:",
    options: [
      "Attempted felony",
      "Consummated felony",
      "Frustrated felony",
      "Impossible crime",
    ],
    answer: "Frustrated felony",
  },
  {
    question:
      "It is the felony committed when a person takes away a minor, over 12 but under 18 years of age, with her consent, after solicitation or cajolery from the offender, committed with lewd design.",
    options: [
      "Forcible abduction",
      "Forcible seduction",
      "Consented abduction",
      "Qualified seduction",
    ],
    answer: "Forcible seduction",
  },
  {
    question:
      "Rule which requires the highest grade of evidence obtainable to prove a disputed fact is the original of a document.",
    options: [
      "Parole Evidence Rule",
      "Original of a document",
      "Best Evidence Rule",
      "Secondary Evidence",
    ],
    answer: "Best Evidence Rule",
  },
  {
    question:
      "It is a crime committed when a married woman is taken away against her will with lewd design.",
    options: [
      "Forcible abduction",
      "Forcible seduction",
      "Consented abduction",
      "Qualified seduction",
    ],
    answer: "Forcible abduction",
  },
  {
    question:
      "It refers to the performance of an act that ought not to be done.",
    options: ["Nonfeasance", "Malfeasance", "Misfeasance", "Unfeasance"],
    answer: "Nonfeasance",
  },
  {
    question:
      "When a person is lawfully arrested without a warrant of arrest involving an offense, which requires a preliminary investigation, the complaint or information may be filed without need of such investigation, provided an _______ has been conducted in accordance with existing law or procedure.",
    options: [
      "Preliminary investigation",
      "Inquest",
      "Preliminary examination",
      "Fact finding investigation",
    ],
    answer: "Inquest",
  },
  {
    question:
      "The law that prescribes certain rights of a person arrested, detained or under custodial investigation and the guidelines, procedure, and responsibilities of the arresting, detaining, and investigating officer is",
    options: ["B.P. 129, as amended", "R.A 8294", "R.A 7691", "R.A. 7438"],
    answer: "R.A. 7438",
  },
  {
    question: "The following statements are false, EXCEPT",
    options: ["B.P. 129, as amended", "R.A. 8294", "R.A 7691", "R.A. 7438"],
    answer: "R.A. 7438",
  },
];
// Replace this with your auth system's user ID
const userId = "user_abc123";
const examName = "Criminal Law";
const setName = "set3";

const CriminalLawSet3: React.FC = () => {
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

export default CriminalLawSet3;
