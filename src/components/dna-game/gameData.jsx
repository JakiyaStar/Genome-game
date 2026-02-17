// DNA Base Pair data and level configurations

export const BASE_PAIRS = {
  A: { complement: 'T', name: 'Adenine', color: '#22d3ee', bgColor: 'from-cyan-500/20 to-cyan-600/10', borderColor: 'border-cyan-400/50' },
  T: { complement: 'A', name: 'Thymine', color: '#a78bfa', bgColor: 'from-violet-500/20 to-violet-600/10', borderColor: 'border-violet-400/50' },
  G: { complement: 'C', name: 'Guanine', color: '#34d399', bgColor: 'from-emerald-500/20 to-emerald-600/10', borderColor: 'border-emerald-400/50' },
  C: { complement: 'G', name: 'Cytosine', color: '#fb923c', bgColor: 'from-orange-500/20 to-orange-600/10', borderColor: 'border-orange-400/50' },
};

export const EDUCATIONAL_TIPS = [
  { title: "Base Pairing Rule", fact: "Adenine (A) always pairs with Thymine (T), and Guanine (G) always pairs with Cytosine (C). This is called Chargaff's rule!" },
  { title: "Hydrogen Bonds", fact: "A-T pairs are held together by 2 hydrogen bonds, while G-C pairs have 3, making G-C bonds stronger." },
  { title: "Double Helix", fact: "DNA's double helix structure was discovered by Watson and Crick in 1953, with crucial X-ray data from Rosalind Franklin." },
  { title: "DNA Length", fact: "If you stretched out all the DNA in one human cell, it would be about 2 meters (6 feet) long!" },
  { title: "The Genetic Code", fact: "Human DNA contains about 3 billion base pairs, but only about 1.5% codes for proteins." },
  { title: "DNA Replication", fact: "DNA replicates semi-conservatively — each new double helix contains one old strand and one new strand." },
  { title: "Purines & Pyrimidines", fact: "A and G are purines (two rings), while T and C are pyrimidines (one ring). A purine always pairs with a pyrimidine." },
  { title: "RNA Difference", fact: "In RNA, Thymine (T) is replaced by Uracil (U). So RNA base pairing is A-U and G-C." },
  { title: "Nucleotides", fact: "Each DNA nucleotide consists of a phosphate group, a deoxyribose sugar, and a nitrogenous base." },
  { title: "Antiparallel Strands", fact: "The two DNA strands run in opposite directions: one 5'→3' and the other 3'→5'. This is called antiparallel orientation." },
  { title: "DNA Packaging", fact: "DNA wraps around histone proteins to form nucleosomes, which coil into chromatin and condense into chromosomes." },
  { title: "Mutations", fact: "A single base pair change (point mutation) can alter a protein's function — like in sickle cell disease where A→T changes one amino acid." },
  { title: "Telomeres", fact: "Telomeres are repetitive DNA sequences (TTAGGG) at chromosome ends that protect against degradation during replication." },
  { title: "DNA Polymerase", fact: "DNA polymerase can add ~1,000 nucleotides per second in bacteria, with an error rate of only 1 in 10 billion bases!" },
  { title: "Mitochondrial DNA", fact: "Mitochondria have their own circular DNA (mtDNA) with about 16,500 base pairs, inherited only from your mother." },
  { title: "Epigenetics", fact: "Methyl groups can attach to cytosine bases (CpG sites) to silence genes without changing the DNA sequence itself." },
  { title: "The Human Genome", fact: "The Human Genome Project took 13 years (1990–2003) and cost ~$2.7 billion to sequence all human DNA." },
  { title: "Junk DNA?", fact: "About 98.5% of DNA doesn't code for proteins, but much of it has regulatory functions — it's not really 'junk'!" },
  { title: "DNA in All Life", fact: "Nearly all living organisms use DNA. Some viruses use RNA instead, like SARS-CoV-2 and influenza." },
  { title: "CRISPR", fact: "CRISPR-Cas9 lets scientists edit specific DNA sequences, revolutionizing genetics, medicine, and agriculture." },
];

// Generate level configurations
export const generateLevels = () => {
  const levels = [];
  for (let i = 1; i <= 5; i++) {
    const pairs = Math.min(2 + Math.floor((i - 1) / 2), 12);
    const timeLimit = Math.max(120 - (i - 1) * 4, 30);
    const bonusMultiplier = 1 + (i - 1) * 0.15;
    
    levels.push({
      level: i,
      pairs,
      totalCards: pairs * 2,
      timeLimit,
      bonusMultiplier: Math.round(bonusMultiplier * 100) / 100,
      tip: EDUCATIONAL_TIPS[i - 1],
    });
  }
  return levels;
};

export const LEVELS = generateLevels();

// Generate shuffled cards for a level
export const generateCards = (level) => {
  const config = LEVELS[level - 1];
  const bases = ['A', 'T', 'G', 'C'];
  const cards = [];
  
  for (let i = 0; i < config.pairs; i++) {
    const base = bases[i % 4];
    const complement = BASE_PAIRS[base].complement;
    const pairId = `pair-${i}`;
    
    cards.push(
      { id: `${pairId}-a`, base, pairId, isFlipped: false, isMatched: false },
      { id: `${pairId}-b`, base: complement, pairId, isFlipped: false, isMatched: false }
    );
  }
  
  // Fisher-Yates shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  
  return cards;
};