import { Ionicons } from "@expo/vector-icons";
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
      "It refers to a territorial unit where the power of the court is to be exercised.",
    options: ["Jurisdiction", "Venue", "Trial courts", "Territory"],
    answer: "Jurisdiction",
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
    answer: "Particularly describing the person to be seized.",
  },
  {
    question:
      "Maybe defined as the security given for the release of a person in custody of law...",
    options: ["Pardon", "Probation", "Bail", "Parole"],
    answer: "Bail",
  },
  {
    question:
      "What crime is committed when A, driving a truck, ran over a girl crossing the street during torrential rain...",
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
      "It is defined as an accusation in writing charging a person with an offense...",
    options: ["Information", "Action", "Complaint", "Police blotter"],
    answer: "Information",
  },
  {
    question:
      "What doctrine allows evidence obtained by the police officers in an illegal searched and seizures...",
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
      "Who are criminally liable, when having knowledge of the commission of the crime, without having principally participated therein...",
    options: ["Witnesses", "Principals", "Accessories", "Accomplices"],
    answer: "Accessories",
  },
  {
    question: "Can a husband testify against the wife in an adultery case?",
    options: [
      "Yes, the privilege of marital communication rule is already abolished",
      "Yes, under the law she is a competent witness",
      "Yes, because crime charge is one committed by wife against, the husband",
      "No",
    ],
    answer:
      "Yes, the privilege of marital communication rule is already abolished",
  },
  {
    question:
      "This requirement imports the degree of proof necessary to convict an accused of the crime of treason...",
    options: [
      "Dangerous tendency rule",
      "Two witness rules",
      "All of the foregoing",
      "None of the foregoing",
    ],
    answer: "Two witness rules",
  },
  {
    question: "The following statements are false, EXCEPT",
    options: ["B.P. 129, as amended", "R.A 8294", "R.A 7691", "R.A. 7438"],
    answer: "R.A 7691",
  },
  {
    question:
      "The law that prescribes certain rights of a person arrested, detained or under custodial investigation...",
    options: ["B.P. 129, as amended", "R.A 8294", "R.A 7691", "R.A. 7438"],
    answer: "B.P. 129, as amended",
  },
  {
    question:
      "When a person is lawfully arrested without a warrant of arrest involving an offense...",
    options: [
      "Preliminary investigation",
      "Inquest",
      "Preliminary examination",
      "Fact finding investigation.",
    ],
    answer: "Preliminary investigation",
  },
  {
    question:
      "It refers to the performance of an act that ought not to be done.",
    options: ["Nonfeasance", "Malfeasance", "Misfeasance", "Unfeasance"],
    answer: "Nonfeasance",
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
      "It is the felony committed when a person takes away a minor, over 12 but under 18 years of age, with her consent...",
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
      "The offender performs all acts of execution, that would produce the felony as a consequence...",
    options: [
      "Attempted felony",
      "Consummated felony",
      "Frustrated felony",
      "Impossible crime",
    ],
    answer: "Attempted felony",
  },
  {
    question:
      "It is the rule followed by the Philippines whenever a crime is committed inside a Philippine ship or airship while in a foreign territory.",
    options: ["French Rule", "English Rule", "Spanish Rule", "General Rule"],
    answer: "French Rule",
  },
  {
    question:
      "Berto, with evident premeditation and treachery killed his father. What was the crime committed?",
    options: ["Murder", "Parricide", "Homicide", "Qualified Homicide"],
    answer: "Parricide",
  },
  {
    question:
      "PO3 Bagsik entered the dwelling of Totoy against the latter's will...",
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
      "Charlie and Lea had been married for more than 6 months. They live together with the children of Lea...",
    options: ["Simple Seduction", "Qualified Seduction", "Conse", "Rape"],
    answer: "Qualified Seduction",
  },
  {
    question: "Prof. Jose gave a failing grade to one of his students, Lito...",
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
      "A warrant of arrest was issued against Fred for the killing of his parents...",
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
    question: "Factum probans means __.",
    options: [
      "preponderance of evidence",
      "ultimate fact",
      "evidentiary fact",
      "sufficiency of evidence",
    ],
    answer: "preponderance of evidence",
  },
  {
    question:
      "It refers to family history or descent transmitted from one generation to another.",
    options: ["culture", "inheritance", "heritage", "pedigree"],
    answer: "pedigree",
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
      "It refers to a territorial unit where the power of the court is to be exercised.",
    options: ["jurisdiction", "jurisprudence", "bench", "venue"],
    answer: "jurisdiction",
  },
  {
    question: "The Anti-Bouncing Check Law.",
    options: ["RA 6425", "RA 8353", "BP.22", "RA 6975"],
    answer: "RA 6425",
  },
  {
    question:
      "The taking of another person's personal property, with intent to gain, by means of force and intimidation.",
    options: ["qualified theft", "robbery", "theft", "malicious mischief"],
    answer: "robbery",
  },
  {
    question:
      "Felony committed when a person compels another by means of force, violence, or intimidation to do something against his will.",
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
      "These are persons having no apparent means of subsistence but have the physical ability to work and neglect to apply himself or herself to lawful calling.",
    options: ["Pimps", "prostitutes", "gang members", "Vagrants"],
    answer: "Vagrants",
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
      "An offense committed by a married woman through carnal knowledge with a man not her husband who knows her to be married.",
    options: ["concubinage", "bigamy", "adultery", "Immorality"],
    answer: "adultery",
  },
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
      "Those who, not being principals cooperate in the execution of the offense by previous or simultaneous acts.",
    options: ["Accomplices", "Suspects", "principal actors", "Accessories"],
    answer: "Accomplices",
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
      "A kind of executive clemency whereby the execution of penalty is suspended.",
    options: ["Pardon", "commutation", "amnesty", "Reprieve"],
    answer: "Reprieve",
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
      "The willful and corrupt assertion of falsehood under oath of affirmation, administered by authority of law on a material matter.",
    options: ["libel", "falsification", "perjury", "Slander"],
    answer: "perjury",
  },
  {
    question: "Deliberate planning of act before execution.",
    options: ["Treachery", "evident premeditation", "ignominy", "Cruelty"],
    answer: "evident premeditation",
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
      "The adjudication by the court that the accused is guilty or not guilty of the offense charged, and the imposition of the proper penalty.",
    options: ["trial", "Pre-trial", "Arraignment", "Judgment"],
    answer: "Judgment",
  },
  {
    question:
      "It is an inquiry or proceeding for the purpose of determining whether there is sufficient ground to engender a well founded belief...",
    options: [
      "pre-trial",
      "arraignment",
      "preliminary investigation",
      "plea bargaining",
    ],
    answer: "preliminary investigation",
  },
  {
    question: "It is evidence of the same kind and to the same state of facts.",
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
    question:
      "A form of evidence supplied by written instruments or derived from conventional symbols...",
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
      "All persons who can perceive and perceiving, can make known their perception to others.",
    options: ["Suspects", "witnesses", "victims", "Informers"],
    answer: "witnesses",
  },
  {
    question:
      "The unlawful destruction or the bringing forth prematurely, of human fetus before the natural time of birth which results in death.",
    options: ["abortion", "infanticide", "murder", "Parricide"],
    answer: "abortion",
  },
  {
    question:
      "Aims to build an understanding and appreciation for human rights through learning about rights and learning through rights.",
    options: [
      "Human Rights",
      "Human Right education",
      "United Nations",
      "Human Rights",
    ],
    answer: "Human Right education",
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
      "Consists of 5 core human rights treaties of the UN that function to advance the fundamental freedoms...",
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
      "The right of everyone to the opportunity to gain his living by work which he freely chooses or accepts...",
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
      "An article of ICESCR that ensures the equality of men and women...",
    options: ["Article 2", "Article 4", "Article 3", "Article 5"],
    answer: "Article 2",
  },
  {
    question:
      "Rights of everyone to form trade unions join the trade union of his choice.",
    options: [
      "Right of a person to form or join international trade union organization",
      "Subject only to rules of the organization concerned...",
      "Both A and B.",
      "None of the above.",
    ],
    answer: "Both A and B.",
  },
  {
    question:
      "Refers to relational processes in society that have the effect of limiting or harming a group's social status...",
    options: ["Equality", "Social Inequality", "Inequity", "Social rights"],
    answer: "Social Inequality",
  },
  {
    question:
      "Felony committed when a person is killed or wounded during the confusion attendant to a quarrel...",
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
      "A question which arises in a case the resolution of which is the logical antecedent of the issue involved...",
    options: [
      "legal question",
      "juridical question",
      "prejudicial question",
      "judicial",
    ],
    answer: "prejudicial question",
  },
  {
    question: "Infanticide is committed by killing a child not more than….",
    options: ["36 hours", "24 hours", "48 hours", "72 hours"],
    answer: "24 hours",
  },
  {
    question: "Ignorance of the law excuses no one from compliance therewith.",
    options: [
      "ignorantia legis non excusat",
      "parens patriae",
      "res ipsa loquitur",
      "dura lex sed lex",
    ],
    answer: "ignorantia legis non excusat",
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
    question:
      "A sworn written statement charging a person with an offense, subscribed by the offended party...",
    options: ["subpoena", "information", "complaint", "Writ"],
    answer: "information",
  },
  {
    question:
      "This right of the accused is founded on the principle of justice and is intended not to protect the guilty but to prevent...",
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
      "Known in other countries as the body of principles, practices, usages, and rules of action which are not recognized in our country.",
    options: ["penal laws", "special laws", "common laws", "statutory laws"],
    answer: "common laws",
  },
  {
    question:
      "Circumstances wherein there is an absence in the agent of the crime any of all the conditions that would make an act voluntary...",
    options: ["Exempting", "alternative", "justifying", "Aggravating"],
    answer: "Exempting",
  },
  {
    question:
      "Circumstances wherein the acts of the person are in accordance with the law, and hence, he incurs no criminal and civil liability.",
    options: ["exempting", "alternative", "justifying", "Aggravating"],
    answer: "justifying",
  },
  {
    question:
      "When the offender enjoys and delights in making his victim suffers slowly and gradually, causing him unnecessary physical pain...",
    options: ["Ignominy", "cruelty", "treachery", "masochism"],
    answer: "cruelty",
  },
  {
    question:
      "One, who at the time of his trial for one crime shall have been previously convicted by final judgment of another crime...",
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
      "A person if within a period of 10 years from the date of his release or last conviction of the crime...",
    options: [
      "Recidivist",
      "quasi-recidivist",
      "habitual delinquent",
      "hardened criminal",
    ],
    answer: "Recidivist",
  },
  {
    question: "A kind of evidence which cannot be rebutted or overcome.",
    options: ["Primary", "Best", "Secondary", "Conclusive"],
    answer: "Conclusive",
  },
  {
    question:
      "These questions suggest to the witness the answers to which an examining party requires.",
    options: ["leading", "misleading", "stupid", "Hearsay"],
    answer: "leading",
  },
  {
    question:
      "A method fixed by law for the apprehension and prosecution of persons alleged to have committed a crime...",
    options: [
      "Criminal Law",
      "Criminal Evidence",
      "Criminal Procedure",
      "Criminal Jurisprudence",
    ],
    answer: "Criminal Procedure",
  },
  {
    question: "Persons who take direct part in the execution of a crime.",
    options: ["Accomplices", "Accessories", "Instigators", "Principal"],
    answer: "Principal",
  },
  {
    question:
      "If the property of the accused is not sufficient for the payment of all the pecuniary liabilities, which will be given priority?",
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
    question: "What is the accessory penalty of Destierro.",
    options: [
      "Civil interdiction for life",
      "Suspension from public office, profession or calling",
      "Suspension of the right to suffrage",
      "No accessory penalty",
    ],
    answer: "Suspension from public office, profession or calling",
  },
  {
    question:
      "Every penalty imposed for the commission of a felony shall carry with it the ___________ of the proceeds of the crime...",
    options: ["Destruction", "Auction", "Forfeiture", "Removal"],
    answer: "Forfeiture",
  },
  {
    question:
      "The proceeds and instruments or tools of the crime shall be taken in favor of the __________.",
    options: ["Victim", "Third party", "Accused", "Government"],
    answer: "Government",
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
      "In defense of relatives, one of the relatives that can be defended are those relatives by consanguinity within the fourth civil degree...",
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
      "A person considered as _________ is exempt in all cases from criminal liability.",
    options: ["Insane", "Feebleminded", "Imbecile", "Epileptic"],
    answer: "Insane",
  },
  {
    question:
      "During this lucid interval, an insane person acts with _________.",
    options: ["Emotions", "Anxiety", "Intelligence", "Depression"],
    answer: "Intelligence",
  },
  {
    question:
      "It is the disposition under which a defendant after conviction and sentence is released subject to conditions imposed by the court...",
    options: ["Parole", "Recognition", "Probation", "Pardon"],
    answer: "Probation",
  },
  {
    question:
      "The penalty of ____________ shall be served in the municipal jail or in the house of the defendant under the surveillance of an officer of the law.",
    options: [
      "Arresto Mayor",
      "Prision correccional",
      "Arresto Menor",
      "Prision Mayor",
    ],
    answer: "Arresto Menor",
  },
  {
    question:
      "As the personal penalties, criminal liability of the accused is totally extinguished upon his",
    options: ["Incarceration", "Conviction", "Death", "Confinement"],
    answer: "Death",
  },
  {
    question:
      "The pecuniary liability of the convict is extinguished only when the death of the offender occurs",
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
      "It is not one of the grounds of extinction of criminal liability of the accused.",
    options: [
      "By voluntary surrender",
      "By service of sentence",
      "By absolute pardon",
      "By prescription of the crime",
    ],
    answer: "By service of sentence",
  },
  {
    question:
      "Amado was charged with homicide. During the pendency of the case Amado died, what will happen to the Case filed against him?",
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
      "Berto was sentenced in the regional trial court. He appealed the case to the court of appeals. During the pendency of his appeal, Berto died...",
    options: [
      "The civil and criminal liability is not extinguished",
      "The civil and environmental liability is extinguished",
      "The civil and criminal liability will be suspended",
      "The civil and criminal liability is set aside",
    ],
    answer: "The civil and criminal liability is set aside",
  },
  {
    question:
      "MAGDA, a prostitute, agreed to have sex with a customer for the amount of P1,000.00. Customer forced himself on MAGDA...",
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
];

// Replace this with your auth system's user ID
const userId = "user_abc123";
const examName = "Criminal Law";
const setName = "set1";

const QuestionnaireSet1: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answeredQuestions, setAnsweredQuestions] = useState<{
    [key: number]: { answer: string; isCorrect: boolean };
  }>({});

  useEffect(() => {
    if (!completed) {
      const q = questions[currentQuestion];
      Speech.stop();
      Speech.speak(q.question);

      // Restore selected answer if this question was already answered
      if (answeredQuestions[currentQuestion]) {
        setSelectedOption(answeredQuestions[currentQuestion].answer);
      } else {
        setSelectedOption(null);
      }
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
    // If this question is already answered, don't allow changes
    if (answeredQuestions[currentQuestion]) {
      return;
    }

    const q = questions[currentQuestion];
    const isCorrect = option === q.answer;

    setSelectedOption(option);

    // Update answered questions
    setAnsweredQuestions((prev) => ({
      ...prev,
      [currentQuestion]: { answer: option, isCorrect },
    }));

    // Recalculate score based on all answered questions
    const newScore = Object.values({
      ...answeredQuestions,
      [currentQuestion]: { answer: option, isCorrect },
    }).filter((item) => item.isCorrect).length;

    setScore(newScore);
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      Speech.stop();
    }
  };

  const handleNext = () => {
    if (!selectedOption) {
      // Show alert or visual feedback that an option must be selected
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      Speech.stop();
    }
  };

  const handleFinish = () => {
    if (!selectedOption) {
      // Show alert or visual feedback that an option must be selected
      return;
    }

    saveScoreToFirebase(score);
    setCompleted(true);
  };

  const restartQuiz = async () => {
    await saveScoreToFirebase(0);
    setScore(0);
    setCurrentQuestion(0);
    setCompleted(false);
    setSelectedOption(null);
    setAnsweredQuestions({});
  };

  if (completed) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <View className="flex-1 bg-gradient-to-b from-white to-slate-50 p-6">
        {/* Header */}
        <View className="px-5 pt-6 pb-4 bg-white border-b border-slate-200">
          <View className="flex-row justify-between items-center mb-3">
            <View>
              <Text className="text-3xl font-black text-red-700">
                Quiz Complete!
              </Text>
              <Text className="text-red-500">Criminal Law Review</Text>
            </View>
            <View className="w-12 h-12 rounded-full bg-indigo-100 items-center justify-center">
              <Ionicons name="trophy" size={24} color="#4f46e5" />
            </View>
          </View>
        </View>

        {/* Main Content */}
        <View className="flex-1 justify-center items-center">
          <View className="items-center mb-8">
            {/* Score Circle */}
            <View className="relative mb-8">
              <View className="w-48 h-48 rounded-full bg-gradient-to-br from-indigo-100 to-emerald-100 justify-center items-center shadow-lg">
                <Text className="text-5xl font-black text-red-700">
                  {score}
                </Text>
                <Text className="text-lg text-slate-500 mt-2">
                  out of {questions.length}
                </Text>
              </View>
              <View className="absolute -top-2 -right-2 w-16 h-16 rounded-full bg-emerald-500 justify-center items-center shadow-lg">
                <Text className="text-white font-bold text-lg">
                  {percentage}%
                </Text>
              </View>
            </View>

            {/* Performance Text */}
            <Text className="text-2xl font-bold text-slate-800 mb-2">
              {percentage >= 80
                ? "Excellent Work!"
                : percentage >= 60
                  ? "Good Job!"
                  : "Keep Practicing!"}
            </Text>
            <Text className="text-slate-500 text-center px-8 mb-8">
              {percentage >= 80
                ? "You've mastered most of the material!"
                : percentage >= 60
                  ? "You're making good progress!"
                  : "Review the questions and try again!"}
            </Text>

            {/* Stats Grid */}
            <View className="flex-row justify-between w-full max-w-md mb-8">
              <View className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 items-center flex-1 mx-1">
                <Text className="text-indigo-700 text-2xl font-bold">
                  {score}
                </Text>
                <Text className="text-slate-500 text-sm">Correct</Text>
              </View>
              <View className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 items-center flex-1 mx-1">
                <Text className="text-rose-600 text-2xl font-bold">
                  {questions.length - score}
                </Text>
                <Text className="text-slate-500 text-sm">Incorrect</Text>
              </View>
              <View className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 items-center flex-1 mx-1">
                <Text className="text-amber-600 text-2xl font-bold">
                  {questions.length}
                </Text>
                <Text className="text-slate-500 text-sm">Total</Text>
              </View>
            </View>

            {/* Restart Button */}
            <TouchableOpacity
              className="bg-gradient-to-r from-indigo-600 to-indigo-500 py-4 px-8 rounded-xl shadow-lg active:scale-95 transition-transform w-full max-w-md"
              onPress={restartQuiz}
              activeOpacity={0.8}
            >
              <View className="flex-row items-center justify-center">
                <Ionicons name="refresh" size={20} color="white" />
                <Text className="text-white text-lg font-semibold text-center ml-2">
                  Restart Quiz
                </Text>
              </View>
              <Text className="text-white/80 text-sm text-center mt-1">
                Try again to improve your score
              </Text>
            </TouchableOpacity>

            {/* Review Button */}
            <TouchableOpacity
              className="bg-white border-2 border-slate-200 py-3 px-8 rounded-xl shadow-sm mt-4 w-full max-w-md"
              onPress={() => {
                setCurrentQuestion(0);
                setCompleted(false);
                setSelectedOption(null);
              }}
              activeOpacity={0.7}
            >
              <View className="flex-row items-center justify-center">
                <Ionicons name="eye" size={18} color="#64748b" />
                <Text className="text-slate-600 font-medium text-center ml-2">
                  Review Questions
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  const q = questions[currentQuestion];
  const isCorrect = selectedOption === q.answer;
  const showFeedback = selectedOption !== null;
  const isLastQuestion = currentQuestion === questions.length - 1;
  const isOptionSelected = selectedOption !== null;
  const isQuestionAnswered = answeredQuestions[currentQuestion] !== undefined;

  return (
    <View className="flex-1 bg-gradient-to-b from-white to-slate-50">
      {/* Header */}
      <View className="px-5 pt-10 pb-4 bg-red-500 border-b border-slate-200">
        <View className="flex-row justify-between items-center mb-3">
          <View>
            <Text className="text-2xl font-black text-white font-serif">
              Criminal Law Review
            </Text>
            <Text className="text-white text-md font-serif">
              Multiple Choice Quiz
            </Text>
          </View>
          <View className="w-12 h-12 rounded-full bg-red-100 items-center justify-center">
            <Ionicons name="scale" size={24} color="red" />
          </View>
        </View>

        {/* Progress Bar */}
        <View className="mt-4">
          <View className="flex-row justify-between mb-2">
            <Text className="text-white font-serif font-medium">
              Question {currentQuestion + 1} of {questions.length}
            </Text>
            <Text className="text-white font-bold text-lg">{score} pts</Text>
          </View>
          <View className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <View
              className="h-full bg-gradient-to-r from-red-500 to-orange-400 rounded-full"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </View>
        </View>
      </View>

      {/* Question Card */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20 }}
      >
        <View className="bg-gradient-to-br from-red-50 to-white border-2 border-red-100 p-6 rounded-2xl shadow-sm mb-8">
          <View className="flex-row items-center mb-4">
            <View className="w-10 h-10 rounded-full bg-red-100  items-center justify-center mr-3">
              <Text className="text-slate-700 font-bold font-serif">
                {currentQuestion + 1}
              </Text>
            </View>
            <Text className="text-slate-700 font-serif font-medium">
              Multiple Choice
            </Text>
          </View>

          <Text className="text-xl text-slate-800 font-serif font-semibold leading-7 mb-6">
            {q.question}
          </Text>

          <View className="flex-row items-center">
            <TouchableOpacity
              className="p-3 rounded-full bg-red-100"
              onPress={() => {
                Speech.stop();
                Speech.speak(q.question);
              }}
            >
              <Ionicons name="volume-high" size={20} color="black" />
            </TouchableOpacity>
            <Text className="text-slate-500 font-serif text-sm ml-3">
              Tap to repeat question
            </Text>
          </View>
        </View>

        {/* Options */}
        <View className="space-y-3 mb-8">
          {q.options.map((opt, index) => {
            const letter = String.fromCharCode(65 + index);
            const isSelected = selectedOption === opt;
            const isAnswer = opt === q.answer;
            const showCorrect = showFeedback && isAnswer;
            const showIncorrect = showFeedback && isSelected && !isAnswer;
            const isDisabled = isQuestionAnswered; // Disable options if question is already answered

            return (
              <TouchableOpacity
                key={opt}
                className={`bg-white border-2 py-4 px-5 rounded-xl shadow-sm transition-all ${
                  isSelected
                    ? showCorrect
                      ? "border-emerald-500 bg-emerald-50"
                      : showIncorrect
                        ? "border-rose-500 bg-rose-50"
                        : "border-indigo-300 bg-indigo-50"
                    : "border-slate-200"
                } ${!isDisabled ? "active:scale-[0.98]" : ""}`}
                onPress={() => handleAnswer(opt)}
                activeOpacity={isDisabled ? 1 : 0.7}
                disabled={isDisabled}
              >
                <View className="flex-row items-center">
                  <View
                    className={`w-10 h-10 rounded-full items-center justify-center mr-4 ${
                      isSelected
                        ? showCorrect
                          ? "bg-emerald-100"
                          : showIncorrect
                            ? "bg-rose-100"
                            : "bg-indigo-100"
                        : isDisabled
                          ? "bg-slate-100 opacity-50"
                          : "bg-slate-100"
                    }`}
                  >
                    <Text
                      className={`font-bold ${
                        isSelected
                          ? showCorrect
                            ? "text-emerald-700"
                            : showIncorrect
                              ? "text-rose-700"
                              : "text-red-700"
                          : isDisabled
                            ? "text-slate-400"
                            : "text-slate-600"
                      }`}
                    >
                      {letter}
                    </Text>
                  </View>
                  <Text
                    className={`text-lg font-medium flex-1 ${
                      isSelected
                        ? showCorrect
                          ? "text-emerald-800"
                          : showIncorrect
                            ? "text-rose-800"
                            : "text-red-800"
                        : isDisabled
                          ? "text-slate-400"
                          : "text-slate-800"
                    }`}
                  >
                    {opt}
                  </Text>

                  {showFeedback && (
                    <View className="ml-2">
                      {showCorrect && (
                        <Ionicons
                          name="checkmark-circle"
                          size={24}
                          color="#10b981"
                        />
                      )}
                      {showIncorrect && (
                        <Ionicons
                          name="close-circle"
                          size={24}
                          color="#ef4444"
                        />
                      )}
                      {isAnswer && !isSelected && (
                        <Ionicons
                          name="checkmark-circle-outline"
                          size={24}
                          color="#94a3b8"
                        />
                      )}
                    </View>
                  )}

                  {isDisabled && !isSelected && (
                    <View className="ml-2">
                      <Ionicons name="lock-closed" size={20} color="#94a3b8" />
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Question Status Message */}
        {isQuestionAnswered ? (
          <View className="bg-blue-50 border border-blue-200 p-4 rounded-xl mb-4">
            <View className="flex-row items-center">
              <Ionicons name="lock-closed" size={24} color="#3b82f6" />
              <Text className="text-blue-800 font-medium ml-2">
                Question {currentQuestion + 1} is locked
              </Text>
            </View>
            <Text className="text-blue-700 mt-1">
              You have already answered this question and cannot change your
              answer.
            </Text>
            <View className="mt-2 p-2 bg-white rounded-lg border border-blue-100">
              <Text className="text-blue-900 font-medium">
                Your answer: <Text className="font-bold">{selectedOption}</Text>
              </Text>
              <Text className="text-blue-900 font-medium mt-1">
                Status:{" "}
                <Text
                  className={`font-bold ${
                    isCorrect ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {isCorrect ? "Correct" : "Incorrect"}
                </Text>
              </Text>
            </View>
          </View>
        ) : !isOptionSelected ? (
          <View className="bg-amber-50 border border-amber-200 p-4 rounded-xl mb-4">
            <View className="flex-row items-center">
              <Ionicons name="alert-circle" size={24} color="#f59e0b" />
              <Text className="text-amber-800 font-medium ml-2">
                Please select an answer to continue
              </Text>
            </View>
          </View>
        ) : null}

        {/* Navigation Buttons */}
        <View className="flex-row justify-between space-x-3 mb-8">
          {/* Previous Button */}
          <TouchableOpacity
            className={`flex-1 py-4 rounded-xl shadow-lg ${
              currentQuestion > 0
                ? "bg-gradient-to-r from-slate-600 to-slate-500 active:scale-95"
                : "bg-slate-300"
            } transition-transform`}
            onPress={handlePrevious}
            activeOpacity={0.8}
            disabled={currentQuestion === 0}
          >
            <View className="flex-row items-center justify-center">
              <Ionicons
                name="arrow-back"
                size={20}
                color={currentQuestion > 0 ? "white" : "#94a3b8"}
              />
              <Text
                className={`text-lg font-semibold ml-2 ${
                  currentQuestion > 0 ? "text-white" : "text-slate-500"
                }`}
              >
                Previous
              </Text>
            </View>
            {currentQuestion > 0 && (
              <Text className="text-white/80 text-sm text-center mt-1">
                Question {currentQuestion}
              </Text>
            )}
          </TouchableOpacity>

          {/* Next/Finish Button */}
          {isLastQuestion ? (
            <TouchableOpacity
              className={`flex-1 py-4 rounded-xl shadow-lg transition-transform ${
                isOptionSelected
                  ? "bg-gradient-to-r from-green-600 to-emerald-500 active:scale-95"
                  : "bg-slate-300"
              }`}
              onPress={handleFinish}
              activeOpacity={0.8}
              disabled={!isOptionSelected}
            >
              <View className="flex-row items-center justify-center">
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={isOptionSelected ? "white" : "#94a3b8"}
                />
                <Text
                  className={`text-lg font-semibold ml-2 ${
                    isOptionSelected ? "text-white" : "text-slate-500"
                  }`}
                >
                  Finish
                </Text>
              </View>
              <Text
                className={`text-sm text-center mt-1 ${
                  isOptionSelected ? "text-white/80" : "text-slate-400"
                }`}
              >
                View Results
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              className={`flex-1 py-4 rounded-xl shadow-lg transition-transform ${
                isOptionSelected
                  ? "bg-gradient-to-r from-red-500 to-orange-400 active:scale-95"
                  : "bg-slate-300"
              }`}
              onPress={handleNext}
              activeOpacity={0.8}
              disabled={!isOptionSelected}
            >
              <View className="flex-row items-center justify-center">
                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color={isOptionSelected ? "white" : "#94a3b8"}
                />
                <Text
                  className={`text-lg font-semibold ml-2 ${
                    isOptionSelected ? "text-white" : "text-slate-500"
                  }`}
                >
                  Next
                </Text>
              </View>
              <Text
                className={`text-sm text-center mt-1 ${
                  isOptionSelected ? "text-white/80" : "text-slate-400"
                }`}
              >
                Question {currentQuestion + 2}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Answer Feedback */}
        {showFeedback && (
          <View
            className={`p-4 rounded-xl mb-6 ${
              isCorrect
                ? "bg-emerald-50 border border-emerald-200"
                : "bg-rose-50 border border-rose-200"
            }`}
          >
            <View className="flex-row items-center mb-2">
              {isCorrect ? (
                <>
                  <Ionicons name="checkmark-circle" size={24} color="#10b981" />
                  <Text className="text-emerald-800 font-bold text-lg ml-2">
                    Correct!
                  </Text>
                </>
              ) : (
                <>
                  <Ionicons name="close-circle" size={24} color="#ef4444" />
                  <Text className="text-rose-800 font-bold text-lg ml-2">
                    Incorrect
                  </Text>
                </>
              )}
            </View>
            <Text
              className={`text-lg font-medium ${
                isCorrect ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              Correct answer: {q.answer}
            </Text>
            <Text className="text-slate-600 mt-2">
              {isCorrect
                ? "Great job! You selected the right answer."
                : "Remember this for next time!"}
            </Text>
            {isQuestionAnswered && (
              <View className="mt-3 p-2 bg-white rounded-lg border border-slate-200">
                <Text className="text-slate-700 font-medium">
                  This answer is locked and cannot be changed.
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Stats Footer */}
        <View className="flex-row justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200 mt-6">
          <View className="items-center flex-1">
            <Text className="text-2xl font-bold text-emerald-700 font-serif">
              {score}
            </Text>
            <Text className="text-slate-500 text-sm font-serif">
              Current Score
            </Text>
          </View>
          <View className="h-12 w-px bg-slate-200" />
          <View className="items-center flex-1">
            <Text className="text-2xl font-bold text-slate-700 font-serif">
              {questions.length - currentQuestion - 1}
            </Text>
            <Text className="text-slate-500 text-sm font-serif">Remaining</Text>
          </View>
          <View className="h-12 w-px bg-slate-200" />
          <View className="items-center flex-1">
            <Text className="text-2xl font-bold text-slate-700 font-serif">
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
            </Text>
            <Text className="text-slate-500 text-sm font-serif">Progress</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default QuestionnaireSet1;
