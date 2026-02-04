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
    question: "A probationer is allowed to do the following EXCEPT.",
    options: [
      "Stay away from bad associates.",
      "Make periodic report.",
      "Work regularly to support his family.",
      "Go and play in a gambling den",
    ],
    answer: "Go and play in a gambling den",
  },
  {
    question:
      "A judicial action or legal disposition that allows the offender to remain in the community subject to the conditions imposed by the court.",
    options: [
      "Reprieve Probation",
      "Commutation",
      "Probation",
      "Good Conduct Time Allowance",
    ],
    answer: "Probation",
  },
  {
    question:
      "Which agency performs the evaluation of prisoner’s fitness and qualifications for the grant of Pardon or parole?",
    options: [
      "Board of Pardon and Parole",
      "National Police Commission",
      "Department of Social Welfare and Development",
      "National Bureau of Investigation",
    ],
    answer: "Board of Pardon and Parole",
  },
  {
    question:
      "The judge’s bases of the grant of probation relies on the report of,",
    options: [
      "Prosecutor",
      "Probation officer",
      "Police officer",
      "Social worker",
    ],
    answer: "Probation officer",
  },
  {
    question:
      "What document is issued to a parolee when the maximum period of his prison term has expired?",
    options: [
      "Certificate of final discharge",
      "Certificate of prison term completion",
      "Certificate of final release and discharge",
      "Certificate of final release",
    ],
    answer: "Certificate of final release and discharge",
  },
  {
    question:
      "Billy the kid was 17 years old when he was convicted for the crime of theft. Can he apply for probation under the Adult Probation System?",
    options: [
      "No, because his crime is theft.",
      "No, because he is only 17 years old.",
      "No, because he is entitled for parole.",
      "No, because he is convicted of a crime.",
    ],
    answer: "No, because he is only 17 years old",
  },
  {
    question: "What is referred to as hustling inside the prison?",
    options: [
      "Reporting illegal activities",
      "Doing prison assignment",
      "Using prohibited drugs",
      "Selling illegal commodities",
    ],
    answer: "Selling illegal commodities",
  },
  {
    question:
      "What institution conducts training program for uniformed personnel of the Bureau of Jail Management and Penology?",
    options: [
      "PNP training center",
      "Jail management training institute",
      "Fire service training institute",
      "PNP academy",
    ],
    answer: "Jail management training institute",
  },
  {
    question:
      "Maria Clara was required to provide financial remuneration for the losses incurred by the victim. What is this type of sentence?",
    options: ["Fine", "Retribution", "Payment", "Restitution"],
    answer: "Restitution",
  },
  {
    question:
      "Which of the following organizations donated the Half-way House inside the compound of the Bureau of Corrections?",
    options: [
      "Office of the President",
      "United Nations Security Council",
      "Philippine Charity Sweepstakes Office",
      "Asia Crime Foundation",
    ],
    answer: "Asia Crime Foundation",
  },
  {
    question:
      "Detention prisoners who are awaiting judgment or trial of their case are under the supervision and control of,___",
    options: [
      "Bureau of Corrections",
      "Provincial jails",
      "Davao penal colony",
      "Bureau of Jail Management and Penology",
    ],
    answer: "Bureau of Jail Management and Penology",
  },
  {
    question:
      "A minimum and maximum amount of time to be served in prison is referred to as",
    options: [
      "A determinate sentence",
      "A corporal punishment",
      "A Indeterminate sentence",
      "A capital punishment",
    ],
    answer: "A Indeterminate sentence",
  },
  {
    question:
      "Who advocated the principle that the basis of all social actions must be the utilitarian conception of the greatest happiness for the greatest number?",
    options: ["John Howard", "Cesare Becaria", "Jeremy Bentham", "George Vold"],
    answer: "Jeremy Bentham",
  },
  {
    question:
      "An arrangement where prisoner goes out of the institution to attend educational classes.",
    options: [
      "Vocational program",
      "Study release",
      "Work furlough",
      "Guidance counseling",
    ],
    answer: "Study release",
  },
  {
    question:
      "Who said that “criminal acts are signs of distress, signals of failures, the spasm of struggles and convulsions of a sub marginal human being trying to make it in the complex society with inadequate equipment and preparation”?",
    options: [
      "John Howard",
      "Jeremy Bentham",
      "James Wilson",
      "Karl Menninger",
    ],
    answer: "Karl Menninger",
  },
  {
    question:
      "Changing criminals through non-punitive means is referred to as,",
    options: ["Restitution", "Retribution", "Reformation", "Institutional"],
    answer: "Reformation",
  },
  {
    question:
      "Who among the following prisoners is a national prisoner?\n1. One who is sentenced to maximum term of imprisonment of more than 3 years or a fine of more than 5,000.\n2. One sentenced to serve 2 or more prison sentences in the aggregate exceeding the period of 3 years.\n3. Regardless of the length of sentence, one sentenced for violation of Custom Law or other laws within the jurisdiction of the Bureau of Customs\n4. Regardless of the length of sentence, one sentenced for violation of Immigration Laws and Election Laws.",
    options: ["1, 2, and 3", "2, 3, and 4", "1, 3, and 4", "All of the listed"],
    answer: "All of the listed",
  },
  {
    question:
      "This theory in criminology states that criminals are totally responsible for their behaviors and the stress is more on the effect of their felonious act than upon the criminal himself.",
    options: [
      "Biological theory",
      "Positivist theory",
      "Classical theory",
      "None of the above",
    ],
    answer: "Classical theory",
  },
  {
    question:
      "What is the action of the court in case a probationer violated his probation conditions?",
    options: [
      "Court directs probationer to re apply for probation.",
      "Court orders the continuation of the probation.",
      "Court releases the probationer to the community.",
      "Court revokes probation and probationer goes back to prison.",
    ],
    answer: "Court revokes probation and probationer goes back to prison",
  },
  {
    question: "Who introduced the Silent System in 1831 at the Auburn Prison?",
    options: ["John Howard", "Jeremy Bentham", "Elam Lynds", "James Wilson"],
    answer: "Elam Lynds",
  },
  {
    question: "Forced is used only by correctional institutions to,",
    options: [
      "Exact respect",
      "Show physical strength and power.",
      "Enforce discipline.",
      "Perform assignments.",
    ],
    answer: "Enforce discipline",
  },
  {
    question:
      "The Supreme Court automatically reviews the cases of criminals convicted and meted out the penalty of,",
    options: [
      "12 years 6 months and 1 day",
      "Life imprisonment",
      "Death",
      "6 years, 1 month and 1 day",
    ],
    answer: "Death",
  },
  {
    question: "Presidential Decree No. 968 established the ________ system.",
    options: [
      "Adult probation",
      "Juvenile Justice",
      "Family Welfare",
      "Civilian Police",
    ],
    answer: "Adult probation",
  },
  {
    question:
      "Which of the following is an open correctional institution known to be the best and “prison without walls”?",
    options: [
      "Davao penal colony",
      "Sablayan penal colony",
      "Iwahig penal colony",
      "San Ramon prison and penal farm",
    ],
    answer: "Iwahig penal colony",
  },
  {
    question:
      "A prison system which includes confinement of prisoners in single cells at night and congregate work in shops during the day.",
    options: [
      "Pennsylvania system",
      "Auburn system",
      "Elmira reformatory",
      "Irish system",
    ],
    answer: "Auburn system",
  },
  {
    question:
      "He has the supervisory powers over all provincial and city jails but his powers are limited in the sense that they are advisory and recommendatory only.",
    options: [
      "Secretary of Justice",
      "Warden",
      "Chief Justice",
      "Director of prison",
    ],
    answer: "Director of prison",
  },
  {
    question:
      "Granted by the Chief Executive without any conditions attached which serves to wipe away the guilt of pardonee and makes him innocent as if he has not committed a crime.",
    options: ["Pardon", "Conditional Pardon", "Absolute Pardon", "Parole"],
    answer: "Absolute Pardon",
  },
  {
    question: "Firs Juvenile Delinquency Law in the Philippines.",
    options: [
      "Commonwealth Act No. 3203",
      "Republic Act No. 7610",
      "Presidential Decree No. 603",
      "Republic Act No. 9344",
    ],
    answer: "Presidential Decree No. 603",
  },
  {
    question:
      "It is an order issued by the court to a correctional facility indicating the basis for the confinement of a prisoner.",
    options: ["Mittimus", "Carpeta", "Commitment Order", "Arrest Report"],
    answer: "Commitment Order",
  },
  {
    question:
      "Preliminary form filed up by the petitioner within 72 hours after the release of his probation order.",
    options: [
      "Arrest and Booking Report",
      "Work Sheet",
      "Release form.",
      "None of the above",
    ],
    answer: "Work Sheet",
  },
  {
    question:
      "If two (2) inmates are arguing each other of some lost of their items in cell, refer them to the ____________________.",
    options: [
      "Warden",
      "Classification board",
      "Investigation and disciplinary board",
      "Never mind them.",
    ],
    answer: "Investigation and disciplinary board",
  },
  {
    question: "When was the Bilibid prison established?",
    options: ["1845", "1846", "1847", "1848"],
    answer: "1847",
  },
  {
    question:
      "It is extended to a group/class of persons generally exercised by the Chief Executive with the concurrence of Congress.",
    options: ["Pardon", "Parole", "Commutation of sentence", "Amnesty"],
    answer: "Amnesty",
  },
  {
    question:
      "An executive clemency given for the temporary stay of the execution of sentence.",
    options: ["Amnesty", "Commutation of sentence", "Reprieve", "Pardon"],
    answer: "Reprieve",
  },
  {
    question:
      "An executive clemency intended to reduce the degree of penalty inflicted upon the convict, or by decreasing the length of his imprisonment.",
    options: ["Amnesty", "Commutation of sentence", "Reprieve", "Pardon"],
    answer: "Commutation of sentence",
  },
  {
    question:
      "A privilege granted to a prisoner that shall entitle him to a deduction of his term of imprisonment for his good behavior.",
    options: [
      "Amnesty",
      "Commutation of sentence",
      "Reprieve",
      "Good Conduct Time Allowance",
    ],
    answer: "Good Conduct Time Allowance",
  },
  {
    question:
      "A school of criminology which maintain the doctrine of psychological hedonism or freewill.",
    options: [
      "Classical School",
      "Neo-classical school",
      "Positivist school",
      "None of these",
    ],
    answer: "Classical School",
  },
  {
    question: "Also known as the Juvenile and Youth Welfare Code.",
    options: ["BP 603", "RA 9344", "PD 603", "RA 603"],
    answer: "PD 603",
  },
  {
    question:
      "Before taking out the prisoner to jail, he will be pre-release to _________________.",
    options: [
      "Diagnostic and Reception Center",
      "Classification board",
      "Reception",
      "Disciplinary board",
    ],
    answer: "Classification board",
  },
  {
    question:
      "When you are once on probation, are you still allowed to apply for the second time?",
    options: ["Yes", "No", "True", "False"],
    answer: "No",
  },
  {
    question:
      "It is the authority of the President of the Philippines to suspend the execution of a penalty, reduce the sentence, and extinguish criminal liability.",
    options: ["Parole", "Executive clemency", "Pardon", "President’s clemency"],
    answer: "Executive clemency",
  },
  {
    question: "The B.J.M.P. is under the administration of the:",
    options: ["Executive Department", "P.N.P.", "D.I.L.G.", "D.O.J"],
    answer: "D.I.L.G.",
  },
  {
    question:
      "There are three (3) casework techniques applied by the parole officer, which is not included?",
    options: [
      "The trick and treat techniques.",
      "The executive techniques",
      "The guidance, counseling, and leadership techniques",
      "The manipulative techniques",
    ],
    answer: "The trick and treat techniques",
  },
  {
    question:
      "The basis of this old school of penology is the human free-will.",
    options: [
      "Penology School",
      "Neo-classical",
      "Classical School",
      "Positivist",
    ],
    answer: "Classical School",
  },
  {
    question:
      "This helps the prisoner/detainee in the resolution of his problems.",
    options: ["Meeting", "Working", "Recreation", "Counselling"],
    answer: "Counselling",
  },
  {
    question:
      "Takes charge of financial matters especially in programming, budgeting, accounting, and other activities related to financial services. It consolidates and prepares financial reports and related statements of subsistence outlays and disbursements in the operational of the jail.",
    options: [
      "Budget and finance branch",
      "Property and supply branch",
      "General services branch",
      "Mess services branch",
    ],
    answer: "Budget and finance branch",
  },
  {
    question:
      "Operation conducted by the BJMP wherein a prisoner maybe checked at any time. His beddings, lockers and personal belongings may also be opened at anytime, in his presence, whenever possible. This practice is known as:",
    options: [
      "Check and balance.",
      "S.O.P.",
      "Inventory",
      "Operation Greyhound",
    ],
    answer: "Operation Greyhound",
  },
  {
    question: "Pardon cannot be extended to one of the following instances.",
    options: ["Murder", "Brigandage", "Rape", "Impeachment"],
    answer: "Impeachment",
  },
  {
    question:
      "It refers to commission of another crime during service of sentence of penalty imposed for another previous offense.",
    options: ["Recidivism", "Delinquency", "Quasi-recidivism", "City prisoner"],
    answer: "Quasi-recidivism",
  },
  {
    question:
      "A person who is detained for the violation of law or ordinance and has not been convicted is a -",
    options: [
      "Detention Prisoner",
      "Provincial Prisoner",
      "Municipal Prisoner",
      "City Prisoner",
    ],
    answer: "Detention Prisoner",
  },
  {
    question: "The following are forms of executive clemency, EXCEPT",
    options: ["Commutation", "Reform model", "Amnesty", "Pardon"],
    answer: "Reform model",
  },
  {
    question:
      "It is that branch of the administration of Criminal Justice System charged with the responsibility for the custody, supervision, and rehabilitation of the convicted offender.",
    options: ["conviction", "corrections", "penalty", "punishment"],
    answer: "corrections",
  },
  {
    question: "Which of the following instances Pardon cannot be exercised?",
    options: [
      "before conviction",
      "after conviction",
      "before trial",
      "during service of sentence",
    ],
    answer: "before conviction",
  },
  {
    question:
      "This is a procedure which permits a jail prisoner to pursue his normal job during the week and return to the jail to serve his sentence during the weekend or non-working hours.",
    options: [
      "Amnesty",
      "good conduct time allowance",
      "probation",
      "delayed sentence",
    ],
    answer: "delayed sentence",
  },
  {
    question: "The following are the justifications of punishment, EXCEPT",
    options: [
      "Retribution",
      "Deterrence",
      "Redress",
      "Expiration or atonement",
    ],
    answer: "Redress",
  },
  {
    question: "Pardon is exercised when the person is __.",
    options: [
      "already convicted",
      "not yet convicted.",
      "about to be convicted",
      "serve the sentence.",
    ],
    answer: "already convicted",
  },
  {
    question:
      "The idea that punishment will be give the offender lesson by showing to others what would happen to them if they have committed the heinous crime.",
    options: ["Protection", "Deterrence", "Lethal injection", "Stoning"],
    answer: "Deterrence",
  },
  {
    question: "For a convicted offender, probation is a form of __.",
    options: ["Punishment", "Treatment", "Enjoyment", "Encarceration"],
    answer: "Treatment",
  },
  {
    question: "For amnesty to be granted, there should be __.",
    options: [
      "Recommendation from U.N.",
      "Recommendation from C.H.R.",
      "Application from C.H.R",
      "Concurrence of the congress",
    ],
    answer: "Concurrence of the congress",
  },
  {
    question: "The head of the Bureau of Corrections is the",
    options: [
      "Director",
      "Secretary of the DND",
      "Chief of Executive",
      "Prison Inspector",
    ],
    answer: "Director",
  },
  {
    question:
      "Which program plays a unique role in the moral and spiritual regeneration of the prisoner?",
    options: [
      "None of these",
      "Work programs",
      "Education programs",
      "Religious programs",
    ],
    answer: "Religious programs",
  },
  {
    question:
      "Giving punishment to a person so to serve as an example to others is the theory of",
    options: ["Self-defense", "Social defense", "Exemplary", "Equality"],
    answer: "Exemplary",
  },
  {
    question: "The purpose of the decree on probation shall be to",
    options: [
      "provide an opportunity for the reformation of a penitent offender.",
      "prevent the commission of offenses.",
      "promote the correction and rehabilitation of an offender by providing him with individualized treatment.",
      "All of these",
    ],
    answer: "All of these",
  },
  {
    question:
      "In the Philippines, the most common problem of the National Prison is",
    options: [
      "Excessive number of escapes",
      "Overcrowding",
      "Disagreement about their mess",
      "Lack of adequate funding",
    ],
    answer: "Overcrowding",
  },
  {
    question:
      "A justification of penalty which states that nobody can assume the suffering for a crime committed by others.",
    options: ["Justice", "Personal", "Legal", "Certain"],
    answer: "Personal",
  },
  {
    question: "These are the factors considered in diversification, EXCEPT.",
    options: [
      "Age of offenders",
      "Mother of offender",
      "Sex of offenders",
      "Medical condition",
    ],
    answer: "Mother of offender",
  },
  {
    question:
      "This branch takes charge of the preparation of the daily menu, makes foodstuff purchases, prepares, and cooks the food and serves it to the inmates. It maintains a record of daily purchases and consumption and submits a daily report to the Warden.",
    options: [
      "General Services Branch",
      "Mittimus Computing Branch",
      "Budget and Finance",
      "Mess services Branch",
    ],
    answer: "Mess services Branch",
  },
  {
    question:
      "Under Article VII, Section 10 paragraph (B) of the Philippines Constitution, pardoning power is vested with the",
    options: [
      "Department of Justice",
      "Judiciary",
      "Chief Executive",
      "Legislative",
    ],
    answer: "Chief Executive",
  },
  {
    question: "The temporary stay of execution of sentence is called.",
    options: ["Reprieve", "Pardon", "Communication", "Amnesty"],
    answer: "Reprieve",
  },
  {
    question: "Parole is a matter of ___.",
    options: ["Privilege", "Right", "Grace", "Requirement"],
    answer: "Privilege",
  },
  {
    question:
      "This group consists of chronic troublemakers but not as dangerous as the super security prisoners. They are not allowed to work outside the institution.",
    options: [
      "maximum security prisoners",
      "super security prisoners",
      "minimum security prisoners",
      "medium security prisoners",
    ],
    answer: "medium security prisoners",
  },
  {
    question: "Among the following, which has the authority to grant parole?",
    options: [
      "President",
      "Board of Pardons and Parole",
      "Director of Prison",
      "Court",
    ],
    answer: "Board of Pardons and Parole",
  },
  {
    question:
      "A recipient of absolute pardon is ________ from civil liability imposed upon him by the sentence.",
    options: [
      "partially exempted.",
      "exempted",
      "conditionally exempted.",
      "not exempted.",
    ],
    answer: "exempted",
  },
  {
    question:
      "It is an act of clemency which changes a heavier sentence to a less serious one or a longer term to a shorter term.",
    options: ["Amnesty", "Commutation", "Reprieve", "none of these"],
    answer: "Commutation",
  },
  {
    question:
      "___ is an act of grace and the recipient is not entitled to it as a matter of right.",
    options: ["Pardon", "Parole", "Probation", "none of these"],
    answer: "Pardon",
  },
  {
    question:
      "In probation system’s philosophy and concept, it is stated that the individual has the ability to ____ and to modify his anti-social behavior with the right kind of help.",
    options: [
      "challenge",
      "none of these",
      "change",
      "aggravate his behavior.",
    ],
    answer: "change",
  },
  {
    question:
      "A person who is sentenced to serve a prison term of over three (3) years is a _________________.",
    options: [
      "Municipal prisoner",
      "Detention prisoner",
      "National or Insular prisoner",
      "City prisoner",
    ],
    answer: "National or Insular prisoner",
  },
  {
    question: "The Head of Bureau of Corrections is also the",
    options: [
      "Chief of the Bureau of Corrections",
      "Director of the Bureau of Corrections",
      "Superintendent of the Bureau of Corrections",
      "Warden",
    ],
    answer: "Director of the Bureau of Corrections",
  },
  {
    question: "What is the type of Jails under the Supervision of the BJMP?",
    options: [
      "Provincial and sub-Provincial Jails",
      "City and Municipal Jails",
      "Lock up Jails",
      "Insular Jails",
    ],
    answer: "City and Municipal Jails",
  },
  {
    question:
      "Provincial Jails were first established in 1910 under the American Regime. At present, who supervises and controls the said jails?",
    options: [
      "BJMP",
      "Provincial Government",
      "DOJ",
      "Municipal or City Mayor",
    ],
    answer: "Provincial Government",
  },
  {
    question: "What is the primary purpose of imprisonment?",
    options: [
      "Rehabilitation and Reformation",
      "To stand trial",
      "Punishment",
      "Socialization",
    ],
    answer: "Rehabilitation and Reformation",
  },
  {
    question:
      "Which is a place of confinement for persons awaiting trial or court action and where the convicted offenders serve short sentences or penalty of imprisonment?",
    options: ["Jail", "Lock-up", "Penitentiary", "Detention Cells"],
    answer: "Jail",
  },
  {
    question:
      "Which is a warrant issued by the court bearing its seal and signature of the judge directing the jail or prison authorities to receive the convicted offender for service of sentence or detention?",
    options: [
      "Mittimus",
      "Detention Mittimus",
      "Sentence Mittimus",
      "Detention Warrant",
    ],
    answer: "Mittimus",
  },
  {
    question:
      "The maintenance or care and protection accorded to people who by authority of law are temporarily incarcerated for violation of laws and those who were sentenced by the court to serve judgment is called –",
    options: ["custody", "safe keeping", "classification", "caring"],
    answer: "custody",
  },
  {
    question:
      "Which of these refers to the assigning or grouping of offenders according to their sentence, gender, age, nationality, health, criminal record, etc.?",
    options: ["None of these", "Custody", "Security", "Safe keeping"],
    answer: "classification",
  },
  {
    question:
      "The institution for dangerous but not incorrigible prisoners in the Philippines is the",
    options: [
      "NBP",
      "Medium Security Institution",
      "Maximum Security Institution",
      "Minimum Security Institution",
    ],
    answer: "Medium Security Institution",
  },
  {
    question:
      "The act of grace from a sovereign power inherent in the state which exempts an individual from the punishment which the law imposes or prescribes for his crime, extended by the President thru the recommendation of the Board of Parole and Pardon is called",
    options: ["Amnesty", "Parole", "Pardon", "Probation"],
    answer: "Pardon",
  },
  {
    question:
      "Under the prison service manual, the prescribed color of prison uniform for maximum security prison is -",
    options: ["Orange", "Brown", "Stripe Orange", "Blue"],
    answer: "Orange",
  },
  {
    question:
      "When an inmate is given a “shakedown” before admission, it means:",
    options: [
      "He has taken the process of identification, record, fingerprint, and photograph.",
      "He has been examined for contraband.",
      "His commitment paper is delivered to record clerk.",
      "All of these",
    ],
    answer: "He has been examined for contraband",
  },
  {
    question: "An inmate maybe granted parole if he",
    options: [
      "earned good conduct time allowance credit.",
      "serve minimum sentence!",
      "earned good behavior while serving prison term.",
      "all of these",
    ],
    answer: "all of these",
  },
  {
    question:
      "In the New Bilibid Prison, all medium security prisoners are confined at the",
    options: [
      "NBP Main Prison",
      "Camp Bukang Liwayway",
      "Camp Sampaguita",
      "Medium Security Prison",
    ],
    answer: "Camp Sampaguita",
  },
  {
    question:
      "Under the prison rules, who is charged for the hearing of disciplinary cases in prison?",
    options: [
      "Classification Board",
      "Parole Board",
      "Administrative Board",
      "Disciplinary Board",
    ],
    answer: "Disciplinary Board",
  },
  {
    question:
      "The form of conditional release that is granted after a prisoner has served a portion of his sentence in a correctional",
    options: ["Conditional pardon", "Probation", "Parole", "Commutation"],
    answer: "Parole",
  },
  {
    question:
      "In jails or prisons, which of the following is a function of the Custodial Division?",
    options: [
      "Supervision of prisoners",
      "Escort of inmates or prisoners",
      "Keeping of records",
      "None of the above",
    ],
    answer: "Supervision of prisoners",
  },
  {
    question:
      "The putting of offenders in prison for the purpose of protecting the public and at the same time rehabilitating them by requiring the latter to undergo institutional treatment program is referred to as:",
    options: ["Imprisonment", "Trial", "Conviction", "Detention"],
    answer: "Imprisonment",
  },
  {
    question:
      "The Sablayan Penal Colony and Farm, a National Penitentiary in the Philippines under the BUCOR is in ____.",
    options: ["Palawan", "Zamboanga", "Davao", "Occidental Mindoro"],
    answer: "Occidental Mindoro",
  },
  {
    question:
      "The penalty imposed for offenders must be certain. This means that:",
    options: [
      "The guilty one must be the one to be punished, no proxy.",
      "No one must escape its effect.",
      "It must be equal for all persons.",
      "The consequence must be in accordance with law.",
    ],
    answer: "No one must escape its effect",
  },
  {
    question:
      "The following are the duties of the custodial force in prison, except:",
    options: [
      "Censor offender’s items",
      "Escort inmates",
      "Inspect security devices.",
      "Conduct disciplinary hearing.",
    ],
    answer: "Conduct disciplinary hearing",
  },
  {
    question:
      "As a rule, when a jailbreak, escape or riot is in progress or has just been perpetuated in the jail, the officer at the control centers shall immediately:",
    options: [
      "sound the alarm.",
      "locked prisoners in their respective cells",
      "Notify the nearest police precinct.",
      "call the warden or the director.",
    ],
    answer: "sound the alarm",
  },
  {
    question:
      "Which of these is known as the Adult Probation Law, which grants probation to prisoner sentenced to term in prison of not more than six (6) years?",
    options: ["PD 603", "RA 698", "PD 968", "PD 869"],
    answer: "PD 968",
  },
  {
    question:
      "The continuing relationship between probation officer and probationer is known as –",
    options: [
      "Affiliation Guidance",
      "Pre-sentenced Investigation",
      "Supervision",
      "Probation Guidance",
    ],
    answer: "Supervision",
  },
  {
    question: "Those who have been once on probation under the Probation Law:",
    options: [
      "are qualified to apply for probation.",
      "are disqualified to apply for probation.",
      "may be granted for another probation.",
      "should be confined in prison.",
    ],
    answer: "are disqualified to apply for probation",
  },
  {
    question:
      "This pillar/component of our criminal justice system has been regarded the weakest pillar due to its failure to eliminate recidivism and habitual offenders.",
    options: ["law enforcement", "prosecution", "court", "correction"],
    answer: "correction",
  },
  {
    question:
      "The attempt to prevent future crimes through fear of punishment.",
    options: ["Retribution", "Deterrence", "Incapacitation", "Rehabilitation"],
    answer: "Deterrence",
  },
  {
    question:
      "The task of changing an offender’s attitude so that he or she may not commit another crime in the future.",
    options: ["Retribution", "Deterrence", "Incapacitation", "Rehabilitation"],
    answer: "Rehabilitation",
  },
  {
    question:
      "The idea that re-entry of an offender should be in the mainstream of society rather than the usual abrupt re-entry at the end of a prison sentence.",
    options: [
      "Reintegration",
      "Deterrence",
      "Incapacitation",
      "Rehabilitation",
    ],
    answer: "Reintegration",
  },
  {
    question:
      "They were known as Bridewells, which started in 1553 and served as training schools for delinquent youths, provided housing and support for older and poorer persons, and detained vagrants.",
    options: [
      "House of Corrections",
      "Workhouses",
      "Common jails",
      "Penal colonies",
    ],
    answer: "Workhouses",
  },
  {
    question:
      "It direct, supervise and control the administration and operation of all districts, city and municipal jails to implement a better system of jail management nationwide",
    options: [
      "Bureau of Jail Management and Penology",
      "Department of Justice",
      "Bureau of Corrections",
      "Parole and Probation Administration",
    ],
    answer: "Bureau of Jail Management and Penology",
  },
  {
    question: "It exercise supervision and control over provincial jails.",
    options: [
      "BJMP",
      "Bureau of Corrections",
      "Provincial Government",
      "Parole and Probation Administration",
    ],
    answer: "Provincial Government",
  },
  {
    question:
      "An agency under the Department of Justice that is charged with custody and rehabilitation of national offenders, that is, those sentenced to serve a term of imprisonment of more than three (3) years.",
    options: [
      "BJMP",
      "Bureau of Corrections",
      "Provincial Government",
      "Parole and Probation Administration",
    ],
    answer: "Bureau of Corrections",
  },
  {
    question:
      "The New Bilibid Prison, the Correctional Institution for Women (CIW), Iwahig Prison and Penal Farm, and Sablayan Prison and Penal Farm are all under this agency.",
    options: [
      "BJMP",
      "Bureau of Corrections",
      "Provincial Government",
      "Department of Justice",
    ],
    answer: "Bureau of Corrections",
  },
  {
    question:
      "An attached agency of the Department of Justice which provides a less costly alternative to imprisonment of offenders who are likely to respond to individualized community-based treatment programs.",
    options: [
      "BJMP",
      "Bureau of Corrections",
      "Provincial Government",
      "Parole and Probation Administration",
    ],
    answer: "Parole and Probation Administration",
  },
  {
    question: "Prisoners whose sentences are from one day to six months are.",
    options: [
      "municipal prisoners",
      "provincial prisoners",
      "city prisoners",
      "insular prisoners",
    ],
    answer: "municipal prisoners",
  },
  {
    question:
      "An alternative to incarceration granted after a convicted person served a part of his sentence and is allowed to complete a sentence at large, subject to restrictions and supervision.",
    options: ["Probation", "Work release", "Parole", "Halfway houses"],
    answer: "Parole",
  },
  {
    question:
      "An alternative to incarceration that allows convicted persons to remain at large and under varying degrees of restriction and supervision and certain conditions imposed by the granting court.",
    options: ["Probation", "Work release", "Parole", "Halfway houses"],
    answer: "Probation",
  },
];
// Replace this with your auth system's user ID
const userId = "user_abc123";
const examName = "Correctional Administration";
const setName = "set1";

const CorrectionalAdministrationSet1: React.FC = () => {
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

export default CorrectionalAdministrationSet1;
