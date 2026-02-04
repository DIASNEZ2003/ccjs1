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
    question: "Republic Act No. 8353 is also known as:",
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
      "Berto was sentenced in the RTC and died during his appeal. What happens to his civil and criminal liability?",
    options: [
      "The civil and criminal liability is not extinguished",
      "The civil and environmental liability is extinguished",
      "The civil and criminal liability will be suspended",
      "The civil and criminal liability is set aside",
    ],
    answer: "The civil and criminal liability is not extinguished",
  },
  {
    question:
      "Amado was charged with homicide but died during the pendency of the case. What will happen to the case filed against him?",
    options: [
      "The case will continue to be heard",
      "The case will be suspended",
      "The case will set aside",
      "The case will be dismissed",
    ],
    answer: "The case will be dismissed",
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
    answer: "By voluntary surrender",
  },
  {
    question:
      "The pecuniary liability of the convict is extinguished only when the death of the offender occurs:",
    options: [
      "After the final judgment",
      "Before the final judgment",
      "During the pendency of the case",
      "During the hearing of the case",
    ],
    answer: "After the final judgment",
  },
  {
    question:
      "As personal penalties, criminal liability of the accused is totally extinguished upon his:",
    options: ["Incarceration", "Conviction", "Death", "Confinement"],
    answer: "Death",
  },
  {
    question:
      "The penalty of __________ shall be served in the municipal jail or in the house of the defendant under the surveillance of an officer of the law.",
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
      "It is the disposition under which a defendant after conviction is released subject to conditions imposed by the court and supervision of a probation officer.",
    options: ["Parole", "Recognition", "Probation", "Pardon"],
    answer: "Probation",
  },
  {
    question: "During a lucid interval, an insane person acts with _________.",
    options: ["Emotions", "Anxiety", "Intelligence", "Depression"],
    answer: "Intelligence",
  },
  {
    question:
      "A person considered as _________ is exempt in all cases from criminal liability.",
    options: ["Insane", "Imbecile", "Feebleminded", "Epileptic"],
    answer: "Insane",
  },
  {
    question:
      "In defense of relatives, which relatives by consanguinity within the fourth civil degree can be defended?",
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
      "A single act constituting two or more grave or less grave felonies is called a ____________ crime.",
    options: [
      "Grave offense",
      "Complex crime",
      "Less grave offense",
      "Continuing Crime",
    ],
    answer: "Complex crime",
  },
  {
    question:
      "When can confiscation of the proceeds or property of crimes be ordered by the court?",
    options: [
      "When it is submitted in evidence",
      "When it is not placed at the disposal of the court",
      "When it is owned by the victim",
      "When it is owned by the accused",
    ],
    answer: "When it is not placed at the disposal of the court",
  },
  {
    question:
      "The proceeds and instruments of the crime shall be taken in favor of the __________.",
    options: ["Victim", "Accused", "Third party", "Government"],
    answer: "Victim",
  },
  {
    question:
      "Every penalty imposed for the commission of a felony shall carry with it the __________ of the proceeds of the crime and instruments used.",
    options: ["Destruction", "Forfeiture", "Auction", "Removal"],
    answer: "Forfeiture",
  },
  {
    question: "What is the accessory penalty of Destierro?",
    options: [
      "Civil interdiction for life",
      "Suspension from public office",
      "Suspension of the right to suffrage",
      "No accessory penalty",
    ],
    answer: "Suspension of the right to suffrage",
  },
  {
    question:
      "What is the accessory penalty of reclusion perpetua and reclusion temporal?",
    options: [
      "Civil interdiction for life",
      "Suspension from the right to hold office",
      "Suspension of the right of suffrage",
      "No accessory penalty",
    ],
    answer: "Civil interdiction for life",
  },
  {
    question:
      "If the property of the accused is not sufficient for the payment of pecuniary liabilities, which has priority?",
    options: [
      "The cost of the proceedings",
      "The fine",
      "Indemnification of consequential damages",
      "Reparation of the damage caused",
    ],
    answer: "The cost of the proceedings",
  },
  {
    question:
      "Persons who take direct part in the execution of a crime are called:",
    options: ["Accomplices", "Accessories", "Instigators", "Principal"],
    answer: "Principal",
  },
  {
    question:
      "A method fixed by law for the apprehension and prosecution of persons alleged to have committed a crime, and their punishment in case of conviction is called:",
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
    question:
      "A kind of evidence which cannot be rebutted or overcome is called:",
    options: ["Primary", "Best", "Secondary", "Conclusive"],
    answer: "Conclusive",
  },
  {
    question:
      "A person who, within a period of 10 years from his release or last conviction for certain crimes, commits the same crime a third time is a:",
    options: [
      "Recidivist",
      "Quasi-recidivist",
      "Habitual delinquent",
      "Hardened criminal",
    ],
    answer: "Habitual delinquent",
  },
  {
    question:
      "The law hears before it condemns, proceeds upon inquiry, and renders judgment after a fair trial is called:",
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
      "One who at the time of trial for one crime has been previously convicted of another crime in the same title of the Revised Penal Code is guilty of:",
    options: [
      "Recidivism",
      "Habitual delinquency",
      "Reiteracion",
      "Quasi-Recidivism",
    ],
    answer: "Recidivism",
  },
  {
    question:
      "When the offender enjoys and delights in making his victim suffer slowly and gradually, causing unnecessary physical pain, it is called:",
    options: ["Ignominy", "Cruelty", "Treachery", "Masochism"],
    answer: "Cruelty",
  },
  {
    question:
      "Circumstances wherein the acts of the person are in accordance with the law, incurring no criminal or civil liability are called:",
    options: ["Exempting", "Alternative", "Justifying", "Aggravating"],
    answer: "Justifying",
  },
  {
    question:
      "Circumstances wherein there is an absence in the agent of the crime of all conditions making an act voluntary, hence no criminal liability but civil liability exists:",
    options: ["Exempting", "Alternative", "Justifying", "Aggravating"],
    answer: "Exempting",
  },
  {
    question:
      "Known in other countries as the body of principles, practices, usages, and rules of action not recognized in our country is:",
    options: ["Penal laws", "Special laws", "Common laws", "Statutory laws"],
    answer: "Common laws",
  },
  {
    question:
      "This right of the accused, founded on the principle of justice, is intended to prevent conviction of an innocent person:",
    options: [
      "Right to due process of law",
      "Presumption of innocence",
      "Right to remain silent",
      "Right against self-incrimination",
    ],
    answer: "Presumption of innocence",
  },
  {
    question:
      "A sworn written statement charging a person with an offense, subscribed by the offended party or officer is called:",
    options: ["Subpoena", "Information", "Complaint", "Writ"],
    answer: "Information",
  },
  {
    question:
      "An act which would be an offense against persons or property if not for the inherent impossibility of accomplishment is:",
    options: [
      "Compound crime",
      "Impossible crime",
      "Complex crime",
      "Accidental crime",
    ],
    answer: "Impossible crime",
  },
  {
    question:
      "Ignorance of the law excuses no one from compliance; this is known as:",
    options: [
      "Ignorantia legis non excusat",
      "Parens patriae",
      "Res ipsa loquitur",
      "Dura lex sed lex",
    ],
    answer: "Ignorantia legis non excusat",
  },
  {
    question: "Infanticide is committed by killing a child not more than:",
    options: ["36 hours", "24 hours", "48 hours", "72 hours"],
    answer: "36 hours",
  },
  {
    question:
      "A question which arises in a case, the resolution of which is the logical antecedent of the issue involved, cognizable by another tribunal is called:",
    options: [
      "Legal question",
      "Juridical question",
      "Prejudicial question",
      "Judicial question",
    ],
    answer: "Prejudicial question",
  },
  {
    question:
      "Felony committed when a person is killed or wounded during a quarrel among several persons not organized into groups is called:",
    options: [
      "Alarm and scandal",
      "Mysterious homicide",
      "Death under exceptional circumstances",
      "Tumultuous affray",
    ],
    answer: "Tumultuous affray",
  },
  {
    question:
      "Refers to relational processes in society limiting or harming a group’s social status or class:",
    options: ["Equality", "Social Inequality", "Inequity", "Social rights"],
    answer: "Social Inequality",
  },
  {
    question:
      "Rights of everyone to form trade unions and join the trade union of choice:",
    options: [
      "Right to form or join international trade union",
      "Subject only to rules of the organization concerned",
      "Both A and B",
      "None of the above",
    ],
    answer: "Both A and B",
  },
  {
    question:
      "Article of ICESCR ensuring equality of men and women to all economic, social, and cultural rights:",
    options: ["Article 2", "Article 3", "Article 4", "Article 5"],
    answer: "Article 3",
  },
  {
    question:
      "The right of everyone to gain a living by work freely chosen and safeguard it is:",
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
      "Consists of 5 core human rights treaties of the UN protecting basic human rights:",
    options: [
      "Human Rights education",
      "Human Rights",
      "Bill of Rights",
      "International Bill of Rights",
    ],
    answer: "Human Rights",
  },
  {
    question: "A list of the most important rights to citizens of the country:",
    options: [
      "Bill of Rights",
      "Human Rights",
      "Human Rights Education",
      "International Bill of Rights",
    ],
    answer: "Bill of Rights",
  },
  {
    question:
      "Aims to build understanding and appreciation for human rights through learning about rights and learning through rights:",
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
      "The unlawful destruction or premature bringing forth of a human fetus before birth resulting in death is called:",
    options: ["Abortion", "Infanticide", "Murder", "Parricide"],
    answer: "Abortion",
  },
  {
    question:
      "All persons who can perceive and make known their perception to others are called:",
    options: ["Suspects", "Witnesses", "Victims", "Informers"],
    answer: "Witnesses",
  },
  {
    question:
      "A form of evidence supplied by written instruments or conventional symbols representing ideas is called:",
    options: [
      "Documentary evidence",
      "Testimonial evidence",
      "Material evidence",
      "Real evidence",
    ],
    answer: "Documentary evidence",
  },
  {
    question:
      "It is that which standing alone, unexplained or uncontradicted is sufficient to maintain the proposition affirmed:",
    options: [
      "Secondary evidence",
      "Prima facie evidence",
      "Corroborative evidence",
      "Best evidence",
    ],
    answer: "Prima facie evidence",
  },
  {
    question:
      "Evidence of the same kind and to the same state of facts is called:",
    options: [
      "Secondary evidence",
      "Prima facie evidence",
      "Corroborative evidence",
      "Best evidence",
    ],
    answer: "Corroborative evidence",
  },
  {
    question:
      "An inquiry or proceeding to determine if there is sufficient ground to believe an offense has been committed is called:",
    options: [
      "Pre-trial",
      "Arraignment",
      "Preliminary investigation",
      "Plea bargaining",
    ],
    answer: "Preliminary investigation",
  },
  {
    question:
      "The adjudication by the court that the accused is guilty or not guilty of the offense charged and imposition of penalty is called:",
    options: ["Trial", "Pre-trial", "Arraignment", "Judgment"],
    answer: "Judgment",
  },
  {
    question:
      "Process whereby the accused and prosecutor work out mutually satisfactory disposition subject to court approval:",
    options: [
      "Arraignment",
      "Plea bargaining",
      "Preliminary investigation",
      "Trial",
    ],
    answer: "Plea bargaining",
  },
  {
    question:
      "At what time may the accused move to quash the complaint or information?",
    options: [
      "At any time before arrest",
      "Only after entering plea",
      "Any time before entering plea",
      "Monday morning",
    ],
    answer: "Any time before entering plea",
  },
  {
    question: "If the accused refuses to plead, what shall be entered for him?",
    options: [
      "A plea of not guilty",
      "A plea of guilty",
      "A plea of mercy",
      "A plea of surrender",
    ],
    answer: "A plea of not guilty",
  },
  {
    question: "Deliberate planning of act before execution is called:",
    options: ["Treachery", "Evident premeditation", "Ignominy", "Cruelty"],
    answer: "Evident premeditation",
  },
  {
    question:
      "The willful and corrupt assertion of falsehood under oath is called:",
    options: ["Libel", "Falsification", "Perjury", "Slander"],
    answer: "Perjury",
  },
  {
    question:
      "Felony committed by a public officer who agrees to commit an act in consideration of a gift connected with public duties:",
    options: [
      "Qualified bribery",
      "Direct bribery",
      "Estafa",
      "Indirect bribery",
    ],
    answer: "Qualified bribery",
  },
  {
    question:
      "Infractions of mere rules of convenience designed for orderly regulation of society are called:",
    options: [
      "Mala prohibita",
      "Mala in se",
      "Private crimes",
      "Public crimes",
    ],
    answer: "Mala prohibita",
  },
  {
    question:
      "Kind of executive clemency whereby execution of penalty is suspended:",
    options: ["Pardon", "Commutation", "Amnesty", "Reprieve"],
    answer: "Reprieve",
  },
  {
    question:
      "The loss or forfeiture of the right of the government to execute the final sentence after a certain time is called:",
    options: [
      "Prescription of crime",
      "Prescription of prosecution",
      "Prescription of judgement",
      "Prescription of penalty",
    ],
    answer: "Prescription of prosecution",
  },
  {
    question:
      "Those who, not being principals, cooperate in execution of the offense by previous or simultaneous acts are called:",
    options: ["Accomplices", "Suspects", "Principal actors", "Accessories"],
    answer: "Accomplices",
  },
  {
    question:
      "Age of absolute irresponsibility in the commission of a crime is:",
    options: [
      "15–18 years old",
      "18–70 years old",
      "9 years old and below",
      "Between 9–15 years",
    ],
    answer: "9 years old and below",
  },
  {
    question:
      "An offense committed by a married woman through carnal knowledge with a man not her husband is called:",
    options: ["Concubinage", "Bigamy", "Adultery", "Immorality"],
    answer: "Adultery",
  },
  {
    question:
      "The deprivation of a private person of the liberty of another without legal grounds is:",
    options: [
      "Illegal detention",
      "Arbitrary detention",
      "Forcible abduction",
      "Forcible detention",
    ],
    answer: "Illegal detention",
  },
  {
    question:
      "The unauthorized act of a public officer who compels another person to change residence is:",
    options: [
      "Violation of domicile",
      "Arbitrary detention",
      "Expulsion",
      "Direct assault",
    ],
    answer: "Expulsion",
  },
  {
    question:
      "Persons having no apparent means of subsistence but physically able to work and neglect lawful work are called:",
    options: ["Pimps", "Prostitutes", "Gang members", "Vagrants"],
    answer: "Vagrants",
  },
  {
    question:
      "Felony committed when a person compels another by force, violence, or intimidation is:",
    options: [
      "Grave threat",
      "Grave coercion",
      "Direct assault",
      "Slander by deed",
    ],
    answer: "Grave coercion",
  },
  {
    question:
      "The taking of another person’s property with intent to gain by force or intimidation is called:",
    options: ["Qualified theft", "Robbery", "Theft", "Malicious mischief"],
    answer: "Robbery",
  },
  {
    question: "The Anti-Bouncing Check Law is:",
    options: ["RA 6425", "RA 8353", "BP 22", "RA 6975"],
    answer: "BP 22",
  },
  {
    question:
      "Territorial unit where the power of the court is exercised is called:",
    options: ["Jurisdiction", "Jurisprudence", "Bench", "Venue"],
    answer: "Jurisdiction",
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
    question:
      "A person designated by the court to assist destitute litigants is called:",
    options: [
      "Counsel de officio",
      "Attorney on record",
      "Attorney at law",
      "Special Counsel",
    ],
    answer: "Counsel de officio",
  },
  {
    question:
      "The authority of the court to take cognizance of a case in the first instance is called:",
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
      "Family history or descent transmitted from one generation to another is called:",
    options: ["Culture", "Inheritance", "Heritage", "Pedigree"],
    answer: "Heritage",
  },
  {
    question: "Factum probans means __.",
    options: [
      "Preponderance of evidence",
      "Ultimate fact",
      "Evidentiary fact",
      "Sufficiency of evidence",
    ],
    answer: "Evidentiary fact",
  },
  {
    question:
      "Which of the following is an exemption to the hearsay rule under consciousness of impending death?",
    options: [
      "Dead man statute",
      "Parol Evidence",
      "Ante mortem statement",
      "Suicide notes",
    ],
    answer: "Ante mortem statement",
  },
  {
    question:
      "A warrant of arrest was issued against Fred. PO2 Tapang refrained from arresting him after taking 1 million pesos. What was the crime committed by PO2 Tapang?",
    options: [
      "Indirect Bribery",
      "Direct Bribery",
      "Corruption of Public Officials",
      "Qualified Bribery",
    ],
    answer: "Direct Bribery",
  },
  {
    question:
      "Prof. Jose gave a failing grade to Lito. Lito slapped Prof. Jose. What was the crime committed by Lito?",
    options: [
      "Corruption of Public Officials",
      "Slight Physical Injuries",
      "Direct Assault",
      "Grave Coercion",
    ],
    answer: "Direct Assault",
  },
  {
    question:
      "Charlie had sexual relation with Jane, 14-year-old daughter of Lea. What was the crime committed by Charlie?",
    options: ["Simple Seduction", "Qualified Seduction", "Conse", "Rape"],
    answer: "Rape",
  },
  {
    question:
      "PO3 Bagsik entered Totoy's dwelling against his will. What was the crime committed?",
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
      "Berto, with evident premeditation and treachery killed his father. What was the crime committed?",
    options: ["Murder", "Parricide", "Homicide", "Qualified Homicide"],
    answer: "Parricide",
  },
  {
    question:
      "Rule followed by the Philippines whenever a crime is committed inside a Philippine ship or airship in foreign territory is:",
    options: ["French Rule", "Spanish Rule", "English Rule", "General Rule"],
    answer: "French Rule",
  },
  {
    question:
      "The offender performs all acts of execution but the felony is not produced due to causes independent of his will. This is called:",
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
      "Felony committed when a minor 12–18 is taken with her consent after solicitation and lewd design is called:",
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
      "Rule requiring the highest grade of evidence obtainable to prove a disputed fact is the original of a document is:",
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
      "Crime committed when a married woman is taken away against her will with lewd design is:",
    options: [
      "Forcible abduction",
      "Forcible seduction",
      "Consented abduction",
      "Qualified seduction",
    ],
    answer: "Forcible abduction",
  },
  {
    question: "Performance of an act that ought not to be done is called:",
    options: ["Nonfeasance", "Malfeasance", "Misfeasance", "Unfeasance"],
    answer: "Nonfeasance",
  },
  {
    question:
      "When a person is lawfully arrested without a warrant involving an offense requiring preliminary investigation, the complaint may be filed if an _______ has been conducted.",
    options: [
      "Preliminary investigation",
      "Preliminary examination",
      "Inquest",
      "Fact finding investigation",
    ],
    answer: "Inquest",
  },
  {
    question:
      "The law prescribing rights of arrested, detained or under custodial investigation and procedures is:",
    options: ["B.P. 129, as amended", "R.A. 8294", "R.A. 7691", "R.A. 7438"],
    answer: "R.A. 7438",
  },
  {
    question: "The following statements are false, EXCEPT:",
    options: ["B.P. 129, as amended", "R.A. 8294", "R.A. 7691", "R.A. 7438"],
    answer: "R.A. 7438",
  },
  {
    question:
      "This requirement imports the degree of proof necessary to convict of treason requiring testimony of two witnesses to the same overt act:",
    options: [
      "Dangerous tendency rule",
      "Two witness rule",
      "All of the foregoing",
      "None of the foregoing",
    ],
    answer: "Two witness rule",
  },
  {
    question: "Can a husband testify against the wife in an adultery case?",
    options: [
      "Yes, privilege of marital communication rule abolished",
      "Yes, under law she is a competent witness",
      "Yes, because crime charged by wife against husband",
      "No",
    ],
    answer: "No",
  },
  {
    question:
      "Who are criminally liable if, knowing the commission of a crime, they take part afterward in profiting or concealing the crime?",
    options: ["Witnesses", "Principals", "Accessories", "Accomplices"],
    answer: "Accessories",
  },
  {
    question:
      "Doctrine allowing evidence obtained by illegal searches and seizures to be used against the accused is:",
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
      "Defined as an accusation in writing charging a person with an offense subscribed by the fiscal and filed with the court:",
    options: ["Information", "Action", "Complaint", "Police blotter"],
    answer: "Information",
  },
  {
    question:
      "Crime committed when A, driving a truck, ran over a girl crossing the street and she died is:",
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
      "Security given for release of a person in custody to guarantee appearance in court is called:",
    options: ["Pardon", "Probation", "Bail", "Parole"],
    answer: "Bail",
  },
  {
    question: "Requisites for issuance of a search warrant EXCEPT:",
    options: [
      "Issued upon probable cause",
      "Probable cause determined personally by judge",
      "Particularly describing place to be searched",
      "Particularly describing person to be seized",
    ],
    answer: "Probable cause determined personally by judge",
  },
  {
    question:
      "Territorial unit where the power of the court is exercised is called:",
    options: ["Jurisdiction", "Venue", "Trial courts", "Territory"],
    answer: "Jurisdiction",
  },
];
// Replace this with your auth system's user ID
const userId = "user_abc123";
const examName = "Criminal Law";
const setName = "set2";

const CriminalLawSet2: React.FC = () => {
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

export default CriminalLawSet2;
