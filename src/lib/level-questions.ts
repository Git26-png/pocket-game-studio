import type { Question, Subject } from "@/lib/questions";

export type Difficulty = "Easy" | "Medium" | "Professor";
export type LeveledQuestion = Question & { difficulty: Exclude<Difficulty, "Easy"> };
type Raw = [string, string[], number, string];

const build = (subject: Subject, prefix: string, difficulty: LeveledQuestion["difficulty"], rows: Raw[]): LeveledQuestion[] =>
  rows.map(([q, choices, answer, explain], index) => ({
    id: `${prefix}${index + 1}`,
    subject,
    difficulty,
    q,
    choices,
    answer,
    explain,
  }));

const mediumMath: Raw[] = [
  ["A function f(x)=x²−4x+1 is translated 3 units right and 2 units up. What is the new vertex form?", ["(x−5)²−1", "(x−1)²+2", "(x−5)²+2", "(x−3)²−2"], 0, "Complete the square: f(x)=(x−2)²−3, so its vertex is (2,−3). Translating right 3 and up 2 gives vertex (5,−1), hence y=(x−5)²−1."],
  ["A sequence is arithmetic, with a₄=11 and a₉=31. What is the sum of its first 12 terms?", ["252", "276", "300", "264"], 0, "The common difference is (31−11)/5=4, so a₁=11−3·4=−1 and a₁₂=−1+11·4=43. The sum is 12(−1+43)/2=252."],
  ["A fair die is rolled twice. Given that the sum is at least 10, what is the probability that a six appeared?", ["5/6", "2/3", "1/2", "1/3"], 0, "The eligible ordered outcomes are (4,6),(5,5),(5,6),(6,4),(6,5),(6,6): six outcomes. A six appears in five, so the probability is 5/6."],
  ["For x>0, the curve y=x+4/x has a minimum at which x-value?", ["2", "4", "√2", "1"], 0, "By AM-GM, x+4/x ≥ 2√(x·4/x)=4, with equality when x=4/x, so x=2."],
  ["A circle has centre (2,−1) and passes through (5,3). What is its equation?", ["(x−2)²+(y+1)²=25", "(x+2)²+(y−1)²=25", "(x−2)²+(y+1)²=5", "(x−5)²+(y−3)²=25"], 0, "The radius squared is (5−2)²+(3+1)²=9+16=25. Use (x−h)²+(y−k)²=r²."],
];

const professorMath: Raw[] = [
  ["For which real values of k does x²−(k+2)x+2k=0 have two distinct positive roots?", ["k>0 and k≠2", "k≥0", "k<0", "all real k"], 0, "The roots have sum k+2 and product 2k. Both are positive when the product and sum are positive, requiring k>0; distinct roots require discriminant (k+2)²−8k=(k−2)²>0, so k≠2."],
  ["A differentiable function has f′(x)=(x−1)²(x+2). How many stationary points are points of inflection?", ["Exactly one", "None", "Two", "Both"], 0, "At x=1 the derivative touches zero without changing sign because of the even factor, so the graph has a stationary inflection. At x=−2 the derivative changes from negative to positive, giving a local minimum."],
  ["How many distinct arrangements of the letters in MISSISSIPPI have no two I's adjacent?", ["7350", "8400", "12600", "5040"], 0, "Arrange the non-I letters M(1), S(4), P(2): 7!/(4!2!)=105 ways. They create 8 gaps; choose 4 for the identical I's: C(8,4)=70. Total 105·70=7350."],
  ["A geometric sequence has positive terms, a₁=3 and a₄=24. What is a₁+a₂+a₃+a₄?", ["45", "39", "51", "63"], 0, "Since a₄=3r³=24, r=2. The terms are 3, 6, 12, 24 and their sum is 45."],
  ["The line y=mx−1 is tangent to y=x². What is the sum of all possible values of m?", ["0", "2", "−2", "1"], 0, "Tangency means x²=mx−1 has a repeated root. Its discriminant m²−4 must be zero, so m=±2 and their sum is 0."],
];

const mediumScience: Raw[] = [
  ["A 0.20 kg object moving at 6 m/s is brought to rest in 0.30 s. What is the magnitude of the average resultant force?", ["4 N", "2 N", "20 N", "40 N"], 0, "Impulse gives FΔt=mΔv, so |F|=0.20·6/0.30=4 N."],
  ["A solution contains 0.50 mol solute in 2.0 L. It is diluted to a final volume of 5.0 L. What is its new concentration?", ["0.10 mol/L", "0.25 mol/L", "0.20 mol/L", "1.25 mol/L"], 0, "Moles stay constant during dilution. The new concentration is n/V=0.50/5.0=0.10 mol/L."],
  ["In a cross AaBb × AaBb, with independent assortment and complete dominance, what fraction show both recessive phenotypes?", ["1/16", "1/8", "3/16", "1/4"], 0, "Each recessive phenotype occurs with probability 1/4. Independence gives (1/4)(1/4)=1/16."],
  ["A 12 V supply is connected to a 4 Ω resistor in series with a parallel pair of 6 Ω and 3 Ω. What is the total current?", ["2 A", "1 A", "3 A", "4 A"], 0, "The parallel pair has resistance (6·3)/(6+3)=2 Ω. Total resistance is 4+2=6 Ω, so I=12/6=2 A."],
  ["A wave travels at 340 m/s and has frequency 850 Hz. What is its wavelength?", ["0.40 m", "2.5 m", "490 m", "0.25 m"], 0, "Using v=fλ gives λ=340/850=0.40 m."],
];

const professorScience: Raw[] = [
  ["A 0.10 mol sample of a weak monoprotic acid is diluted to 1.0 L. If Ka=1.0×10⁻⁵, estimate its pH using [H⁺]≈√(KaC).", ["3.00", "2.00", "5.00", "11.00"], 0, "C=0.10 M, so [H⁺]≈√(10⁻⁵·10⁻¹)=10⁻³ M and pH≈3.00."],
  ["For an enzyme following Michaelis–Menten kinetics, what are v/Vmax at substrate concentrations [S]=Km and [S]=2Km?", ["1/2 and 2/3", "1/3 and 1/2", "1/2 and 3/4", "2/3 and 3/4"], 0, "Michaelis–Menten gives v/Vmax=[S]/(Km+[S]). At Km it is 1/2; at 2Km it is 2/3."],
  ["A 2.0 kg object is lifted 5.0 m. If 80% of the supplied energy becomes gravitational potential energy, how much energy was supplied? Use g=10 m/s².", ["125 J", "100 J", "80 J", "12.5 J"], 0, "The gain in potential energy is mgh=2·10·5=100 J. This is 80% of the supplied energy, so E=100/0.8=125 J."],
  ["For N₂+3H₂⇌2NH₃, what happens to the equilibrium position if pressure is increased at constant temperature?", ["It shifts toward NH₃", "It shifts toward N₂ and H₂", "It does not shift", "The equilibrium constant increases"], 0, "There are four gas moles on the left and two on the right. Higher pressure favours the side with fewer gas particles. The equilibrium constant is unchanged at constant temperature."],
  ["A DNA coding strand reads 5′-ATG GAA TAA-3′. Which peptide is encoded, using standard codons?", ["Met–Glu", "Met–Glu–Stop as three amino acids", "Tyr–Leu", "Met–Lys"], 0, "The mRNA is 5′-AUG GAA UAA-3′. AUG codes methionine, GAA glutamate, and UAA is a stop signal, not an amino acid."],
];

const mediumCS: Raw[] = [
  ["A sorted array of 1,000,000 items is searched with binary search. If each comparison takes 3 μs, about how long do 20 comparisons require?", ["60 μs", "3000 μs", "3 μs", "3,000,000 μs"], 0, "Binary search needs about log₂(1,000,000)≈20 comparisons. At 3 μs each, that is about 60 μs."],
  ["A hash table has load factor α=0.75 and uses separate chaining. What does α represent?", ["Entries divided by buckets", "Buckets divided by entries", "Collision probability exactly 75%", "The maximum chain length"], 0, "For chaining, the load factor is n/m: number of stored entries divided by number of buckets. It is not itself an exact collision probability."],
  ["A program sorts n records with merge sort, then performs n binary searches. What is the total asymptotic time?", ["O(n log n)", "O(n²)", "O(log n)", "O(n)"], 0, "Merge sort costs O(n log n); n binary searches cost O(n log n). Adding the costs remains O(n log n)."],
  ["A classifier has precision 0.80 and recall 0.50. What is its F1 score?", ["0.615", "0.650", "0.400", "0.750"], 0, "F1=2PR/(P+R)=2·0.8·0.5/(0.8+0.5)=0.8/1.3≈0.615."],
  ["A process has four independent stages with success probabilities 0.9, 0.8, 0.5 and 0.95. What is the probability the whole process succeeds?", ["0.342", "0.712", "0.500", "0.855"], 0, "All stages must succeed, so multiply: 0.9·0.8·0.5·0.95=0.342."],
];

const professorCS: Raw[] = [
  ["A recurrence is T(n)=2T(n/2)+n log₂n, with T(1)=Θ(1). What is its asymptotic solution?", ["Θ(n log²n)", "Θ(n log n)", "Θ(n²)", "Θ(log²n)"], 0, "At each of log n levels, the total combine work is Θ(n log(n/2ʲ)); summing these levels gives Θ(n log²n)."],
  ["In a directed graph, every vertex has equal in-degree and out-degree. Which statement must hold for any subset of vertices?", ["The number of edges leaving the subset equals the number entering it", "Every vertex has even in-degree", "The graph is acyclic", "Every component has exactly one cycle"], 0, "Summing out-degree minus in-degree over a vertex subset cancels all internal edges. Since each vertex is balanced, the remaining crossing edges must balance too."],
  ["A database transaction reads x=10, another transaction writes x=20 and commits, and the first then reads x=20. Which isolation anomaly is shown?", ["Non-repeatable read", "Dirty write", "Phantom read", "Lost update"], 0, "The same row returns different values on repeated reads within one transaction: a non-repeatable read."],
  ["A cryptographic hash outputs 256 bits. Assuming ideal behaviour, approximately how many random hashes are needed for a 50% chance of a collision?", ["2¹²⁸", "2²⁵⁶", "2¹²⁷", "2⁵⁰"], 0, "The birthday bound gives a collision probability near 50% after roughly √(2²⁵⁶)=2¹²⁸ samples."],
  ["A model uses a feature that directly reveals the target during training, but that feature is unavailable at deployment. What is the central problem?", ["Target leakage and training-serving skew", "High bias only", "Class balancing", "Under-sampling"], 0, "The model learned information that will not exist at prediction time. This is leakage and creates a training-serving mismatch; the feature should be removed or reconstructed legitimately."],
];

const mediumHistory: Raw[] = [
  ["Why did the 1946 Burns Constitution matter in the Gold Coast's constitutional development?", ["It expanded African representation while retaining strong British executive control", "It immediately granted full independence", "It abolished the Legislative Council", "It created the United Nations trusteeship"], 0, "The Burns Constitution increased African representation in the Legislative Council but did not transfer full executive authority; it was a reform step, not independence."],
  ["A historian compares two newspapers from opposing political groups that report the same protest differently. What is the best first method?", ["Compare their claims with independent records and examine each paper's purpose", "Assume the older account is accurate", "Average the two accounts", "Discard both sources"], 0, "Source criticism considers provenance, purpose and perspective, then tests claims against independent evidence rather than treating bias as automatic falsity."],
  ["Which change most directly distinguished the Atlantic revolutions from many earlier dynastic rebellions?", ["They increasingly justified authority through popular sovereignty and written constitutional rights", "They rejected all political ideas", "They restored feudal obligations", "They were led only by monarchs"], 0, "Atlantic revolutionary movements drew on Enlightenment arguments about popular sovereignty, representation and rights, often institutionalized in constitutions."],
  ["A country's exports rise after a new railway opens, but exports had already been increasing. What evidence best tests whether the railway caused an additional increase?", ["Compare trends with similar regions not served by the railway", "Use only the year after opening", "Assume sequence proves cause", "Ignore pre-railway data"], 0, "A comparison group and pre-existing trends help estimate what would have happened without the railway, reducing the risk of confusing correlation with causation."],
  ["Why is the claim that the Berlin Conference itself drew every modern African border misleading?", ["Many borders were fixed later through bilateral agreements and conquest", "No borders were discussed afterward", "African states drew all borders at the conference", "The conference took place after decolonization"], 0, "The conference set rules for European claims and accelerated partition, but many specific boundaries were negotiated later, often without African participation."],
];

const professorHistory: Raw[] = [
  ["A source written by a colonial official calls a tax protest 'a spontaneous riot'; a petition from organizers describes planned resistance. What is the strongest historical conclusion?", ["The accounts reflect different positions; investigate planning and official framing using corroborating evidence", "The official account is neutral because it is administrative", "The petition proves every protester had one motive", "One source must be entirely fabricated"], 0, "Both sources have perspectives and purposes. Compare dates, records, witnesses and material evidence before deciding what each can establish."],
  ["A historian argues that a treaty caused a war because the war followed it. What is the key weakness?", ["Chronology alone does not establish causation; mechanisms and alternative causes must be tested", "Treaties cannot influence wars", "Wars always begin before treaties", "The argument uses too many primary sources"], 0, "Temporal sequence is necessary but insufficient for causation. The claim needs a plausible mechanism and consideration of other contributing conditions."],
  ["Which evidence would most strongly support the claim that a policy changed everyday life, rather than only official rhetoric?", ["A consistent pattern in local records, household evidence and testimony across affected communities", "A single celebratory speech", "The law's title", "A later leader's slogan"], 0, "Multiple independent sources closer to lived experience can show implementation and effects, distinguishing policy language from actual social change."],
  ["Two censuses use different definitions of 'urban'. What should a historian do before comparing urbanization rates?", ["Check and harmonize definitions, or explain why direct comparison is invalid", "Compare percentages without qualification", "Use only the larger figure", "Assume the definitions stayed constant"], 0, "Changing categories can create apparent trends. The data must be made comparable or limitations clearly stated."],
  ["A historian finds that a reform followed a protest, but similar reforms were already being debated. What interpretation is most defensible?", ["The protest may have accelerated or reshaped reform; assess decision records and counterfactual timing", "The protest had no influence", "The protest was certainly the sole cause", "The reform must have been accidental"], 0, "Historical causation is often multi-factorial. Evidence about deliberations and timing can test whether protest was a catalyst without claiming it was the only cause."],
];

export const LEVEL_QUESTIONS: LeveledQuestion[] = [
  ...build("Core Mathematics", "mm", "Medium", mediumMath),
  ...build("Core Mathematics", "mp", "Professor", professorMath),
  ...build("Integrated Science", "sm", "Medium", mediumScience),
  ...build("Integrated Science", "sp", "Professor", professorScience),
  ...build("Computer Science & AI", "cm", "Medium", mediumCS),
  ...build("Computer Science & AI", "cp", "Professor", professorCS),
  ...build("World History & Critical Reasoning", "hm", "Medium", mediumHistory),
  ...build("World History & Critical Reasoning", "hp", "Professor", professorHistory),
];
