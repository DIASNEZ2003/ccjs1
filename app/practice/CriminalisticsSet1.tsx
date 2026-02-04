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
      "In psychoanalytical theory, crime is a symbolic expression of one’s own inner tension which a person fails to control. What is the part of human personality that is known as the conscience principle?",
    options: ["ID", "Ego", "Superego", "Neither One of The Mention"],
    answer: "Superego",
  },
  {
    question:
      "Human behaviors in man’s response to the interpretation of __________ from within the person or his environment.",
    options: ["Stimulus", "perception", "action", "inclination"],
    answer: "Stimulus",
  },
  {
    question:
      "In human personality which of the following can differentiate reality from fantasy?",
    options: ["Id", "Ego", "Superego", "Neither One of The Mention"],
    answer: "Ego",
  },
  {
    question:
      "It refers to the unpleasant feeling that result from blocking of motive satisfaction.",
    options: ["Stress", "Frustration", "Anxiety", "Conflict"],
    answer: "Frustration",
  },
  {
    question:
      "It is a behavior pattern where an individual return to a state of form adjustment and attempt to experience them again in memory.",
    options: ["Phobia", "Anger", "Frustration", "Regression"],
    answer: "Regression",
  },
  {
    question:
      "Jonathan, angry at his girlfriend, boxed a nearby tree manifest what defense mechanism.",
    options: ["Repression", "Displacement", "Sublimation", "Projection"],
    answer: "Displacement",
  },
  {
    question:
      "Girls see her mother as rival for her father’s attention is termed as____.",
    options: [
      "Oedipus Complex",
      "Penis Envy",
      "Electra Complex",
      "Athena Complex",
    ],
    answer: "Electra Complex",
  },
  {
    question:
      "One moment he may be cool and withdrawn and the next day, warm and sociable. This condition may fall into the disorder known as______.",
    options: [
      "Bipolar disorder",
      "Psychopathic Behavior",
      "Schizophrenia",
      "Amnesia",
    ],
    answer: "Bipolar disorder",
  },
  {
    question:
      "This is an excessive, irrational, and uncontrollable fear of a perfectly natural situation or object.",
    options: ["Melancholia", "Phobia", "Exaltation", "Mania"],
    answer: "Phobia",
  },
  {
    question:
      "It is the uncontrollable, morbid propensity to steal or pathological stealing.",
    options: ["Kleptomania", "Phobia", "Pyromania", "Dipsomania"],
    answer: "Kleptomania",
  },
  {
    question:
      "An addict who gives in to his/her desire for alcohol or drugs exhibit what coping mechanism?",
    options: ["Aim Inhibition", "Altruism", "Attack", "Acting Out"],
    answer: "Acting Out",
  },
  {
    question:
      "A person who sexually desires another person but unable to fulfill the desire convinces himself/herself that all she really wants is to be friends, manifest what coping mechanism.",
    options: ["Aim Inhibition", "Altruism", "Attack", "Acting Out"],
    answer: "Aim Inhibition",
  },
  {
    question:
      "A person is having problem with his laptop, he angrily bangs the keyboard and mouse.",
    options: ["Aim Inhibition", "Altruism", "Attack", "Acting Out"],
    answer: "Attack",
  },
  {
    question:
      "A self-made millionaire who grew up in poverty sets up a charity foundation and gains great pleasure from how it helps others.",
    options: ["Aim Inhibition", "Altruism", "Attack", "Acting Out"],
    answer: "Altruism",
  },
  {
    question:
      "I dislike another person at work, so I avoid walking past his/her desk.",
    options: ["Displacement", "Denial", "Avoidance", "Attack"],
    answer: "Avoidance",
  },
  {
    question: "A person who failed in math excelled in English.",
    options: ["Compensation", "Denial", "Conversion", "Displacement"],
    answer: "Compensation",
  },
  {
    question:
      "A man hears that his wife has been murdered and yet he refuses to believe and still going with his life as if his wife is alive.",
    options: ["Compensation", "Dissociation", "Conversion", "Denial"],
    answer: "Denial",
  },
  {
    question:
      "A boy who is being reprimanded by the teacher, creates fantasies of shooting the teacher.",
    options: [
      "Fight Or Flight Reaction",
      "Idealization",
      "Help-Rejecting Complaining",
      "Fantasy",
    ],
    answer: "Fantasy",
  },
  {
    question: "An individual who committed the crime against the victim.",
    options: ["Victim", "Perpetrator", "Victimization", "Victimology"],
    answer: "Perpetrator",
  },
  {
    question:
      "this study includes events leading to the victimization, the victim’s experience, its aftermath, and the actions taken by society in response to these victimizations.",
    options: ["Victim", "Perpetrator", "Victimization", "Victimology"],
    answer: "Victimology",
  },
  {
    question: "a person who was harmed by the offender.",
    options: ["Victim", "Perpetrator", "Victimization", "Victimology"],
    answer: "Victim",
  },
  {
    question:
      "Jet solves his problem by objective way, and instead of crying the whole night he because he cannot pay his debt he talked to the cashier and wrote a promissory note to secure exam permit.",
    options: ["Detour", "Withdrawal", "Direct Approach", "None Of These"],
    answer: "Direct Approach",
  },
  {
    question:
      "Louise is financially incapable to pay for his tuition fee, so he decided to stop going to school this approach is _________",
    options: ["Detour", "Withdrawal", "Direct Approach", "None Of These"],
    answer: "Withdrawal",
  },
  {
    question:
      "Carlo is also financially incapable of paying his tuition fee, so he makes some changes on his schedule to apply for part time job just to continue his study this approach is ___________.",
    options: ["Detour", "Withdrawal", "Direct Approach", "None Of These"],
    answer: "Detour",
  },
  {
    question:
      "Arlo is financially incapable of continuing her study, so she dropped all her subject and take up crush course and TESDA related to her course.",
    options: ["Detour", "Withdrawal", "Direct Approach", "Substitution"],
    answer: "Substitution",
  },
  {
    question:
      "Lemuel is incapable of paying his tuition fee, he felt ashamed and inferior to his classmates until such time that he can bear the shame of going to school and stop schooling.",
    options: [
      "Detour",
      "Direct Approach",
      "Developing Feeling of Inferiority",
      "None Of These",
    ],
    answer: "Developing Feeling of Inferiority",
  },
  {
    question:
      "Unconscious psychological process that serves as safety valve that provides relief from emotional conflict and anxiety",
    options: [
      "Defense Mechanism",
      "Inferiority Complex",
      "Frustration",
      "Aggression",
    ],
    answer: "Defense Mechanism",
  },
  {
    question:
      "Jess recognizes his desire to child, but that is immoral so instead he organized a group that help abused children to suppress his desire and urges this is________",
    options: ["Suppression", "Fantasy", "Repression", "Reaction Formation"],
    answer: "Reaction Formation",
  },
  {
    question:
      "Strong emotion is displaced into another person or object as recipient of that emotion rather than the person which cause the emotion.",
    options: ["A Compensation", "Denial", "Displacement", "Suppression"],
    answer: "Displacement",
  },
  {
    question: "Following are characteristics of normal person except.",
    options: [
      "Self-Knowledge",
      "Productivity",
      "Ability To Control His Behavior",
      "Personal Distress",
    ],
    answer: "Personal Distress",
  },
  {
    question:
      "Sexual act that seeks sexual gratification by other means other than heterosexual relationship.",
    options: ["Sexual Deviancy", "Heterosexual", "Homosexual", "Masochism"],
    answer: "Sexual Deviancy",
  },
  {
    question:
      "Bert buys an expensive red car, and happily admire its sleek design, forgetting the fact that it consumes fuel and need a high maintenance.",
    options: [
      "Help Rejecting Complaining",
      "Identification",
      "Idealization",
      "Intellectualization",
    ],
    answer: "Idealization",
  },
  {
    question:
      "After the typhoon Odette, people in our barangay are much more friendly to others.",
    options: [
      "Introjection",
      "Provocation",
      "Projection",
      "Post Traumatic Growth",
    ],
    answer: "Post Traumatic Growth",
  },
  {
    question:
      "A Lyka is so stressed and will likely to mentally breakdown bite and suck her nail.",
    options: [
      "Introjection",
      "Projection",
      "Regression",
      "Post Traumatic Growth",
    ],
    answer: "Regression",
  },
  {
    question:
      "Liza is conflicted if she will go to the mall with her friends or go with her family outing, she wants to do both, what type of conflict Liza exhibit?",
    options: [
      "Double Approach Conflict",
      "Double Avoidance Conflict",
      "Approach-Avoidance Conflict",
      "Multiple Approach-Avoidance Conflict",
    ],
    answer: "Double Approach Conflict",
  },
  {
    question:
      "Dora is not a fun of studying, she also hates doing the dishes, but it is either she will study or do the dishes, this type of conflict is?",
    options: [
      "Double Approach Conflict",
      "Double Avoidance Conflict",
      "Approach-Avoidance Conflict",
      "Multiple Approach-Avoidance Conflict",
    ],
    answer: "Double Avoidance Conflict",
  },
  {
    question:
      "According to this model, behavior is determined by experiences we have in life.",
    options: [
      "Cognitive Model",
      "Biological Model",
      "Behavioral Model",
      "Psychodynamic Model",
    ],
    answer: "Behavioral Model",
  },
  {
    question:
      "This model assumes that maladaptive behavior is caused by faulty and irrational cognition.",
    options: [
      "Cognitive Model",
      "Biological Model",
      "Behavioral Model",
      "Psychodynamic Model",
    ],
    answer: "Cognitive Model",
  },
  {
    question:
      "This model belief that abnormality came from psychological causes rather than physical.",
    options: [
      "Cognitive Model",
      "Biological Model",
      "Behavioral Model",
      "Psychodynamic Model",
    ],
    answer: "Psychodynamic Model",
  },
  {
    question:
      "This model believes that disorder have an organic or physical cause.",
    options: [
      "Cognitive Model",
      "Biological Model",
      "Behavioral Model",
      "Psychodynamic Model",
    ],
    answer: "Biological Model",
  },
  {
    question: "The word abnormal means away from norms.",
    options: [
      "Deviation From Statistical Norms",
      "Maladaptive Behavior",
      "Deviation From Standard Norms",
      "Personal Distress",
    ],
    answer: "Deviation From Statistical Norms",
  },
  {
    question: "Behavior that deviates from the standard norms",
    options: [
      "Deviation From Statistical Norms",
      "Maladaptive Behavior",
      "Deviation From Standard Norms",
      "Personal Distress",
    ],
    answer: "Deviation From Standard Norms",
  },
  {
    question:
      "Negative emotion when one is to choose one or more conflicting or compatible alternatives.",
    options: ["Conflict", "Depression", "Stress", "Frustration"],
    answer: "Conflict",
  },
  {
    question: "It is a condition that makes a person sad and hopeless.",
    options: ["Conflict", "Depression", "Stress", "Frustration"],
    answer: "Depression",
  },
  {
    question: "It’s a major depression that occurs after given birth.",
    options: [
      "Bipolar",
      "Postpartum Disorder",
      "Seasonal Affective Disorder",
      "Endogenous Disorder",
    ],
    answer: "Postpartum Disorder",
  },
  {
    question:
      "A type of depression is defined as feeling depressed for no apparent reason.",
    options: [
      "Bipolar",
      "postpartum disorder",
      "Seasonal affective disorder",
      "Endogenous Disorder",
    ],
    answer: "Endogenous Disorder",
  },
  {
    question:
      "Consequence of failure of a person to respond appropriately to emotional or physical threats, whether actual or imagined.",
    options: ["Conflict", "depression", "Stress", "frustration"],
    answer: "Stress",
  },
  {
    question:
      "This can be seen to people who identify first the problem, look for the most practical and handy way to solve it, and proceeds with the constructive manner of utilizing the solution which will produce the best results.",
    options: [
      "Direct approach",
      "withdrawal",
      "Detour",
      "developing feeling of inferiority complex",
    ],
    answer: "Direct approach",
  },
  {
    question: "Running away from the problem.",
    options: [
      "Direct approach",
      "withdrawal",
      "Detour",
      "developing feeling of inferiority complex",
    ],
    answer: "withdrawal",
  },
  {
    question:
      "Being discouraged to go on working for a way to handle a frustration could result to diminishing self-confidence, until the time when inferiority complex sets in.",
    options: [
      "Direct approach",
      "withdrawal",
      "Detour",
      "developing feeling of inferiority complex",
    ],
    answer: "developing feeling of inferiority complex",
  },
  {
    question:
      "the anxiety, associated with feelings of inferiority and inadequacy in one area of personality or body image, by concentrating on another area where they can excel.",
    options: [
      "Compensation",
      "denial",
      "Displacement",
      "help-rejecting complaints",
    ],
    answer: "Compensation",
  },
  {
    question: "Simply refusing to acknowledge that an event has occurred.",
    options: [
      "Compensation",
      "denial",
      "Displacement",
      "help-rejecting complaints",
    ],
    answer: "denial",
  },
  {
    question:
      "Refers to the shifting of actions from a desired target to a substitute target when there are some reasons why the first target is not permitted or not available.",
    options: [
      "Compensation",
      "denial",
      "Displacement",
      "help-rejecting complaints",
    ],
    answer: "Displacement",
  },
  {
    question:
      "Is a conscious activity by which an individual attempts to forget emotionally disturbing thoughts and experiences by pushing them out of his mind.",
    options: [
      "Idealization",
      "post traumatic growth",
      "Suppression",
      "projection",
    ],
    answer: "Suppression",
  },
  {
    question:
      "His key ideas are concentrated on the principle of “Survival of the Fittest” as a behavioral science. He advocated the “Somatotyping Theory”.",
    options: ["W Sheldon", "E Sutherland", "R Merton", "Ivan Nye"],
    answer: "W Sheldon",
  },
  {
    question: "The term white  collar crime was coined by",
    options: ["E. Sutherland", "E. Durkheim", "R. Quinney", "C. Darwin"],
    answer: "E. Sutherland",
  },
  {
    question:
      "The field of criminology is a multi-disciplinary science. One of its aspects is the study of crime focused on the group of people and society which is known today as:",
    options: [
      "Criminal Psychology",
      "Criminal Psychiatry",
      "Criminal Sociology",
      "Criminal Etiology",
    ],
    answer: "Criminal Sociology",
  },
  {
    question:
      "Criminology changes as social condition changes. This means the progress of criminology is concordant with the advancement of other sciences that has been applied to it. This means that criminology is _____.",
    options: ["Dynamic", "Progressive", "Excellent", "None of these"],
    answer: "Dynamic",
  },
  {
    question:
      "The theory in criminology, which maintains that a person commits crime or behaves criminally mainly because he or she is being possessed by evil spirits or something of natural force that controls his/her behavior is called:",
    options: [
      "Devine Will Theory",
      "Demonological Theory",
      "Classical Theory",
      "All of these",
    ],
    answer: "Demonological Theory",
  },
  {
    question:
      "It refers to the collection of photographs of known criminals and their identities that is placed together in one file. This is known as ___.",
    options: ["Police File", "Individual File", "Mug File", "Album"],
    answer: "Mug File",
  },
  {
    question:
      "The theory in which reformation is based upon, on the ground that the criminal is a sick person.",
    options: [
      "Positivist Theory",
      "Classical Theory",
      "Neo Classical School",
      "Sociological Theory",
    ],
    answer: "Positivist Theory",
  },
  {
    question:
      "The so called “forgotten person” in the criminal justice process.",
    options: ["Police", "Judge", "Criminal", "Victim"],
    answer: "Victim",
  },
  {
    question:
      "The term used to refer to the putting of a person to jail or prison by reason of service of sentence.",
    options: ["Imprisonment", "Reformation", "Confinement", "All of these"],
    answer: "Confinement",
  },
  {
    question:
      "Are those crimes committed against the society which produce direct damage or prejudice common to all its members.",
    options: ["Private crimes", "Felony", "Public crimes", "Infractions"],
    answer: "Public crimes",
  },
  {
    question:
      "Are those crimes committed against individuals, particularly against their chastity, but which do not produce danger or prejudice common to other memers of society.",
    options: ["Private crimes", "Felony", "Public crimes", "Infractions"],
    answer: "Private crimes",
  },
  {
    question: "What is the Latin term for criminal intent?",
    options: ["Mens Rea", "Inflagrante Delicto", "Magna Culpa", "Mala Vise"],
    answer: "Mens Rea",
  },
  {
    question:
      "A branch of Philosophy which focuses on the study of value or quality.",
    options: ["Police Ethics", "Applied Ethics", "Ethics", "Normative Ethics"],
    answer: "Ethics",
  },
  {
    question: "It is based on what is the usual or correct of doing something.",
    options: [
      "Meta-Ethics",
      "Police Ethics",
      "Normative Etics",
      "Applied Ethics",
    ],
    answer: "Normative Etics",
  },
  {
    question:
      "Clearly identifies the status that a person is a police officer.",
    options: ["Power", "Salary", "Uniform", "Baton"],
    answer: "Uniform",
  },
  {
    question:
      "Rooted on how the individual adapts to the reality of his chosen profession.",
    options: [
      "Weakness of a Police Officer",
      "Loyalty",
      "Strength of a Police Officer",
      "Bond",
    ],
    answer: "Strength of a Police Officer",
  },
  {
    question: "The PNP members are traditionally patriotic by nature.",
    options: ["Valor", "Strength", "Courage", "Patriotism"],
    answer: "Patriotism",
  },
  {
    question:
      "Police Officer defending the country from agressionand opression and protecting/preserving the life and the property of the people.",
    options: ["Valor", "Spriritual belief", "Patriotsim", "Discipline"],
    answer: "Patriotsim",
  },
  {
    question:
      "The police officer manifests their love of country with pledge of allegiance to the flag and a vow to defend the Constitution.",
    options: ["Valor", "Spriritual belief", "Patriotsim", "Discipline"],
    answer: "Patriotsim",
  },
  {
    question: "They shall readily accept assignment anwhere in the country.",
    options: ["Service", "Discipline", "Loyalty", "Duty"],
    answer: "Loyalty",
  },
  {
    question: "Is a sysmbol of citizen’s faith and trust.",
    options: ["Uniform", "Police", "Badge", "Nationalism"],
    answer: "Badge",
  },
  {
    question:
      "All PNP members shall recognize the fact that they are pyblic servants and not the master of the people and toward this end, they should perform their duties without arrogance.",
    options: ["Humility", "perseverance", "Justice", "Integrity"],
    answer: "Humility",
  },
  {
    question:
      "PNP members shall not allow themselves to be victims of corruption and dishonest practices in accordance with the provision of existing laws on corrupt practices.",
    options: ["Humility", "Perseverance", "Justice", "Integrity"],
    answer: "Integrity",
  },
  {
    question:
      "Michael and his team are having a police operation to the mountains of Maguindanao where most of the insurgents hide. He encourages his team to be bold in faccing great danger. What act does Michael and his team show?",
    options: ["Discipline", "Valor", "Duty", "Integrity"],
    answer: "Valor",
  },
  {
    question:
      "Emmanuel sworn an oath and rest assured that he will do his job with all his heart and follow the ethical standard of the organization.",
    options: ["Word of Honor", "Duty", "Discipline", "Service"],
    answer: "Word of Honor",
  },
  {
    question:
      "Robert is a police officer. He witnesses an altercation between a cashier and a customer but intentionally ignores the situation. As a result of Robert’s decision, a roberry and a murder occur. What charge is Robert liable for?",
    options: ["Misfeasance", "Negligence", "Nonfeasance", "Malfeasance"],
    answer: "Nonfeasance",
  },
  {
    question:
      "Sydney a police officer, operates a protection racket and uses excessive force in arresting a suspect.",
    options: ["Misfeasance", "Negligence", "Nonfeasance", "Malfeasance"],
    answer: "Malfeasance",
  },
  {
    question:
      "Mervin is a police officer who is on leave and spend his vacation on Boracay, but during his leave, there is an accident happened that needed police service, but he refused to renderr help because he is on leave.",
    options: ["Misfeasance", "Gratuity", "Nonfeasance", "Malfeasance"],
    answer: "Nonfeasance",
  },
  {
    question:
      "Police Corporal Bulayog accept the gift of the business named Mr. Gong-gong in return for his help to the latter.",
    options: ["Padulas", "Pasasalamat", "Pabagsak", "Negligence"],
    answer: "Pasasalamat",
  },
  {
    question:
      "This is referred as the sumtotal of our reaction to our environment or the way we human beings act.",
    options: ["Personality", "Emotion", "Defense Mechanism", "Human behavior"],
    answer: "Human behavior",
  },
  {
    question:
      "This is a view on human behavior which regards it that human actions are the result of processes in the brain and nervous system.",
    options: [
      "BEHAVIORAL VIEW",
      "COGNITIVE VIEW",
      "NEUROLOGICAL VIEW",
      "PSYCHOANALYTIC VIEW",
    ],
    answer: "NEUROLOGICAL VIEW",
  },
  {
    question:
      "This explains human behavior as the external functions which can be observed and measured.",
    options: [
      "BEHAVIORAL VIEW",
      "HUMANISTIC VIEW",
      "NEUROLOGICAL VIEW",
      "PSYCHOANALYTIC VIEW",
    ],
    answer: "BEHAVIORAL VIEW",
  },
  {
    question:
      "A view on human behavior which focuses on the way the brain processes & transforms information.",
    options: [
      "BEHAVIORAL VIEW",
      "COGNITIVE VIEW",
      "NEUROLOGICAL VIEW",
      "PSYCHOANALYTIC VIEW",
    ],
    answer: "COGNITIVE VIEW",
  },
  {
    question:
      "Crime in one instance may be caused by one or more factors, while in other instances it is caused by another set of factors.",
    options: [
      "Multi-Factor Theory",
      "Eclectic Theory",
      "Unitary Theory",
      "Contemporary Theor",
    ],
    answer: "Multi-Factor Theory",
  },
  {
    question:
      'It is one of the parts of literature reviews that "ties together the major findings of the studies reviewed. It represents a general picture of what has been known or thought of about the problem to date.',
    options: [
      "Recommendations",
      "Summary/synthesis",
      "Conclusion",
      "Review of Related Literature",
    ],
    answer: "Summary/synthesis",
  },
  {
    question:
      "It is a summary of a research article, thesis or any in-depth analysis of a particular subject and is often used to help the reader quickly ascertain the paper's purpose.",
    options: ["Acknowledgement", "Title", "Table of Contents", "Abstract"],
    answer: "Abstract",
  },
  {
    question:
      "Researchers make educated guesses to tentatively answer the research questions. From these, they select the more logical and theoretically sound guess.",
    options: [
      "Statement of the Problem",
      "Hypothesis",
      "Defintion of Terms",
      "Theoretical Framework",
    ],
    answer: "Hypothesis",
  },
  {
    question:
      "Introduces and describes the theory that explains why the research problem under study exists-",
    options: [
      "Definition of Terms",
      "Significance of the Study",
      "Theoretical Framework",
      "Schematic Diagram",
    ],
    answer: "Theoretical Framework",
  },
  {
    question:
      "Choosing variety of methods such as observation, reanalysis of existing data, questionnaires and interviews are known in research as _______________",
    options: [
      "Crafting of Title",
      "Introduction of the problem",
      "Data Collection Methods",
      "Research Design",
    ],
    answer: "Data Collection Methods",
  },
  {
    question:
      "A research design wherein concepts are assigned numerical value. This utilizes deductive reasoning to generate predictions that are tested in the real world.",
    options: [
      "Quantitative Research",
      "Descriptive Research",
      "Qualitative Research",
      "Phenomenological Research",
    ],
    answer: "Quantitative Research",
  },
  {
    question:
      "Its emphasis is on the understanding the human experience, usually through collections and analysis of data that are narrative and subjective.",
    options: [
      "Quantitative Research",
      "Descriptive Research",
      "Qualitative Research",
      "Phenomenological Research",
    ],
    answer: "Qualitative Research",
  },
  {
    question:
      "These are concepts that have been operationalized or “concepts that can vary” or take on different values of a quantitative nature. Theoretically, variables can be of a qualitative nature.",
    options: [
      "Independent Variable",
      "Dependent Variable",
      "Statistics",
      "Variable",
    ],
    answer: "Variable",
  },
  {
    question:
      "It is the variable one is attempting to predict and by convention is denoted by the letter Y. It is some behavior or attitude that is usually the subject of one’s study.",
    options: [
      "Independent Variable",
      "Dependent Variable",
      "Statistics",
      "Variable",
    ],
    answer: "Dependent Variable",
  },
  {
    question:
      "It is the variable that causes, determines, or precedes in time the dependent variable. It is usually denoted by the letter X or any letter other than Y.",
    options: [
      "Independent Variable",
      "Dependent Variable",
      "Statistics",
      "Variable",
    ],
    answer: "Independent Variable",
  },
  {
    question: "The following are characteristics of the law, except,",
    options: [
      "It is a rule of conduct",
      "promulgated by competent",
      "Just and mandatory",
      "It is for common observance and benefits",
    ],
    answer: "Just and mandatory",
  },
  {
    question:
      'A kind of justice that is concerned with how best to allocate, distribute, and protect the substantive values of society. These values include power\', wealth, status, order, peace, and whatever other "goods" a society cherishes.',
    options: [
      "Procedural Justice",
      "Natural Justice",
      "Substantive Justice",
      "Social Good Justice",
    ],
    answer: "Substantive Justice",
  },
  {
    question:
      "A kind of justice that is concerned with how the law is administered, in other words, what mechanisms or processes are used in applying the law and making decisions in specific case.",
    options: [
      "Procedural Justice",
      "Natural Justice",
      "Substantive Justice",
      "Social Good Justice",
    ],
    answer: "Procedural Justice",
  },
  {
    question:
      "In the general classification of law, which is based on core values?",
    options: ["Statutory Law", "Common Law", "Public Law", "Natural Law"],
    answer: "Natural Law",
  },
  {
    question: "A classification of law which enacted by legislatures.",
    options: ["Statutory Law", "Common Law", "Public Law", "Natural Law"],
    answer: "Statutory Law",
  },
  {
    question: "The following are public laws, except,",
    options: [
      "Criminal Law",
      "Administrative Law",
      "Law on Obligation and Contracts",
      "Constitutional Law",
    ],
    answer: "Law on Obligation and Contracts",
  },
  {
    question:
      "A public law that deals on all manner of activities, including licensing, regulation of trades and professions, protection of health and promotion of welfare.",
    options: [
      "Criminal Law",
      "Administrative Law",
      "Law on Obligation and Contracts",
      "Constitutional Law",
    ],
    answer: "Administrative Law",
  },
  {
    question:
      "This criminal law includes procedures for enforcing the rights of the people.",
    options: [
      "Substantive Law",
      "Procedural Law",
      "Procedural Justice",
      "Public Law",
    ],
    answer: "Procedural Law",
  },
  {
    question:
      "Which of the following does not explain the criminal justice system.",
    options: [
      "It is an instrument of social control",
      "It is the tool of a democratic government to protect the people against criminality and other peace and order problems",
      "All pillars are independent from each other",
      "The machinery used by society to prevent and control crime",
    ],
    answer: "All pillars are independent from each other",
  },
  {
    question:
      "In criminal cases the burden of proof is a responsibility of the",
    options: ["Victim", "Defendant", "State", "Society"],
    answer: "State",
  },
  {
    question:
      "A defense of the accused which is, simply a CLAIM by the defendant that he or she was in another place when the crime occurred and therefore could not have committed it.",
    options: [
      "Defense of Alibi",
      "Defense of Instigation",
      "Defense of Insanity",
      "Defense of Duress",
    ],
    answer: "Defense of Alibi",
  },
  {
    question:
      "A defense of the accused where he that he is suffering from mental condition or mental incapacitation.",
    options: [
      "Defense of Alibi",
      "Defense of Insanity",
      "Defense of Instigation",
      "Defense of Duress",
    ],
    answer: "Defense of Insanity",
  },
  {
    question:
      "This type of defense of the accused provided that, if the defendant can establish that he or she would not have committed the crime were it not for the encouragement or compulsion of law enforcement agents, he/she is not criminally liable.",
    options: [
      "Defense of Duress",
      "Defense of Insanity",
      "Defense of Instigation",
      "Defense of Consent",
    ],
    answer: "Defense of Instigation",
  },
  {
    question:
      "A kind of defense that is common in rape cases, where the defendant would insist that the crime happened because the victim allowed it.",
    options: [
      "Defense of Consent",
      "Defense of Insanity",
      "Defense of Instigation",
      "Defense of ‘Violation of the Provision of Bill of Rights",
    ],
    answer: "Defense of Consent",
  },
  {
    question:
      "This defense is based on the claim that the act was the result, not of any intent on the part of the accused, but threats of loss of life, limb, or a loved one.",
    options: [
      "Defense of Consent",
      "Defense of Instigation",
      "Defense of Insanity",
      "Defense of Duress",
    ],
    answer: "Defense of Duress",
  },
  {
    question:
      "This defense is invoked if the State or its agents violated the right of the defendant in obtaining evidence to prove the latter's guilt.",
    options: [
      "Defense of Consent",
      "Defense of Insanity",
      "Defense of ‘Violation of the Provision of Bill of Rights",
      "Defense of Dures",
    ],
    answer: "Defense of ‘Violation of the Provision of Bill of Rights",
  },
  {
    question:
      "This states whether the accused is guilty or not guilty of the offense charged and impose on him the proper penalty and civil liability, if any.",
    options: ["Arraignment", "Trial", "Judgment", "Sentencing"],
    answer: "Judgment",
  },
  {
    question:
      "Directly under the supervision of the Department of Justice, its most important function in the Criminal Justice System is to maintain and recognize the rule of law through the speedy delivery of services particularly in the prosecution and investigation of all crimes.",
    options: [
      "Barangay Court",
      "Supreme Court",
      "National Prosecution Service",
      "Philippine National Police",
    ],
    answer: "National Prosecution Service",
  },
  {
    question: "The following are described as Human Acts, except?",
    options: [
      "Deliberate or intentional actions, or voluntary",
      "Actions are the result of conscious knowledge and are subject to the control of the will",
      "Biological and physiological movements in man such as metabolism, respiration, fear, anger, love, and jealousy",
      "Actions performed by man, knowingly and freely",
    ],
    answer:
      "Biological and physiological movements in man such as metabolism, respiration, fear, anger, love, and jealousy",
  },
  {
    question:
      "A kind of human act which is performed by the will and are not bodily externalized.",
    options: [
      "Elicited Acts",
      "Command Acts",
      "External Acts",
      "Internal Acts",
    ],
    answer: "Internal Acts",
  },
  {
    question:
      "These are those actions which are not in conformity with the norm of morality.",
    options: ["Moral Action", "Amoral Action", "Immoral Action", "Morality"],
    answer: "Immoral Action",
  },
  {
    question:
      "This is present in a person who acts without fully realizing what he means to do, or without fully intending the act.",
    options: [
      "Conditional Voluntariness",
      "Perfect Voluntariness",
      "Imperfect Voluntariness",
      "Simple Voluntariness",
    ],
    answer: "Imperfect Voluntariness",
  },
  {
    question:
      "Kyle have exerted physical force upon Glady’s to make her give him money for his drug addiction, he is showing what kind of modified of human act?",
    options: ["Ignorance", "fear", "Habits", "Violence"],
    answer: "Violence",
  },
  {
    question:
      "These are rights which can be surrendered, renounced, or removed, such as the right to decent livelihood, right to travel or right to operate a business.",
    options: [
      "Human rights",
      "Alienable Rights",
      "Natural rights",
      "Inalienable Rights",
    ],
    answer: "Alienable Rights",
  },
  {
    question:
      "The one who introduced a version of a Code of Ethics, known as the Father of Modern Policing System.",
    options: [
      "Cesare Lombroso",
      "Cesare Beccaria",
      "Robert Peel",
      "August Volmer",
    ],
    answer: "Robert Peel",
  },
  {
    question:
      "Mental and moral training that makes a man willing to be subject to regulation and control for the benefit and interest of the group where he belongs.",
    options: ["Courtesy", "Moral", "Discipline", "Immoral"],
    answer: "Discipline",
  },
  {
    question:
      "Criminology students that have high hopes of getting a higher grade and think of their brighter future has a chance of having a better life. This statement carries a modifier of human acts which would be best attributed.",
    options: ["Negative Emotions", "Fear", "Positive Emotions", "Passion"],
    answer: "Positive Emotions",
  },
];
// Replace this with your auth system's user ID
const userId = "user_abc123";
const examName = "Criminalistics";
const setName = "set1";

const CriminalisticsSet1: React.FC = () => {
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

export default CriminalisticsSet1;
