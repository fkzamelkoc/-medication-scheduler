export interface Medication {
  tradeName: string;
  genericName: string;
  drugType: string;
  reason?: string;
}

export const medications: Medication[] = [
  { tradeName: "ABSTRAL 100 MCG SL TAB", genericName: "FENTANYL 100 MCG SL TAB", drugType: "OPIOID ANALGESICS" },
  { tradeName: "ACTilyse 50 MG VIAL", genericName: "ALTEPLASE 50 MG VIAL", drugType: "THROMBOLYTIC ENZYMES" },
  { tradeName: "ADENOSINE 3 MG/ML VIAL", genericName: "ADENOSINE 3 MG/ML VIAL", drugType: "ANTIARRHYTHMICS" },
  { tradeName: "ADRENALIN 0.1 MG/ML PS", genericName: "EPINEPHRINE 0.1 MG/ML PS", drugType: "ADRENERGIC AGENTS,CATECHOLAMIN" },
  { tradeName: "ADRENALIN 1 MG/ML AMP", genericName: "ePINEPhrine 1 MG/ML AMP", drugType: "ADRENERGIC AGENTS,CATECHOLAMIN" },
  { tradeName: "AGGRASTAT 0.25 MG/ML VIAL", genericName: "TIROFIBAN HCL 0.25 MG/ML VIAL", drugType: "PLATELET AGGREGATION INHIBITOR" },
  { tradeName: "ALFENTANIL 5000 MCG/10 ML AMP", genericName: "ALFENTANIL 5000 MCG/10 ML AMP", drugType: "OPIOID ANALGESIC, ANESTHETIC A" },
  { tradeName: "ALPRAZOLAM 0.5 MG TAB", genericName: "ALPRAZOLAM 0.5 MG TAB", drugType: "ANTI-ANXIETY DRUGS" },
  { tradeName: "AMARYL 2 MG TAB", genericName: "GLIMEPIRIDE 2 MG TAB", drugType: "ANTIHYPERGLYCEMIC, INSULIN-REL" },
  { tradeName: "AMGEVITA 40 MG INJECTION", genericName: "ADALIMUMAB 40 MG INJECTION", drugType: "ANTI-INFLAMMATORY TUMOR NECROS" },
  { tradeName: "AMIODARONE 150 MG/3 ML AMP", genericName: "AMIODARONE 150 MG/3 ML AMP", drugType: "ANTIARRHYTHMICS" },
  { tradeName: "AMPHOTERICIN-B 50MG LIPOSOMAL", genericName: "AMPHOTERICIN B 50MG LIPOSOMAL", drugType: "ANTIFUNGAL ANTIBIOTICS" },
  { tradeName: "ARIXTRA 2.5MG/0.5ML PS", genericName: "FONDAPARINUX 2.5MG/0.5ML PS", drugType: "HEPARIN AND RELATED PREPARATIO" },
  { tradeName: "ATARAX 25 MG TAB/CAP", genericName: "HYDROXYZINE HCL 25 MG TAB/CAP", drugType: "ANTIHISTAMINES - 1ST GENERATIO" },
  { tradeName: "AVODART 0.5 MG CAP", genericName: "DUTASTERIDE 0.5 MG CAP", drugType: "BENIGN PROSTATIC HYPERTROPHY/M" },
  { tradeName: "BUCAINE 5 MG/ML AMP", genericName: "BUPIVACAINE 5 MG/ML AMP", drugType: "LOCAL ANESTHETICS" },
  { tradeName: "CALCIUM-GLUCONATE 10% AMP", genericName: "CALCIUM GLUCONATE 10% AMP", drugType: "CALCIUM REPLACEMENT" },
  { tradeName: "CARBIDOPA/L-DOPA 25-100 MG RETARD TAB", genericName: "CARBIDOPA/LDOPA25-100MG RETARD", drugType: "ANTIPARKINSONISM DRUGS,OTHER" },
  { tradeName: "CARBIDOPA/L-DOPA 25-100 MG TAB", genericName: "CARBIDOPA/L-DOPA 25-100 MG TAB", drugType: "ANTIPARKINSONISM DRUGS,OTHER" },
  { tradeName: "CARBIDOPA/LDOPA 50-200 RETARD TAB", genericName: "CARBIDOPA/LDOPA 50-200 RETARD", drugType: "ANTIPARKINSONISM DRUGS,OTHER" },
  { tradeName: "CHLORAL-HYDRATE 500MG/5ML SYR", genericName: "CHLORAL HYDRATE 500MG/5ML SYR", drugType: "SEDATIVE-HYPNOTICS,NON-BARBITU" },
  { tradeName: "CLEXANE 20 MG/0.2 ML PS", genericName: "ENOXAPARIN 20 MG/0.2 ML PS", drugType: "HEPARIN AND RELATED PREPARATIO" },
  { tradeName: "CLEXANE 40 MG/0.4 ML PS", genericName: "ENOXAPARIN 40 MG/0.4 ML PS", drugType: "HEPARIN AND RELATED PREPARATIO" },
  { tradeName: "CLEXANE 60 MG/0.6 ML PS", genericName: "ENOXAPARIN 60 MG/0.6 ML PS", drugType: "HEPARIN AND RELATED PREPARATIO" },
  { tradeName: "CLOMID 50 MG TAB", genericName: "CLOMIPHENE CITRATE 50 MG TAB", drugType: "FERTILITY STIMULATING PREPARAT" },
  { tradeName: "CLONAZEPAM 0.5 TAB", genericName: "CLONAZEPAM 0.5 TAB", drugType: "ANTICONVULSANTS" },
  { tradeName: "DEPAKENE 500 MG CHRONO", genericName: "VALPROIC ACID 500 MG CHRONO", drugType: "ANTICONVULSANTS" },
  { tradeName: "DEPAKINE 200 MG TAB", genericName: "VALPROIC ACID 200 MG TAB", drugType: "ANTICONVULSANTS" },
  { tradeName: "DEPAKINE 200MG/ML ORAL SOL", genericName: "VALPROATE 200MG/ML ORAL SOL", drugType: "ANTICONVULSANTS" },
  { tradeName: "DEPAKINE 57.64 MG/ML SYRUP", genericName: "VALPROATE 57.64 MG/ML SYRUP", drugType: "ANTICONVULSANTS" },
  { tradeName: "DEXMEDETOMIDINE 100MCG/ML VIAL", genericName: "DEXMEDETOMIDINE 100MCG/ML VIAL", drugType: "SEDATIVE-HYPNOTICS,NON-BARBITU" },
  { tradeName: "DEXTROSE 25% AMP", genericName: "DEXTROSE 25% AMP", drugType: "IV SOLUTIONS: DEXTROSE-WATER" },
  { tradeName: "DEXTROSE 50% VIAL", genericName: "DEXTROSE 50% VIAL", drugType: "IV SOLUTIONS: DEXTROSE-WATER" },
  { tradeName: "DIAMICRON-MR 60 MG TAB", genericName: "GLICLAZIDE MR 60 MG TAB", drugType: "ANTIHYPERGLYCEMIC, INSULIN-REL" },
  { tradeName: "DIAZEPAM 5 MG/2.5 ML RECT SUPP", genericName: "DIAZEPAM 5 MG/2.5 ML RECT SUPP", drugType: "ANTI-ANXIETY DRUGS" },
  { tradeName: "DIGOXIN 0.05 MG/ML ELIXIR", genericName: "DIGOXIN 0.05 MG/ML ELIXIR", drugType: "DIGITALIS GLYCOSIDES" },
  { tradeName: "DIGOXIN 0.0625 MG TAB", genericName: "DIGOXIN 0.0625 MG TAB", drugType: "DIGITALIS GLYCOSIDES" },
  { tradeName: "DIGOXIN 0.25 MG TAB", genericName: "DIGOXIN 0.25 MG TAB", drugType: "DIGITALIS GLYCOSIDES" },
  { tradeName: "DIPRIVAN 1% (50 ML)", genericName: "PROPOFOL 1% (50 ML)", drugType: "GENERAL ANESTHETICS,INJECTABLE" },
  { tradeName: "DOBUJECT 250 MG VIAL", genericName: "DoBUTAmine 250 MG VIAL", drugType: "INOTROPIC DRUGS" },
  { tradeName: "DopAMINE 200 MG/5 ML VIAL", genericName: "DopAMINE 200 MG/5 ML VIAL", drugType: "ADRENERGIC AGENTS,CATECHOLAMIN" },
  { tradeName: "DUROGESIC 12 MCG PATCH", genericName: "FENTANYL 12 MCG PATCH", drugType: "OPIOID ANALGESICS" },
  { tradeName: "DUROGESIC 25 MCG PATCH", genericName: "FENTANYL 25 MCG PATCH", drugType: "OPIOID ANALGESICS" },
  { tradeName: "DUROGESIC 50 MCG PATCH", genericName: "FENTANYL 50 MCG PATCH", drugType: "OPIOID ANALGESICS" },
  { tradeName: "ELIQUIS 2.5 MG FILM COAT TABLET", genericName: "APIXABAN 2.5 MG FILM COAT TAB", drugType: "DIRECT FACTOR XA INHIBITORS" },
  { tradeName: "ENBREL 50 MG INJECTION", genericName: "ETANERCEPT 50 MG INJECTION", drugType: "ANTI-INFLAMMATORY TUMOR NECROS" },
  { tradeName: "EPANUTIN 100 MG CAP", genericName: "PHENYTOIN SODIUM 100 MG CAP", drugType: "ANTICONVULSANTS" },
  { tradeName: "EPANUTIN 30MG/5ML ORAL SUS", genericName: "PHENYTOIN 30MG/5ML ORAL SUS", drugType: "ANTICONVULSANTS" },
  { tradeName: "EPINEPHRINE 0.15 MG AUTOJECT", genericName: "EPINEPHRINE 0.15 MG AUTOJECT", drugType: "ANAPHYLAXIS THERAPY AGENTS" },
  { tradeName: "EPINEPHRINE 0.3 MG INJECTION", genericName: "EPINEPHRINE 0.3 MG INJECTION", drugType: "ANAPHYLAXIS THERAPY AGENTS" },
  { tradeName: "EPISTATUS 10MG/ML BUCCAL LIQ", genericName: "MIDAZOLAM 10MG/ML BUCCAL LIQ", drugType: "GENERAL ANESTHETICS,INJECTABLE" },
  { tradeName: "ESMERON (50 MG/5 ML) VIAL", genericName: "ROCURONIUM (50 MG/5 ML) VIAL", drugType: "NEUROMUSCULAR BLOCKING AGENTS" },
  { tradeName: "ESMOLOL 10 MG/ML VIAL", genericName: "ESMOLOL HCL 10 MG/ML VIAL", drugType: "BETA-ADRENERGIC BLOCKING AGENT" },
  { tradeName: "EVISTA 60 MG TAB", genericName: "RALOXIFENE HCL 60 MG TAB", drugType: "BONE RESORPTION INHIBITORS" },
  { tradeName: "FENtanyl 50 MCG/ML (AMP/10ML)", genericName: "FENtanyl 50 MCG/ML (AMP/10ML)", drugType: "OPIOID ANALGESIC, ANESTHETIC A" },
  { tradeName: "FENtanyl 50 MCG/ML AMP", genericName: "FENtanyl 50 MCG/ML AMP", drugType: "OPIOID ANALGESIC, ANESTHETIC A" },
  { tradeName: "FUROSEMIDE 2 MG/ML SUSPENSION", genericName: "FUROSEMIDE 2 MG/ML SUSPENSION", drugType: "LOOP DIURETICS" },
  { tradeName: "FUROSEMIDE 20 MG/5 ML ORAL SOL", genericName: "FUROSEMIDE 20 MG/5 ML ORAL SOL", drugType: "LOOP DIURETICS" },
  { tradeName: "GLUCOSE 30% 20ML VIAL", genericName: "DEXTROSE 30% 20ML VIAL", drugType: "IV SOLUTIONS: DEXTROSE-WATER" },
  { tradeName: "HEPARIN 5000 UNITS/ML VIAL", genericName: "HEPARIN 5000 UNITS/ML VIAL", drugType: "HEPARIN AND RELATED PREPARATIO" },
  { tradeName: "HYDROXYCARBAMIDE 500 MG CAP", genericName: "HYDROXYUREA 500 MG CAP", drugType: "ANTINEOPLASTIC - ALKYLATING AG" },
  { tradeName: "IMURAN 50 MG TAB", genericName: "AZATHIOPRINE 50 MG TAB", drugType: "IMMUNOSUPPRESSIVES" },
  { tradeName: "INDERAL 1 MG/ML AMP", genericName: "PROPRANOLOL 1 MG/ML AMP", drugType: "BETA-ADRENERGIC BLOCKING AGENT" },
  { tradeName: "INSULIN ACTRAPID VIAL", genericName: "INSULIN REGULAR VIAL", drugType: "INSULINS" },
  { tradeName: "INSULIN HUMALOG MIX 50/50 PEN", genericName: "INSULIN LIS PROTA/LISPRO 50/50", drugType: "INSULINS" },
  { tradeName: "INSULIN LANTUS SOLOSTAR", genericName: "INSULIN GLARGINE SOLOSTAR", drugType: "ANTIHYPERGLY,INSULIN,LONG ACT-" },
  { tradeName: "INSULIN LEVEMIR FLEXPEN", genericName: "INSULIN DETEMIR FLEXPEN", drugType: "ANTIHYPERGLY,INSULIN,LONG ACT-" },
  { tradeName: "INSULIN NOVOMIX 70/30 FLEXPEN", genericName: "INSULIN ASPART BIPHASIC 70/30", drugType: "INSULINS" },
  { tradeName: "INSULIN NOVORAPID FLEXPEN", genericName: "INSULIN ASPART FLEXPEN", drugType: "INSULINS" },
  { tradeName: "INSULIN TOUJEO SOLOSTAR", genericName: "INSULIN GLARGINE 300 UNITS/ML", drugType: "ANTIHYPERGLY,INSULIN,LONG ACT-" },
  { tradeName: "INSULIN TRESIBA FLEXTOUCH", genericName: "INSULIN DEGLUDEC FLEXTOUCH", drugType: "ANTIHYPERGLY,INSULIN,LONG ACT-" },
  { tradeName: "ISUPREL 0.2 MG/ML AMP", genericName: "ISOPROTERENOL 0.2 MG/ML AMP", drugType: "ADRENERGIC AGENTS,CATECHOLAMIN" },
  { tradeName: "KCL 15% IV", genericName: "POTASSIUM CHLORIDE 15% IV", drugType: "POTASSIUM REPLACEMENT" },
  { tradeName: "KETAMINE 50 MG/ML VIAL", genericName: "KETAMINE HCL 50 MG/ML VIAL", drugType: "GENERAL ANESTHETICS,INJECTABLE" },
  { tradeName: "LamiCTAL 100 MG TABLET", genericName: "LAMOTRIGINE 100 MG TABLET", drugType: "ANTICONVULSANTS" },
  { tradeName: "LamiCTAL 25 MG TABLET", genericName: "LAMOTRIGINE 25 MG TABLET", drugType: "ANTICONVULSANTS" },
  { tradeName: "LamiCTAL 50 MG TABLET", genericName: "LAMOTRIGINE 50 MG TABLET", drugType: "ANTICONVULSANTS" },
  { tradeName: "LANOXIN 0.5 MG/2 ML AMP", genericName: "DIGOXIN 0.5 MG/2 ML AMP", drugType: "DIGITALIS GLYCOSIDES" },
  { tradeName: "LASIX/FRUSOL 50 MG/5ML ORAL SOL", genericName: "FUROSEMIDE 50 MG/5 ML ORAL SOL", drugType: "LOOP DIURETICS" },
  { tradeName: "LEVOBUPIVACAINE 5 MG/ML AMP", genericName: "LEVOBUPIVACAINE 5 MG/ML AMP", drugType: "LOCAL ANESTHETICS" },
  { tradeName: "LEXOTANIL 1.5 MG TAB", genericName: "BROMAZEPAM 1.5 MG TAB", drugType: "ANTI-ANXIETY DRUGS" },
  { tradeName: "LEXOTANIL 3 MG TAB", genericName: "BROMAZEPAM 3 MG TAB", drugType: "ANTI-ANXIETY DRUGS" },
  { tradeName: "LIDOCAINE 1% (FREE) AMP", genericName: "LIDOCAINE 1% (FREE) AMP", drugType: "LOCAL ANESTHETICS" },
  { tradeName: "LIDOCAINE 2% (FREE) AMP", genericName: "LIDOCAINE 2% (FREE) AMP", drugType: "LOCAL ANESTHETICS" },
  { tradeName: "LIDOCAINE 2% (WP) VIAL", genericName: "LIDOCAINE 2% (WP) VIAL", drugType: "LOCAL ANESTHETICS" },
  { tradeName: "LIPITOR 10 MG TAB", genericName: "ATORVASTATIN CALCIUM 10 MG TAB", drugType: "LIPOTROPICS" },
  { tradeName: "LIPITOR 20 MG TAB", genericName: "ATORVASTATIN CALCIUM 20 MG TAB", drugType: "LIPOTROPICS" },
  { tradeName: "LIPITOR 40 MG TABLET", genericName: "ATORVASTATIN CALCIUM 40 MG TAB", drugType: "LIPOTROPICS" },
  { tradeName: "LIVAZO 2 MG TABLET", genericName: "PITAVASTATIN CALCIUM 2 MG TAB", drugType: "LIPOTROPICS" },
  { tradeName: "LORAZEPAM 4 Mg/Ml VIAL", genericName: "LORAZEPAM 4 Mg/Ml VIAL", drugType: "SEDATIVE-HYPNOTICS,NON-BARBITU" },
  { tradeName: "MAGNESIUM-SULFATE 10% AMP", genericName: "MAGNESIUM SULFATE 10% AMP", drugType: "MAGNESIUM SALTS REPLACEMENT" },
  { tradeName: "MAGNESIUM-SULFATE 50% VIAL", genericName: "MAGNESIUM SULFATE 50% VIAL", drugType: "MAGNESIUM SALTS REPLACEMENT" },
  { tradeName: "MARCAINE 0.5% SPINAL AMP", genericName: "BUPIVACAINE 0.5% SPINAL AMP", drugType: "LOCAL ANESTHETICS" },
  { tradeName: "METAlyse 10,000 UNITS VIAL", genericName: "TENECTEPLASE 10,000 UNITS VIAL", drugType: "THROMBOLYTIC ENZYMES" },
  { tradeName: "METHOTREXATE 2.5 MG TAB", genericName: "METHOTREXATE 2.5 MG TAB", drugType: "ANTINEOPLASTIC - ANTIMETABOLIT" },
  { tradeName: "METHOTREXATE 15MG/0.3ML INJ", genericName: "METHOTREXATE 15MG/0.3ML INJ", drugType: "ANTINEOPLASTIC - ANTIMETABOLIT" }
];

// Create searchable options for the dropdown
export const getMedicationOptions = () => {
  const options: { value: string; label: string; medication: Medication }[] = [];
  
  medications.forEach((med) => {
    // Add trade name option
    options.push({
      value: med.tradeName,
      label: `${med.tradeName} (${med.genericName})`,
      medication: med
    });
    
    // Add generic name option if different from trade name
    if (med.genericName !== med.tradeName) {
      options.push({
        value: med.genericName,
        label: `${med.genericName} (Generic)`,
        medication: med
      });
    }
  });
  
  return options.sort((a, b) => a.label.localeCompare(b.label));
};