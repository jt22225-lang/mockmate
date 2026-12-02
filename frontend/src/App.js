import { useState, useRef, useEffect } from "react";
import Terms from "./Terms";
import Privacy from "./Privacy";
import Footer from "./Footer";
import HowItWorks from "./HowItWorks";
import FAQ from "./FAQ";
import Examples from "./Examples";
import Auth from "./Auth";
import Dashboard from "./Dashboard";
import { supabase } from "./supabaseClient";
import SharedQuiz from "./SharedQuiz";

const STAGES = { LANDING: "landing", INPUT: "input", LOADING: "loading", QUIZ: "quiz", RESULTS: "results", RECALL_QUIZ: "recall_quiz", RECALL_RESULTS: "recall_results", CASE_STUDY: "case_study" };
const API_URL = "https://mockmate-backend-production.up.railway.app";
const DIFFICULTIES = {
  easy:   { label: "Easy",   color: "#22c55e", desc: "Basic recall & definitions" },
  medium: { label: "Medium", color: "#f59e0b", desc: "Understanding & application" },
  hard:   { label: "Hard",   color: "#ef4444", desc: "Analysis & critical thinking" },
};
const STUDY_MODES = {
  mcq:             { label: "MCQ Quiz",      icon: "📝", desc: "Multiple choice with instant scoring" },
  "active-recall": { label: "Active Recall", icon: "✍️", desc: "Write answers — AI grades them" },
  "case-study":    { label: "Case Study",    icon: "🔬", desc: "Scenario-based critical thinking" },
};
const TIMEOUT_MS = 60000;
const PREMADE_TOPICS = [
  { id: "biology", icon: "🧬", label: "GCSE Biology", text: `GCSE Biology — AQA/OCR/Edexcel. Use precise mark-scheme terminology throughout.\n\nCell Biology: Eukaryotic cells (plant and animal) vs prokaryotic cells (bacteria — no membrane-bound nucleus, smaller ribosomes). Osmosis is the net movement of water molecules across a partially permeable membrane down a water potential gradient. Active transport moves substances against a concentration gradient, requiring ATP from respiration. Mitosis produces two genetically identical daughter cells for growth and repair; meiosis produces four genetically unique gametes.\n\nInfection and Response: Pathogens include bacteria (produce toxins), viruses (replicate inside cells), fungi, and protists. Non-specific defences: skin, mucus, cilia, stomach acid. Specific immune response: phagocytes engulf pathogens (phagocytosis); lymphocytes produce antibodies complementary to specific pathogen antigens. Vaccines introduce dead or weakened pathogens to stimulate memory cell production without causing disease. Antibiotics kill bacteria but cannot treat viruses.\n\nBioenergetics: Photosynthesis equation: 6CO2 + 6H2O → C6H12O6 + 6O2 (using light energy). Limiting factors of photosynthesis: light intensity, CO2 concentration, temperature — each can independently cap the rate. Aerobic respiration: C6H12O6 + 6O2 → 6CO2 + 6H2O + ATP. Anaerobic respiration in muscle: glucose → lactic acid. Oxygen debt must be repaid after exercise.\n\nHomeostasis and Response: Negative feedback maintains internal conditions (blood glucose, body temperature, water levels). Blood glucose regulation: insulin (secreted by beta cells of pancreas) lowers blood glucose by stimulating glycogen synthesis; glucagon (alpha cells) raises it by stimulating glycogen breakdown. Reflex arc: receptor → sensory neuron → relay neuron (spinal cord) → motor neuron → effector.\n\nInheritance: Alleles are different versions of a gene. Dominant alleles are expressed even in heterozygotes; recessive alleles only expressed when homozygous. Genotype is the allele combination; phenotype is the observable characteristic. Punnett squares predict inheritance ratios. Cystic fibrosis is autosomal recessive; Huntington's disease is autosomal dominant. Natural selection: organisms with beneficial variations have greater reproductive success, passing alleles to offspring — over generations this changes allele frequencies.\n\nEcology: Trophic levels: producer → primary consumer → secondary consumer → tertiary consumer. Energy is lost between levels (respiration, heat, waste) — typically only 10% transferred. The carbon cycle involves photosynthesis (removing CO2), respiration, decomposition, and combustion. Biodiversity is measured using the Simpson's Diversity Index; higher biodiversity increases ecosystem stability.` },
  { id: "chemistry", icon: "⚗️", label: "GCSE Chemistry", text: `GCSE Chemistry — AQA/OCR/Edexcel. Use precise mark-scheme terminology throughout.\n\nAtomic Structure and the Periodic Table: Relative atomic mass is a weighted average accounting for isotope abundance. Electron configuration determines chemical properties and group placement. Group 1 alkali metals increase in reactivity down the group (outer electron further from nucleus, less energy needed to remove it). Group 7 halogens decrease in reactivity down the group (electron gained further from nucleus, less attraction). Transition metals have variable oxidation states and form coloured compounds.\n\nBonding and Structure: Ionic bonding: metal transfers electrons to non-metal, forming oppositely charged ions held in a giant ionic lattice by electrostatic forces. High melting points, conducts electricity when molten or dissolved. Covalent bonding: non-metals share electron pairs. Simple molecular structures (low melting points, poor conductors). Giant covalent structures like diamond (each C bonded to 4 others — very hard, high melting point) and graphite (layers of hexagonal rings, delocalised electrons allow electrical conduction). Metallic bonding: lattice of positive ions surrounded by a sea of delocalised electrons — conducts electricity, malleable.\n\nQuantitative Chemistry: Moles = mass ÷ Mr. Concentration (mol/dm3) = moles ÷ volume (dm3). Atom economy = (mass of desired product ÷ total mass of products) × 100. Percentage yield = (actual yield ÷ theoretical yield) × 100. Balancing equations ensures conservation of mass (Avogadro).\n\nChemical Changes and Energy: Exothermic reactions release energy to surroundings (negative enthalpy change). Endothermic reactions absorb energy (positive enthalpy change). Activation energy is the minimum energy required for a reaction to occur. Bond breaking requires energy; bond making releases energy. Electrolysis: at cathode (negative electrode), positive ions gain electrons (reduction); at anode (positive electrode), negative ions lose electrons (oxidation).\n\nRates and Equilibrium: Collision theory: rate increases when collision frequency or energy increases. Catalysts provide an alternative reaction pathway with lower activation energy. Le Chatelier's principle: if equilibrium is disturbed, the system shifts to oppose the change. Haber process (N2 + 3H2 ⇌ 2NH3): high pressure favours products (fewer moles of gas); 450°C is a compromise — lower temperature favours products but reaction rate too slow.\n\nOrganic Chemistry: Alkanes are saturated (all C-C single bonds); alkenes are unsaturated (C=C double bond, decolourise bromine water). Addition polymerisation: alkene monomers join to form a polymer, C=C breaks. Crude oil is a mixture of hydrocarbons separated by fractional distillation based on boiling point. Cracking breaks long-chain alkanes into shorter alkanes and alkenes using heat and a catalyst.` },
  { id: "physics", icon: "⚡", label: "GCSE Physics", text: `GCSE Physics — AQA/OCR/Edexcel. Use precise mark-scheme terminology throughout.\n\nForces and Motion: Resultant force is the single force that has the same effect as all forces combined — a non-zero resultant causes acceleration (F = ma). Newton's Third Law: forces act in equal and opposite pairs on different objects. Momentum = mass × velocity; in a closed system, total momentum is conserved before and after a collision. Stopping distance = thinking distance + braking distance; affected by speed, road conditions, driver reaction time. Hooke's Law: extension is directly proportional to force up to the limit of proportionality (F = ke).\n\nEnergy: Kinetic energy = ½mv². Gravitational potential energy = mgh (g = 9.8 N/kg on Earth). Specific heat capacity: energy needed to raise 1 kg of a substance by 1°C (E = mcΔT). Efficiency = useful energy output ÷ total energy input; energy is always conserved but some is dissipated as heat. Power = energy transferred ÷ time (W = J/s).\n\nWaves: Transverse waves: oscillations perpendicular to direction of energy transfer (EM waves, water waves). Longitudinal waves: oscillations parallel to direction of transfer (sound). Wave speed = frequency × wavelength (v = fλ). The electromagnetic spectrum (radio, microwave, infrared, visible, UV, X-ray, gamma) all travel at 3 × 10⁸ m/s in a vacuum. Refraction occurs due to a change in wave speed at a boundary.\n\nElectricity: Ohm's Law: V = IR (for ohmic conductors at constant temperature). In series circuits: current is the same throughout; voltages add up; total resistance = sum of individual resistances. In parallel circuits: voltage is the same across each branch; currents add up; total resistance is less than the smallest branch resistance. Electrical power P = IV = I²R. The National Grid uses step-up transformers to reduce current (and energy loss) for long-distance transmission, then step-down transformers for consumers.\n\nMagnetism and Electromagnetism: The motor effect: a current-carrying conductor in a magnetic field experiences a force (F = BIL); direction given by Fleming's left-hand rule. Electromagnetic induction: a changing magnetic field induces an EMF in a conductor; transformers use this principle. Transformer equation: Vp/Vs = Np/Ns.\n\nAtomic Structure and Radioactivity: Alpha (α) particles: helium nuclei, stopped by paper, highly ionising, short range in air. Beta (β) particles: fast electrons, stopped by 3mm aluminium. Gamma (γ) rays: electromagnetic radiation, reduced by thick lead. Nuclear fission: a heavy nucleus (uranium-235 or plutonium-239) splits after absorbing a neutron, releasing energy and further neutrons — chain reaction. Nuclear fusion: two light nuclei (hydrogen isotopes) join to release much more energy per kg than fission. Half-life: the time for activity or number of unstable nuclei to halve.` },
  { id: "history", icon: "🏛️", label: "World History", text: `GCSE/A-Level World History. Use precise historical terminology and distinguish between causes, consequences, and significance.\n\nCauses of WWI (1914): Long-term underlying causes — MAIN: Militarism (arms race, especially Anglo-German naval rivalry); Alliance systems (Triple Entente: Britain, France, Russia vs Triple Alliance: Germany, Austria-Hungary, Italy); Imperialism (competition for colonies creating tension); Nationalism (ethnic groups seeking self-determination, pan-Slavism in the Balkans). Short-term trigger: assassination of Archduke Franz Ferdinand (28 June 1914) set off the alliance chain reaction through a series of ultimatums. The Schlieffen Plan required Germany to fight on two fronts. Distinguish trigger from underlying cause in evaluation questions.\n\nWWI and the Treaty of Versailles (1919): Trench warfare produced a bloody stalemate on the Western Front. USA entered 1917, tipping the balance. Treaty of Versailles: Article 231 — the War Guilt Clause blamed Germany entirely; reparations set at £6.6 billion; Rhineland demilitarised; Germany lost Alsace-Lorraine, Polish Corridor, all colonies; army limited to 100,000 men. The League of Nations was established but the USA refused to join, fatally weakening it.\n\nRise of Hitler and the Nazi State: Weimar Republic's instability: hyperinflation of 1923 (reparations payments, French occupation of the Ruhr), Great Depression from 1929 (6 million unemployed by 1932) destroyed confidence in democracy. Hitler's appeals: blamed defeat on the 'stab in the back' myth, promised restoration of German greatness, scapegoated Jews and communists. Nazi propaganda controlled all media; the SS and Gestapo enforced terror. The Holocaust: systematic genocide of approximately 6 million Jews via ghettos, Einsatzgruppen, and extermination camps (Auschwitz, Treblinka).\n\nWWII (1939-1945): Appeasement policy (Munich Agreement 1938 — Sudetenland given to Hitler) emboldened rather than deterred aggression. Key turning points: Battle of Britain (1940), Operation Barbarossa (June 1941 — opened Eastern Front, overstretching Germany), Stalingrad (1942-43 — German defeat marked the turning point), D-Day (6 June 1944). Atomic bombs dropped on Hiroshima and Nagasaki (August 1945).\n\nThe Cold War (1945-1991): Ideological conflict between US capitalism and Soviet communism. Truman Doctrine (1947): US would support free peoples resisting communism. Marshall Plan (1947): $13 billion US aid to rebuild Western Europe and prevent communist spread. Key flashpoints: Berlin Blockade (1948-49), Korean War (1950-53), Cuban Missile Crisis (1962) — the closest the Cold War came to nuclear conflict. Détente in the 1970s reduced tensions. Reagan's arms race and Gorbachev's glasnost/perestroika reforms led to the USSR's collapse in 1991.` },
  { id: "computer-science", icon: "💻", label: "Computer Science", text: `GCSE Computer Science — AQA/OCR. Use precise technical terminology throughout.\n\nAlgorithms and Computational Thinking: Decomposition: breaking a complex problem into smaller, manageable sub-problems. Abstraction: removing unnecessary detail to focus on the essential features. Algorithms must be precise, unambiguous, and finite. Big O notation measures time complexity: O(1) constant; O(log n) logarithmic — binary search; O(n) linear — linear search; O(n log n) — merge sort; O(n²) quadratic — bubble sort. Binary search requires a sorted list and repeatedly halves the search space, making it far more efficient than linear search for large datasets.\n\nSorting Algorithms: Bubble sort: repeatedly compares adjacent pairs and swaps if out of order — O(n²), simple but inefficient. Merge sort: divide-and-conquer — split list in half recursively until single elements, then merge in sorted order — O(n log n), efficient but requires more memory. Insertion sort: builds a sorted list one element at a time — efficient for nearly-sorted data.\n\nData Representation: Binary to denary: sum of place values (128, 64, 32, 16, 8, 4, 2, 1). Hexadecimal (base 16) uses digits 0-9 and A-F; one hex digit represents exactly 4 bits (a nibble). Two's complement represents negative binary numbers. Character encoding: ASCII uses 7 bits for 128 characters; Unicode (UTF-8, UTF-16) supports international characters. Image resolution = pixel width × pixel height; colour depth = bits per pixel; file size = resolution × colour depth. Lossless compression (run-length encoding) preserves all data; lossy compression (JPEG, MP3) permanently removes data.\n\nComputer Systems: CPU components: ALU (performs arithmetic/logic operations), Control Unit (fetches, decodes, executes instructions), registers (Program Counter, Accumulator, Memory Address Register, Memory Data Register). Fetch-Decode-Execute cycle: PC sends address to MAR → fetched from RAM into MDR → CIR decodes → ALU executes → PC increments. Cache memory is faster than RAM; more cache improves performance. RAM (volatile, temporary storage) vs ROM (non-volatile, stores boot instructions).\n\nNetworks and Security: LAN (local area network) vs WAN (wide area network — e.g. the internet). TCP/IP model layers: Application (HTTP, FTP, DNS), Transport (TCP/UDP), Internet (IP addressing, routing), Link (MAC addresses, physical transmission). SQL injection: attacker inserts malicious SQL code into an input field to manipulate the database. Prevention: parameterised queries (prepared statements). Symmetric encryption uses the same key to encrypt and decrypt. Asymmetric encryption uses a public key to encrypt and a private key to decrypt — used in HTTPS.\n\nDatabases: A relational database stores data in tables with rows (records) and columns (fields). Primary key: uniquely identifies each record. Foreign key: links to the primary key of another table. SQL queries: SELECT fields FROM table WHERE condition ORDER BY field; JOIN combines data from multiple tables.` },
  { id: "geography", icon: "🌍", label: "Geography", text: `GCSE Geography — AQA/Edexcel/OCR. Use precise geographical terminology and refer to named case studies.\n\nTectonic Hazards: Plate boundaries: convergent (collision/subduction — creates fold mountains and ocean trenches, e.g., Himalayas; volcanoes on subduction zones, e.g., Mount St Helens); divergent (constructive — magma fills gap, e.g., Mid-Atlantic Ridge, Iceland); transform/conservative (plates slide past — earthquakes only, e.g., San Andreas Fault). Case study contrasts: Nepal earthquake 2015 (LIC — high death toll 9,000+, poor infrastructure, limited emergency response) vs Christchurch 2011 (HIC — lower death toll 185, better building codes, rapid response). Primary effects are immediate; secondary effects follow over time.\n\nRivers: Erosion processes: hydraulic action (force of water), abrasion (rocks scraping bed and banks), attrition (rocks grinding against each other, becoming smaller and rounder), solution (soluble rocks dissolved). Transportation: traction (large boulders rolled), saltation (pebble-sized particles bouncing), suspension (fine particles carried), solution (dissolved material). Upper course: high gradient, vertical erosion, V-shaped valleys, interlocking spurs, waterfalls. Middle course: lateral erosion, meanders develop. Lower course: deposition dominant, wide floodplain, oxbow lakes, levees, deltas. Hard engineering (concrete, dams) vs soft engineering (floodplain zoning, afforestation) — evaluate costs, benefits, and sustainability.\n\nUrbanisation and Development: Push factors (poverty, lack of services in rural areas) and pull factors (jobs, services in cities) drive rural-urban migration. Megacities exceed 10 million people. LIC urban challenges: squatter settlements (favelas, slums) — lack of clean water, sanitation, security. HICs face suburbanisation, counter-urbanisation, inner-city decline, and gentrification. Sustainable urban living: congestion charging, renewable energy, green spaces.\n\nDevelopment: HDI (Human Development Index) combines GNI per capita, life expectancy, and education. Demographic Transition Model: Stage 1 (high birth rate, high death rate — pre-industrial); Stage 2 (death rate falls); Stage 3 (birth rate falls); Stage 4 (both low — HICs); Stage 5 (birth rate may fall below death rate). Development gap caused by: trade inequalities, debt, corruption, conflict, landlocked location. Trade vs aid vs investment as strategies: trade creates dependency-free growth; aid can create dependency; FDI brings jobs but profits may leave. Multiplier effect: investment creates jobs → increased spending → further growth.\n\nClimate Change: Enhanced greenhouse effect — CO2 (fossil fuels), methane (livestock, landfill), nitrous oxide (agriculture) trap outgoing radiation. Effects: sea level rise (thermal expansion + ice melt), more frequent extreme weather events, coral bleaching, disruption to ecosystems and food security. Mitigation (reducing emissions): renewable energy, carbon capture, international agreements (Paris Agreement). Adaptation (managing effects): sea walls, flood-resistant buildings, drought-resistant crops.` },
  { id: "economics", icon: "💰", label: "Economics", text: `GCSE/A-Level Economics. Use precise economic terminology and support arguments with economic theory.\n\nSupply and Demand: The demand curve slopes downward (inverse relationship between price and quantity demanded). Shifts in demand (not movements along): income, tastes, prices of substitutes and complements, expectations, population. Supply curve slopes upward. Shifts in supply: costs of production, technology, government subsidies/taxes, number of firms. Equilibrium: market clears at the price where quantity demanded equals quantity supplied. Government price controls: price ceiling below equilibrium causes shortage; price floor above equilibrium causes surplus.\n\nPrice Elasticity of Demand (PED): PED = % change in quantity demanded ÷ % change in price. |PED| > 1 = elastic (luxury goods, many substitutes, non-urgent — small price rise causes proportionally larger fall in demand). |PED| < 1 = inelastic (necessities, few substitutes, addictive goods). Revenue implications: raising price on inelastic goods increases total revenue; raising price on elastic goods reduces it. Income elasticity of demand (YED): positive for normal goods; negative for inferior goods.\n\nMarket Failure: Occurs when the free market allocates resources inefficiently. Negative externalities (e.g., pollution): social cost exceeds private cost — market over-produces. Government response: taxes (Pigouvian tax), regulations, tradeable permits. Positive externalities (e.g., education, healthcare): social benefit exceeds private benefit — market under-provides. Government response: subsidies, direct provision. Public goods: non-excludable and non-rival (e.g., national defence, street lighting) — free-rider problem means market will not provide them. Information failure causes under/over-consumption.\n\nMacroeconomics: Aggregate demand (AD) = Consumption + Investment + Government spending + (Exports - Imports). Aggregate supply (AS) = total output all firms willing to produce. Fiscal policy: government changes taxation and spending to influence AD. Expansionary fiscal policy (tax cuts/spending rises) increases AD but may cause inflation and higher borrowing. Monetary policy: Bank of England sets base interest rate to control inflation (2% target). Lower interest rates reduce borrowing costs, boost consumption and investment, but risk inflation and housing bubbles. The multiplier: an initial injection into the economy leads to a larger final increase in national income (size depends on marginal propensity to consume).\n\nInternational Trade: Comparative advantage: countries should specialise in goods with lowest opportunity cost, even if they have absolute advantage in all goods — trade allows both to benefit. Free trade increases choice and lowers prices for consumers but may harm domestic industries. Protectionism: tariffs (tax on imports), quotas (quantity limits), subsidies to domestic firms, embargoes. Exchange rates: depreciation of sterling makes exports cheaper and imports more expensive — may improve trade balance (J-curve effect — initial worsening before improvement).` },
  { id: "psychology", icon: "🧠", label: "Psychology", text: `GCSE/A-Level Psychology — AQA. Use precise psychological terminology and refer to named studies with dates.\n\nSocial Influence: Conformity (Asch, 1951): 75% of participants conformed at least once in line judgment tasks. Types: compliance (public change, private disagreement), identification (adopt behaviour while in group role), internalisation (genuine private change — most lasting). Informational social influence: conforming because you believe others are correct (ambiguous situations). Normative social influence: conforming to gain approval and avoid rejection. Variables affecting conformity: group size, unanimity, task difficulty. Milgram's obedience study (1963): 65% of participants administered 450V maximum shocks to a confederate under instructions from an authority figure. Factors: uniform, legitimate authority, proximity, buffers between participant and victim. Situational vs dispositional explanations — Milgram emphasised situational; Zimbardo's Stanford Prison Experiment supported situational factors but has been heavily criticised for lack of ecological validity.\n\nMemory: Multi-Store Model (Atkinson and Shiffrin, 1968): Sensory Register (all modalities, high capacity, brief duration — less than 1 second); STM (7±2 chunks capacity, 15-30 seconds duration without rehearsal, primarily acoustic encoding); LTM (unlimited capacity and duration, primarily semantic encoding). Transfer from STM to LTM requires maintenance or elaborative rehearsal. Working Memory Model (Baddeley and Hitch, 1974): Central Executive (attentional control); Phonological Loop (inner voice + inner ear — verbal information); Visuospatial Sketchpad (visual and spatial information); Episodic Buffer (integrates information, links to LTM). Forgetting: interference theory (proactive: old memories interfere with new; retroactive: new interfere with old); retrieval failure (absence of context or state cues — encoding specificity principle). Loftus and Palmer (1974): leading questions (verb choice: 'smashed' vs 'hit') alter eyewitness testimony — implications for police interviews and courtroom evidence.\n\nAttachment: Bowlby's monotropic theory: infants biologically programmed to form one primary attachment (monotropy) within a critical/sensitive period (first 2.5 years); this forms an internal working model that shapes future relationships. Ainsworth's Strange Situation (1970): Secure (65% — distressed at separation, easily comforted); Insecure-avoidant (20% — show little distress, avoid caregiver); Insecure-resistant (15% — very distressed, not easily comforted). Romanian orphan studies (Rutter et al.): children adopted before 6 months showed near-normal development; those adopted after 6 months showed disinhibited attachment and developmental delays — supports critical period hypothesis.\n\nPsychopathology: Phobias: acquired through classical conditioning (Little Albert — Watson and Rayner, 1920); maintained through operant conditioning (negative reinforcement — avoidance reduces anxiety). Treated with systematic desensitisation (gradual exposure + relaxation response) or flooding. Depression: Beck's cognitive triad — negative views of self, world, and future. Treated with CBT (challenges negative automatic thoughts and cognitive distortions). OCD: genetic factors (COMT gene), neural factors (excess serotonin activity, abnormal activity in basal ganglia and orbitofrontal cortex). Treated with SSRIs (increase serotonin availability) and/or ERP (exposure and response prevention).` },
];

const generateQuiz = async (text, pdfBase64, difficulty, count, studyMode = "mcq") => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(API_URL + "/api/generate", {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, pdfBase64, difficulty, count, mode: studyMode }),
    });
    if (!res.ok) {
      const e = await res.json().catch(() => ({}));
      const errObj = e && e.error;
      const errType = errObj && errObj.type ? errObj.type : (typeof errObj === "string" ? errObj : "");
      const status = res.status;
      if (status === 429 || errType === "rate_limit_error") throw new Error("rate_limit");
      if (status === 413 || (errType && errType.includes("too_large"))) throw new Error("too_large");
      if (status >= 500) throw new Error("server_error");
      throw new Error(typeof errObj === "string" ? errObj : ("Server error " + status));
    }
    const data = await res.json();
    if (studyMode === "case-study") {
      if (!data.caseStudy) throw new Error("No case study returned — please try again.");
      return { type: "case-study", data: data.caseStudy };
    } else {
      if (!Array.isArray(data.questions) || data.questions.length === 0) throw new Error("No questions returned — please try again.");
      return { type: studyMode, data: data.questions };
    }
  } catch (e) {
    if (e.name === "AbortError") throw new Error("Request timed out. Try fewer questions or a shorter text.");
    throw e;
  } finally {
    clearTimeout(timeoutId);
  }
};

const gradeAnswer = async (question, modelAnswer, keyPoints, studentAnswer) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(API_URL + "/api/grade-answer", {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, modelAnswer, keyPoints, studentAnswer }),
    });
    if (!res.ok) throw new Error("Grading failed — please try again.");
    return await res.json();
  } catch (e) {
    if (e.name === "AbortError") throw new Error("Grading timed out — please try again.");
    throw e;
  } finally {
    clearTimeout(timeoutId);
  }
};

const font = "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif";

function makeBase(dark) {
  const bg       = dark ? "#0f0f1a" : "#f7f6f2";
  const card     = dark ? "#1a1a2e" : "#ffffff";
  const surface  = dark ? "#111125" : "#fafaf8";
  const border   = dark ? "#2a2a45" : "#d0cfc8";
  const primary  = dark ? "#e8e6f2" : "#1a1a2e";
  const muted    = dark ? "#9ca3b0" : "#666";
  const faint    = dark ? "#5a5a7a" : "#aaa";
  const btnBg    = dark ? "#e8e6f2" : "#1a1a2e";
  const btnColor = dark ? "#0f0f1a" : "#ffffff";
  return {
    page: { minHeight: "100vh", background: bg, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 24px 60px", fontFamily: font, border: "none" },
    wrap: { maxWidth: "680px", width: "100%", border: "none" },
    header: { paddingBottom: "16px", marginBottom: "36px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" },
    logo: { fontSize: "22px", fontWeight: "700", color: primary, letterSpacing: "-0.5px" },
    logoSub: { fontSize: "12px", color: faint, letterSpacing: "2px", textTransform: "uppercase", marginTop: "2px" },
    tagline: { fontSize: "12px", color: faint, fontStyle: "italic" },
    h2: { fontSize: "20px", fontWeight: "700", color: primary, marginBottom: "6px" },
    sub: { color: muted, fontSize: "14px", marginBottom: "28px", lineHeight: 1.6 },
    label: { fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: primary, marginBottom: "8px", display: "block", fontWeight: "600" },
    tabs: { display: "flex", marginBottom: "18px", border: "none", borderRadius: "6px", overflow: "hidden" },
    tab: (on) => ({ flex: 1, padding: "10px", background: on ? primary : card, color: on ? btnColor : muted, fontSize: "13px", cursor: "pointer", border: "none", fontFamily: font, fontWeight: on ? "600" : "400", transition: "all 0.18s" }),
    textarea: { width: "100%", minHeight: "200px", background: card, border: "none", borderRadius: "6px", padding: "16px", color: primary, fontSize: "14px", fontFamily: font, resize: "vertical", outline: "none", lineHeight: 1.8, boxSizing: "border-box" },
    dropzone: (drag) => ({ width: "100%", minHeight: "150px", background: drag ? (dark ? "#1e1e38" : "#f0eeea") : surface, border: `2px dashed ${drag ? primary : border}`, borderRadius: "6px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", boxSizing: "border-box", padding: "28px", transition: "all 0.2s" }),
    chip: { display: "flex", alignItems: "center", gap: "10px", background: dark ? "#1e1e38" : "#f0f0f8", border: `1px solid ${dark ? "#2e2e55" : "#c0c0d8"}`, borderRadius: "6px", padding: "10px 14px", marginTop: "12px" },
    chipName: { color: primary, fontSize: "13px", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
    chipX: { color: faint, background: "none", border: "none", cursor: "pointer", fontSize: "16px" },
    diffRow: { display: "flex", gap: "10px", marginBottom: "22px" },
    diffBtn: (active) => ({ flex: 1, padding: "14px 10px", borderRadius: "6px", cursor: "pointer", fontFamily: font, transition: "all 0.18s", textAlign: "center", background: active ? primary : card, border: "none", color: active ? btnColor : (dark ? "#ccc" : "#444") }),
    diffLabel: (active, color) => ({ fontSize: "14px", fontWeight: "700", display: "block", marginBottom: "3px", color: active ? color : "inherit" }),
    diffDesc: { fontSize: "11px", opacity: 0.7, lineHeight: 1.4 },
    countRow: { display: "flex", gap: "8px", marginBottom: "4px" },
    countBtn: (on) => ({ padding: "9px 18px", borderRadius: "6px", border: "none", background: on ? primary : card, color: on ? btnColor : muted, fontSize: "14px", cursor: "pointer", fontFamily: font, fontWeight: on ? "600" : "400" }),
    countHint: { fontSize: "12px", color: "#f59e0b", marginBottom: "24px", marginTop: "8px" },
    divider: { borderTop: `1px solid ${border}`, margin: "24px 0" },
    btn: { width: "100%", padding: "14px", background: btnBg, border: "none", borderRadius: "6px", color: btnColor, fontSize: "15px", fontWeight: "600", cursor: "pointer", fontFamily: font, letterSpacing: "0.3px" },
    btnOutline: { width: "100%", padding: "13px", background: "transparent", border: `1.5px solid ${dark ? "#4a4a7a" : "#1a1a2e"}`, borderRadius: "6px", color: dark ? "#e8e6f2" : "#1a1a2e", fontSize: "14px", fontWeight: "600", cursor: "pointer", fontFamily: font, marginTop: "10px" },
    err: { color: "#c0392b", fontSize: "13px", marginTop: "10px", lineHeight: 1.55, padding: "10px 14px", background: dark ? "#2a1515" : "#fdf0ee", border: `1px solid ${dark ? "#5a2a2a" : "#f0c0b8"}`, borderRadius: "6px" },
    meta: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" },
    metaText: { fontSize: "12px", color: muted, letterSpacing: "1px", textTransform: "uppercase" },
    diffPill: (color) => ({ fontSize: "11px", padding: "3px 10px", borderRadius: "20px", border: `1px solid ${color}`, color, letterSpacing: "1px", textTransform: "uppercase", fontWeight: "600" }),
    barWrap: { height: "3px", background: border, borderRadius: "2px", marginBottom: "30px", overflow: "hidden" },
    barFill: (pct) => ({ height: "100%", background: primary, borderRadius: "2px", width: `${pct}%`, transition: "width 0.4s ease" }),
    qnum: { fontSize: "12px", color: faint, marginBottom: "8px", letterSpacing: "1px", textTransform: "uppercase" },
    qtext: { fontSize: "19px", color: primary, lineHeight: 1.65, marginBottom: "24px", fontWeight: "600" },
    opt: { width: "100%", padding: "13px 18px", marginBottom: "10px", borderRadius: "6px", border: "none", background: card, color: dark ? "#ccc" : "#333", fontSize: "15px", textAlign: "left", cursor: "pointer", fontFamily: font, transition: "all 0.15s", display: "flex", alignItems: "center", gap: "12px" },
    optC: { background: dark ? "#0f2a1a" : "#f0faf4", border: "none", color: dark ? "#4ade80" : "#166534" },
    optW: { background: dark ? "#2a0f0f" : "#fdf2f2", border: "none", color: dark ? "#f87171" : "#991b1b" },
    optF: { opacity: 0.35, cursor: "default" },
    optLetter: (state) => ({ width: "26px", height: "26px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "700", flexShrink: 0, background: state === "correct" ? "#22c55e" : state === "wrong" ? "#ef4444" : (dark ? "#252545" : "#f0eeea"), color: state === "correct" || state === "wrong" ? "#fff" : (dark ? "#9ca3b0" : "#888") }),
    scoreBox: { background: dark ? "#1a1a3e" : "#1a1a2e", border: dark ? "1px solid #2a2a55" : "none", borderRadius: "8px", padding: "28px", textAlign: "center", marginBottom: "28px" },
    scoreNum: { fontSize: "48px", fontWeight: "700", color: "#fff", lineHeight: 1 },
    scoreDenom: { fontSize: "20px", color: "#888", marginLeft: "4px" },
    scoreLabel: { fontSize: "12px", color: "#888", letterSpacing: "2px", textTransform: "uppercase", marginTop: "6px" },
    scorePct: { fontSize: "14px", color: "#aaa", marginTop: "6px" },
    verdict: { fontSize: "16px", color: "#fff", marginTop: "10px", fontStyle: "italic" },
    revItem: (ok) => ({ padding: "14px 16px", borderRadius: "6px", marginBottom: "8px", background: ok ? (dark ? "#0f2a1a" : "#f0faf4") : (dark ? "#2a0f0f" : "#fdf2f2"), border: `1px solid ${ok ? (dark ? "#1a5a2a" : "#bbf7d0") : (dark ? "#5a1a1a" : "#fecaca")}` }),
    revQ: (ok) => ({ fontSize: "14px", fontWeight: "600", color: ok ? (dark ? "#4ade80" : "#166534") : (dark ? "#f87171" : "#991b1b"), marginBottom: ok ? 0 : "4px" }),
    revA: { fontSize: "13px", color: muted },
    pageOuter: { minHeight: "100vh", background: bg, display: "flex", flexDirection: "column", fontFamily: font, border: "none" },
    pageInner: { flex: 1, display: "flex", justifyContent: "center", padding: "40px 24px 60px", border: "none" },
    modeBtn: (active) => ({ flex: 1, padding: "14px 10px", borderRadius: "6px", cursor: "pointer", fontFamily: font, transition: "all 0.18s", textAlign: "center", background: active ? primary : card, border: "none", color: active ? btnColor : (dark ? "#ccc" : "#444") }),
  };
}

const LETTERS = ["A", "B", "C", "D"];

function LoadingScreen({ count, difficulty, elapsed, dark = false }) {
  const base = makeBase(dark);
  const tips = [
    "Tip: Start with 5-10 questions for a quick study session.",
    "Tip: Use Hard mode before exams to really test yourself.",
    "Tip: Paste a specific chapter for better questions.",
    "Tip: Retake the same quiz to track improvement.",
  ];
  const tip = tips[Math.floor(elapsed / 8) % tips.length];
  const dotActive = dark ? "#e8e6f2" : "#1a1a2e";
  const dotInactive = dark ? "#2a2a45" : "#ddd";
  const tipBg = dark ? "#1a1a2e" : "#fff";
  const tipBorder = dark ? "#2a2a45" : "#e0deda";
  const tipColor = dark ? "#9ca3b0" : "#888";
  return (
    <div style={base.page}><div style={base.wrap}>
      <div style={base.header}>
        <div><div style={base.logo}>MockMate</div><div style={base.logoSub}>Mock Exam Generator</div></div>
        <div style={base.tagline}>Your revision. Your rules.</div>
      </div>
      <div style={{ textAlign: "center", padding: "50px 0" }}>
        <div style={{ fontSize: "32px", marginBottom: "20px", display: "inline-block", animation: "spin 1.2s linear infinite", color: dark ? "#e8e6f2" : "#1a1a2e" }}>◌</div>
        <div style={base.h2}>Generating your quiz...</div>
        <div style={{ ...base.sub, marginBottom: "8px" }}>Creating {count} {DIFFICULTIES[difficulty] ? DIFFICULTIES[difficulty].label.toLowerCase() : ""} questions</div>
        <div style={{ fontSize: "13px", color: tipColor, marginBottom: "28px" }}>
          {elapsed}s elapsed · {count === 20 ? "can take up to 120 seconds" : difficulty === "medium" ? "can take up to 60 seconds" : count >= 15 ? "larger sets take 15-25 seconds" : "usually takes 5-15 seconds"}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "32px" }}>
          {[0,1,2,3,4].map(i => (
            <div key={i} style={{ width: "8px", height: "8px", borderRadius: "50%", background: elapsed > i * 3 ? dotActive : dotInactive, transition: "background 0.4s" }} />
          ))}
        </div>
        {elapsed >= 6 && (
          <div style={{ background: tipBg, border: `1px solid ${tipBorder}`, borderRadius: "8px", padding: "14px 20px", fontSize: "13px", color: tipColor, fontStyle: "italic", maxWidth: "400px", margin: "0 auto" }}>{tip}</div>
        )}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div></div>
  );
}

function QuizPreview() {
  const previewOpts = [
    { letter: "A", text: "The nucleus",   correct: false },
    { letter: "B", text: "Mitochondria",  correct: true  },
    { letter: "C", text: "The ribosome",  correct: false },
    { letter: "D", text: "The cell wall", correct: false },
  ];
  return (
    <div style={{ background: "#fff", borderRadius: "12px", border: "1.5px solid #e0deda", overflow: "hidden", boxShadow: "0 8px 32px rgba(26,26,46,0.10)", maxWidth: "480px", margin: "0 auto", fontFamily: font }}>
      <div style={{ background: "#f0eeea", padding: "10px 16px", display: "flex", alignItems: "center", gap: "6px", borderBottom: "1px solid #e0deda" }}>
        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ef4444" }} />
        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f59e0b" }} />
        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#22c55e" }} />
        <div style={{ flex: 1, background: "#e0deda", borderRadius: "4px", padding: "3px 10px", marginLeft: "8px" }}>
          <span style={{ fontSize: "11px", color: "#999" }}>mockmate.co.uk</span>
        </div>
      </div>
      <div style={{ padding: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <span style={{ fontSize: "11px", color: "#aaa", letterSpacing: "1px", textTransform: "uppercase" }}>Question 3 of 10</span>
          <span style={{ fontSize: "11px", padding: "2px 9px", borderRadius: "20px", border: "1px solid #f59e0b", color: "#f59e0b", letterSpacing: "1px", textTransform: "uppercase", fontWeight: "600" }}>Medium</span>
        </div>
        <div style={{ height: "3px", background: "#e0deda", borderRadius: "2px", marginBottom: "20px" }}>
          <div style={{ height: "100%", width: "30%", background: "#1a1a2e", borderRadius: "2px" }} />
        </div>
        <div style={{ fontSize: "16px", fontWeight: "700", color: "#1a1a2e", marginBottom: "18px", lineHeight: 1.5 }}>
          What is the powerhouse of the cell?
        </div>
        {previewOpts.map(opt => (
          <div key={opt.letter} style={{ padding: "11px 15px", marginBottom: "8px", borderRadius: "6px", border: `1.5px solid ${opt.correct ? "#22c55e" : "#d0cfc8"}`, background: opt.correct ? "#f0faf4" : "#fff", display: "flex", alignItems: "center", gap: "10px", opacity: !opt.correct ? 0.45 : 1 }}>
            <span style={{ width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "700", flexShrink: 0, background: opt.correct ? "#22c55e" : "#f0eeea", color: opt.correct ? "#fff" : "#888" }}>{opt.letter}</span>
            <span style={{ fontSize: "14px", color: opt.correct ? "#166534" : "#555" }}>{opt.text}</span>
            {opt.correct && <span style={{ marginLeft: "auto", color: "#22c55e", fontSize: "15px" }}>✓</span>}
          </div>
        ))}
        <div style={{ marginTop: "18px", padding: "14px 16px", background: "#f0f4ff", border: "1px solid #c0d8f0", borderRadius: "8px", display: "flex", gap: "10px", alignItems: "flex-start" }}>
          <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "2px" }}>💡</span>
          <div>
            <div style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a3a7a", marginBottom: "5px" }}>Explanation</div>
            <div style={{ fontSize: "12px", color: "#1e3a7a", lineHeight: 1.6 }}>Mitochondria is the powerhouse of the cell, responsible for producing ATP through aerobic respiration to provide energy for cellular functions.</div>
          </div>
        </div>
        <div style={{ marginTop: "12px", padding: "14px 16px", background: "#fffbf0", border: "1px solid #f0c060", borderRadius: "8px", display: "flex", gap: "10px", alignItems: "flex-start" }}>
          <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "2px" }}>🎯</span>
          <div>
            <div style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#92400e", marginBottom: "5px" }}>Examiner Tip</div>
            <div style={{ fontSize: "12px", color: "#92400e", lineHeight: 1.6 }}>Strong answers will link mitochondria to both ATP production and energy provision, not just describe its organelles.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LandingScreen({ onTryNow, onPickTopic, onLogin, user, onDashboard, dark, toggleDark }) {
  const primary = "#1a1a2e";
  const faint = "#aaa";
  return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2", fontFamily: font, padding: "40px 24px 80px" }}>
      <style>{`
        @media (max-width: 480px) { .topic-grid { grid-template-columns: 1fr !important; } }
        .topic-btn:hover { border-color: #1a1a2e !important; background: #f0eeea !important; }
        .try-btn:hover { background: #2d2d4e !important; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(26,26,46,0.22) !important; }
      `}</style>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <div style={{ borderBottom: "2px solid #1a1a2e", paddingBottom: "16px", marginBottom: "44px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: "22px", fontWeight: "700", color: primary, letterSpacing: "-0.5px" }}>MockMate</div>
            <div style={{ fontSize: "12px", color: "#888", letterSpacing: "2px", textTransform: "uppercase", marginTop: "2px" }}>Mock Exam Generator</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ fontSize: "12px", color: faint, fontStyle: "italic" }}>Your revision. Your rules.</div>
            <button onClick={toggleDark} title={dark ? "Light mode" : "Dark mode"} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "18px", padding: "2px 4px", lineHeight: 1 }}>{dark ? "☀️" : "🌙"}</button>
            {user ? (
              <button onClick={onDashboard} title={"Dashboard (" + user.email + ")"} style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#1a1a2e", color: "#fff", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "700", fontFamily: "system-ui, sans-serif", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {(user.user_metadata && user.user_metadata.full_name ? user.user_metadata.full_name.split(" ")[0][0] : user.email[0]).toUpperCase()}
              </button>
            ) : (
              <button onClick={onLogin} style={{ padding: "6px 14px", background: "transparent", border: "1.5px solid #1a1a2e", borderRadius: "6px", color: "#1a1a2e", fontSize: "12px", fontWeight: "600", cursor: "pointer", fontFamily: font }}>Log In</button>
            )}
          </div>
        </div>
        <div style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", color: "#f59e0b", fontWeight: "700", marginBottom: "14px" }}>
          Turn any topic into an AI quiz game in seconds.
        </div>
        <h1 style={{ fontSize: "clamp(28px, 5vw, 40px)", fontWeight: "700", color: primary, lineHeight: 1.2, margin: "0 0 18px 0" }}>
          The fastest way to revise.<br />Test yourself, not just read.
        </h1>
        <p style={{ fontSize: "16px", color: "#666", lineHeight: 1.75, margin: "0 0 36px 0", maxWidth: "520px" }}>
          Paste your notes or upload a PDF and MockMate instantly builds a real mock exam — questions, multiple choice answers, scoring, and a full review. Built by a student who needed this himself.
        </p>
        <button className="try-btn" onClick={onTryNow} style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "17px 40px", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: "8px", fontSize: "17px", fontWeight: "700", cursor: "pointer", fontFamily: font, letterSpacing: "0.3px", marginBottom: "52px", boxShadow: "0 4px 16px rgba(26,26,46,0.18)", transition: "all 0.18s" }}>
          Try It Now <span style={{ fontSize: "20px" }}>→</span>
        </button>
        <div style={{ marginBottom: "52px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#bbb", marginBottom: "14px", textAlign: "center" }}>What it looks like in action</div>
          <QuizPreview />
        </div>
        <div style={{ borderTop: "1px solid #e0deda", margin: "0 0 40px 0" }} />
        <FounderStory />
        <div style={{ borderTop: "1px solid #e0deda", margin: "0 0 40px 0" }} />
        <Features />
        <div style={{ borderTop: "1px solid #e0deda", margin: "0 0 40px 0" }} />
        <div style={{ fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#888", marginBottom: "10px", fontWeight: "600" }}>No notes? No problem.</div>
        <h2 style={{ fontSize: "24px", fontWeight: "700", color: primary, margin: "0 0 8px 0" }}>Pick a topic, play a quiz right now.</h2>
        <p style={{ fontSize: "14px", color: "#888", margin: "0 0 28px 0", lineHeight: 1.65 }}>Choose from our ready-made subjects — no notes needed. Just pick and go.</p>
        <div className="topic-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {PREMADE_TOPICS.map(topic => (
            <button key={topic.id} className="topic-btn" onClick={() => onPickTopic(topic)} style={{ padding: "16px 18px", background: "#fff", border: "1.5px solid #e0deda", borderRadius: "8px", cursor: "pointer", fontFamily: font, textAlign: "left", display: "flex", alignItems: "center", gap: "12px", transition: "all 0.18s" }}>
              <span style={{ fontSize: "22px" }}>{topic.icon}</span>
              <span style={{ fontSize: "14px", fontWeight: "600", color: primary }}>{topic.label}</span>
              <span style={{ marginLeft: "auto", color: "#bbb", fontSize: "14px" }}>→</span>
            </button>
          ))}
        </div>
        <div style={{ marginTop: "60px", textAlign: "center", fontSize: "12px", color: "#ccc", lineHeight: 1.7 }}>
          Built by a student who needed this tool himself.<br />mockmate.co.uk
        </div>
      </div>
    </div>
  );
}

function Features() {
  const features = [
    { icon: "📝", title: "Paste Notes or Upload PDF", desc: "Instantly turn any study material into a real mock exam" },
    { icon: "📊", title: "Choose Your Difficulty", desc: "Easy (basic recall), Medium (understanding & application), Hard (analysis & critical thinking)" },
    { icon: "🔢", title: "Set Question Count", desc: "Generate 5, 10, 15, or 20 questions — your choice" },
    { icon: "👤", title: "Create an Account", desc: "Sign up free. No credit card needed." },
    { icon: "💾", title: "Save Your Quizzes", desc: "Keep your generated quizzes for later review and practice" },
    { icon: "🔄", title: "Retake This Quiz", desc: "Practice the same quiz again to track progress and improve weak areas" },
    { icon: "📈", title: "Change Difficulty", desc: "Revisit old quizzes at a harder difficulty level to challenge yourself" },
    { icon: "🔗", title: "Share with Friends", desc: "Get a shareable link to send quizzes to classmates and study buddies" },
    { icon: "✅", title: "Full Quiz Review", desc: "See all your answers, the correct answers, and detailed explanations" },
    { icon: "🎯", title: "Multiple Study Modes", desc: "Toggle between quiz mode (test yourself) and study mode (learn with answers visible)" },
  ];

  return (
    <div style={{ marginBottom: "60px" }}>
      <style>{`
        @media (max-width: 768px) {
          .features-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#f59e0b", fontWeight: "700", marginBottom: "8px" }}>
          Everything you need
        </div>
        <h2 style={{ fontSize: "28px", fontWeight: "700", color: "#1a1a2e", margin: "0", lineHeight: 1.2 }}>Revise smarter with MockMate</h2>
      </div>
      <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px", maxWidth: "900px", margin: "0 auto" }}>
        {features.map((feature, idx) => (
          <div key={idx} style={{ background: "#fafaf8", borderRadius: "8px", padding: "24px", border: "1px solid #f0eeea" }}>
            <div style={{ fontSize: "32px", marginBottom: "12px" }}>{feature.icon}</div>
            <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#1a1a2e", margin: "0 0 8px 0", lineHeight: 1.3 }}>{feature.title}</h3>
            <p style={{ fontSize: "14px", color: "#888", margin: "0", lineHeight: 1.5 }}>{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FounderStory() {
  const primary = "#1a1a2e";
  const muted = "#666";
  return (
    <div style={{ background: "linear-gradient(135deg, #f0f9ff 0%, #f0f4ff 100%)", borderRadius: "12px", padding: "48px 40px", marginBottom: "60px" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "700", color: primary, margin: "0 0 20px 0", lineHeight: 1.2 }}>Made by a student for students</h2>
      <p style={{ fontSize: "15px", color: muted, lineHeight: 1.8, margin: "0 0 16px 0", maxWidth: "700px" }}>
        I built MockMate because exam revision was killing me. I'd spend hours making notes, then hours more trying to make practice questions that actually resembled real exams. This tool was supposed to solve <em>my</em> problem. Now it's helping hundreds of students like you ace their exams.
      </p>
      <p style={{ fontSize: "15px", color: muted, lineHeight: 1.8, margin: "0", maxWidth: "700px" }}>
        I'm still learning, still building, and still studying myself. MockMate is free because the best way to grow is to get it into as many hands as possible — and gather feedback from real students. Use it, share it, and let me know how I can make it better.
      </p>
    </div>
  );
}

function StudyModeSelector({ value, onChange, dark = false }) {
  const base = makeBase(dark);
  return (
    <div>
      <label style={base.label}>Study Mode</label>
      <div style={{ display: "flex", gap: "10px", marginBottom: "22px" }}>
        {Object.entries(STUDY_MODES).map(([key, val]) => (
          <button key={key} onClick={() => onChange(key)} style={base.modeBtn(value === key)}>
            <span style={{ fontSize: "20px", display: "block", marginBottom: "5px" }}>{val.icon}</span>
            <span style={{ fontSize: "13px", fontWeight: "700", display: "block", marginBottom: "3px" }}>{val.label}</span>
            <span style={{ fontSize: "11px", opacity: 0.7, lineHeight: 1.35, display: "block" }}>{val.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ActiveRecallQuiz({ questions, onComplete, dark = false }) {
  const base = makeBase(dark);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(""));
  const [grading, setGrading] = useState(false);
  const [results, setResults] = useState([]);
  const [err, setErr] = useState("");
  const currentAnswer = answers[idx] || "";
  const submitAnswer = async () => {
    if (currentAnswer.trim().length < 10) { setErr("Please write at least a sentence before submitting."); return; }
    setErr(""); setGrading(true);
    try {
      const grade = await gradeAnswer(questions[idx].question, questions[idx].modelAnswer, questions[idx].keyPoints || [], currentAnswer);
      const newResults = [...results, { ...grade, question: questions[idx].question, studentAnswer: currentAnswer, modelAnswer: questions[idx].modelAnswer }];
      setResults(newResults);
      window.scrollTo(0, 0);
      if (idx + 1 >= questions.length) { onComplete(newResults); }
      else { setIdx(i => i + 1); }
    } catch (e) { setErr("Grading error: " + e.message); }
    finally { setGrading(false); }
  };
  const q = questions[idx];
  return (
    <div>
      <div style={base.meta}>
        <span style={base.metaText}>Question {idx + 1} of {questions.length}</span>
        <span style={{ fontSize: "11px", padding: "3px 10px", borderRadius: "20px", border: "1px solid #7c3aed", color: "#7c3aed", letterSpacing: "1px", textTransform: "uppercase", fontWeight: "600" }}>✍️ Active Recall</span>
      </div>
      <div style={base.barWrap}><div style={base.barFill(((idx + 1) / questions.length) * 100)} /></div>
      <div style={base.qnum}>Q{idx + 1}</div>
      <div style={base.qtext}>{q.question}</div>
      <label style={base.label}>Your Answer</label>
      <textarea style={{ ...base.textarea, minHeight: "140px", marginBottom: "8px" }} placeholder="Write your answer here in 2-4 sentences..." value={currentAnswer} onChange={e => { const a = [...answers]; a[idx] = e.target.value; setAnswers(a); setErr(""); }} disabled={grading} />
      {err && <div style={base.err}>{err}</div>}
      <button style={{ ...base.btn, marginTop: "12px", opacity: grading ? 0.7 : 1 }} onClick={submitAnswer} disabled={grading}>
        {grading ? "Grading your answer..." : idx + 1 >= questions.length ? "Submit & See Results →" : "Submit Answer →"}
      </button>
      {grading && <div style={{ textAlign: "center", marginTop: "12px", fontSize: "13px", color: dark ? "#9ca3b0" : "#888", fontStyle: "italic" }}>AI is marking your answer...</div>}
    </div>
  );
}

function ActiveRecallResults({ results, onNewQuiz, onRestart, dark = false }) {
  const base = makeBase(dark);
  const avg = Math.round(results.reduce((s, r) => s + (r.score || 0), 0) / results.length);
  const verdict = avg >= 80 ? "Excellent recall." : avg >= 60 ? "Good understanding." : avg >= 40 ? "More revision recommended." : "Significant revision needed.";
  return (
    <div>
      <div style={base.scoreBox}>
        <div><span style={base.scoreNum}>{avg}</span><span style={base.scoreDenom}>/100</span></div>
        <div style={base.scoreLabel}>Average Score</div>
        <div style={base.scorePct}>✍️ Active Recall · {results.length} questions</div>
        <div style={base.verdict}>{verdict}</div>
      </div>
      <div style={base.h2}>Detailed Feedback</div>
      <div style={{ marginBottom: "28px", marginTop: "16px" }}>
        {results.map((r, i) => (
          <div key={i} style={{ ...base.revItem(r.score >= 60), marginBottom: "16px" }}>
            <div style={{ ...base.revQ(r.score >= 60), marginBottom: "8px" }}>{r.score >= 60 ? "✓" : "✗"} Q{i + 1}: {r.question}</div>
            <div style={{ fontSize: "13px", color: dark ? "#9ca3b0" : "#555", marginBottom: "8px", lineHeight: 1.55 }}>
              <strong>Your answer:</strong> {r.studentAnswer}
            </div>
            <div style={{ background: r.score >= 60 ? (dark ? "#0f2a1a" : "#dcfce7") : r.score >= 40 ? (dark ? "#2a2a0a" : "#fef9c3") : (dark ? "#2a0f0f" : "#fee2e2"), borderRadius: "5px", padding: "8px 12px", marginBottom: "8px", fontSize: "13px", color: dark ? "#e8e6f2" : "#333" }}>
              <strong>Score: {r.score}/100</strong> · {r.feedback}
            </div>
            {r.strongPoints && r.strongPoints.length > 0 && (
              <div style={{ fontSize: "12px", color: dark ? "#4ade80" : "#166534", marginBottom: "4px", lineHeight: 1.5 }}>✓ {r.strongPoints.join(" · ")}</div>
            )}
            {r.missedPoints && r.missedPoints.length > 0 && (
              <div style={{ fontSize: "12px", color: dark ? "#f87171" : "#991b1b", lineHeight: 1.5 }}>✗ Missed: {r.missedPoints.join(" · ")}</div>
            )}
          </div>
        ))}
      </div>
      <button style={base.btn} onClick={onNewQuiz}>← Start New Quiz</button>
      <button style={base.btnOutline} onClick={onRestart}>Try This Quiz Again</button>
    </div>
  );
}

function CaseStudyView({ caseStudy, onNewQuiz, dark = false }) {
  const base = makeBase(dark);
  const [answers, setAnswers] = useState(Array(caseStudy.questions.length).fill(""));
  const [revealed, setRevealed] = useState(Array(caseStudy.questions.length).fill(false));
  const cardBg = dark ? "#1e1e38" : "#fff";
  const cardBorder = dark ? "#2a2a45" : "#e0deda";
  const scenarioBg = dark ? "#1a1a3e" : "#1a1a2e";
  const guidanceBg = dark ? "#0d1a3a" : "#f0f8ff";
  const guidanceBorder = dark ? "#1e3060" : "#c0d8f0";
  const guidanceColor = dark ? "#a8c0f0" : "#1a1a2e";
  return (
    <div>
      <div style={{ background: scenarioBg, borderRadius: "8px", padding: "24px", marginBottom: "28px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#888", marginBottom: "8px" }}>🔬 Case Study</div>
        <div style={{ fontSize: "18px", fontWeight: "700", color: "#fff", marginBottom: "14px", lineHeight: 1.4 }}>{caseStudy.title}</div>
        <div style={{ fontSize: "14px", color: "#ccc", lineHeight: 1.8, whiteSpace: "pre-line" }}>{caseStudy.scenario}</div>
      </div>
      <div style={base.h2}>Questions</div>
      <div style={{ fontSize: "13px", color: dark ? "#9ca3b0" : "#888", marginBottom: "20px", marginTop: "6px" }}>Work through each question. When ready, reveal the guidance to check your thinking.</div>
      <div>
        {caseStudy.questions.map((q, i) => (
          <div key={i} style={{ marginBottom: "20px", background: cardBg, border: `1.5px solid ${cardBorder}`, borderRadius: "8px", padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
              <div style={{ fontSize: "15px", fontWeight: "600", color: dark ? "#e8e6f2" : "#1a1a2e", lineHeight: 1.55, flex: 1, marginRight: "12px" }}>Q{i + 1}. {q.question}</div>
              <div style={{ fontSize: "11px", color: dark ? "#9ca3b0" : "#888", background: dark ? "#2a2a45" : "#f0eeea", borderRadius: "4px", padding: "3px 9px", flexShrink: 0 }}>{q.marks} marks</div>
            </div>
            <textarea style={{ ...base.textarea, minHeight: "100px", marginBottom: "10px", fontSize: "13px" }} placeholder="Write your answer here..." value={answers[i]} onChange={e => { const a = [...answers]; a[i] = e.target.value; setAnswers(a); }} />
            {!revealed[i] ? (
              <button style={{ background: "transparent", border: `1.5px solid ${dark ? "#2a2a45" : "#d0cfc8"}`, borderRadius: "6px", padding: "8px 16px", fontSize: "12px", color: dark ? "#9ca3b0" : "#666", cursor: "pointer", fontFamily: font }} onClick={() => { const r = [...revealed]; r[i] = true; setRevealed(r); }}>Show Guidance</button>
            ) : (
              <div style={{ background: guidanceBg, border: `1px solid ${guidanceBorder}`, borderRadius: "6px", padding: "12px 14px", fontSize: "13px", color: guidanceColor, lineHeight: 1.65 }}>
                <strong>Guidance:</strong> {q.guidance}
              </div>
            )}
          </div>
        ))}
      </div>
      <button style={{ ...base.btn, marginTop: "8px" }} onClick={onNewQuiz}>← Start New Quiz</button>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState(() => window.location.hash.replace("#", "") || "app");
  const [stage, setStage] = useState(STAGES.LANDING);
  const [mode, setMode] = useState("text");
  const [text, setText] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfB64, setPdfB64] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [difficulty, setDifficulty] = useState("medium");
  const [count, setCount] = useState(5);
  const [questions, setQuestions] = useState([]);
  const [cur, setCur] = useState(0);
  const [sel, setSel] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [err, setErr] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [copied, setCopied] = useState(false);
  const [regenOpen, setRegenOpen] = useState(false);
  const [regenDifficulty, setRegenDifficulty] = useState(null);
  const [dark, setDark] = useState(() => localStorage.getItem("mm-dark") === "1");
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [quizSaved, setQuizSaved] = useState(false);
  const [studyMode, setStudyMode] = useState("mcq");
  const [recallQuestions, setRecallQuestions] = useState([]);
  const [recallResults, setRecallResults] = useState([]);
  const [caseStudy, setCaseStudy] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [sharedLinkCopied, setSharedLinkCopied] = useState(false);
  const [shareLoading, setShareLoading] = useState(false);
  const [shareError, setShareError] = useState("");
  const [streakCount, setStreakCount] = useState(0);
  const fileRef = useRef();
  const timerRef = useRef(null);
  const base = makeBase(dark);
  const toggleDark = () => { const n = !dark; setDark(n); localStorage.setItem("mm-dark", n ? "1" : "0"); };

  useEffect(() => {
    const handleHash = () => setPage(window.location.hash.replace("#", "") || "app");
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setUser(session ? session.user : null));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session ? session.user : null);
      if (session && session.user) setShowAuth(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (stage === STAGES.LOADING) {
      setElapsed(0);
      timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [stage]);

  const kbRef = useRef({ sel, cur, questions, stage });
  useEffect(() => { kbRef.current = { sel, cur, questions, stage }; });
  useEffect(() => {
    const handler = (e) => {
      if (kbRef.current.stage !== STAGES.QUIZ) return;
      if (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT") return;
      const { sel: currentSel, cur: currentCur, questions: currentQs } = kbRef.current;
      const letterMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
      const key = e.key.toLowerCase();
      if (key in letterMap) {
        if (currentSel) return;
        const idx = letterMap[key];
        const q = currentQs[currentCur];
        if (!q || idx >= q.options.length) return;
        const opt = q.options[idx];
        const ok = opt === q.answer;
        setSel(opt);
        if (ok) setScore(sc => sc + 1);
        setAnswers(a => [...a, { question: q.question, selected: opt, correct: ok, correctAnswer: q.answer }]);
      }
      if (e.key === "Enter" && currentSel) {
        const { cur: c, questions: qs } = kbRef.current;
        if (c + 1 >= qs.length) setStage(STAGES.RESULTS);
        else { setCur(cv => cv + 1); setSel(null); }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const readPdf = (file) => new Promise((res, rej) => {
    if (file.type !== "application/pdf") return rej(new Error("Please upload a PDF file."));
    if (file.size > 10 * 1024 * 1024) return rej(new Error("PDF must be under 10MB."));
    if (file.size > 2 * 1024 * 1024) setErr("⚠ This PDF is quite large. If it fails, try uploading a single chapter or pasting the key text instead.");
    const r = new FileReader();
    r.onload = () => res(r.result.split(",")[1]);
    r.onerror = () => rej(new Error("Could not read file."));
    r.readAsDataURL(file);
  });

  const handleFile = async (file) => {
    try { setErr(""); const b64 = await readPdf(file); setPdfFile(file); setPdfB64(b64); }
    catch (e) { setErr(e.message); }
  };

  const handlePickTopic = (topic) => {
    setText(topic.text);
    setMode("text");
    setSelectedTopic(topic);
    setStage(STAGES.INPUT);
  };

  // ── Daily Streak ─────────────────────────────────────────────────────────────
  const updateStreak = async (userId) => {
    if (!userId) return;
    try {
      const today = new Date().toISOString().split("T")[0];
      const { data: profile } = await supabase
        .from("profiles")
        .select("current_streak, last_activity_date, longest_streak, total_quizzes")
        .eq("id", userId)
        .maybeSingle();

      if (!profile) {
        await supabase.from("profiles").insert({ id: userId, current_streak: 1, last_activity_date: today, longest_streak: 1, total_quizzes: 1 });
        setStreakCount(1);
        return;
      }

      const last = profile.last_activity_date;
      if (last === today) {
        await supabase.from("profiles").update({ total_quizzes: (profile.total_quizzes || 0) + 1 }).eq("id", userId);
        setStreakCount(profile.current_streak || 0);
        return;
      }

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      const newStreak = last === yesterdayStr ? (profile.current_streak || 0) + 1 : 1;
      const newLongest = Math.max(profile.longest_streak || 0, newStreak);

      await supabase.from("profiles").update({
        current_streak: newStreak,
        last_activity_date: today,
        longest_streak: newLongest,
        total_quizzes: (profile.total_quizzes || 0) + 1
      }).eq("id", userId);

      setStreakCount(newStreak);
    } catch (e) {
      console.error("Streak update failed:", e);
    }
  };

  // ── Share Quiz Link ───────────────────────────────────────────────────────────
  const shareQuizLink = async () => {
    if (!questions || questions.length === 0) return;
    setShareLoading(true);
    setShareError("");
    try {
      const title = mode === "pdf" && pdfFile
        ? pdfFile.name.replace(/\.pdf$/i, "")
        : text.trim().split("\n")[0].slice(0, 55).trim() || (questions.length + " Question Quiz");
      const res = await fetch(API_URL + "/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questions, difficulty, title, created_by: user ? user.id : null })
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to create share link (server error " + res.status + ")");
      }
      const data = await res.json();
      const shareUrl = "https://mockmate.co.uk/#shared/" + data.short_id;
      try {
        await navigator.clipboard.writeText(shareUrl);
        setSharedLinkCopied(true);
        setTimeout(() => setSharedLinkCopied(false), 3500);
      } catch {
        // clipboard blocked (e.g. non-HTTPS or permissions denied) — show the URL instead
        setShareError("Link created! Copy it: " + shareUrl);
      }
    } catch (e) {
      console.error("Share quiz error:", e);
      setShareError(e.message || "Could not create share link. Please try again.");
    } finally {
      setShareLoading(false);
    }
  };

  const generate = async () => {
    if (mode === "text" && text.trim().length < 50) { setErr("Please paste at least a paragraph of text."); return; }
    if (mode === "pdf" && !pdfB64) { setErr("Please upload a PDF first."); return; }
    setErr(""); setStage(STAGES.LOADING);
    try {
      const result = await generateQuiz(text, mode === "pdf" ? pdfB64 : null, difficulty, count, studyMode);
      if (studyMode === "case-study") {
        if (!result.data) throw new Error("No case study returned — please try again.");
        setCaseStudy(result.data);
        setStage(STAGES.CASE_STUDY);
      } else if (studyMode === "active-recall") {
        if (!Array.isArray(result.data) || result.data.length === 0) throw new Error("No questions returned — please try again.");
        setRecallQuestions(result.data); setRecallResults([]);
        setStage(STAGES.RECALL_QUIZ);
      } else {
        if (!Array.isArray(result.data) || result.data.length === 0) throw new Error("No questions returned — please try again.");
        setQuestions(result.data); setCur(0); setScore(0); setAnswers([]); setSel(null);
        setStage(STAGES.QUIZ);
      }
    } catch (e) {
      const msg = e.message;
      if (msg === "rate_limit") setErr("The AI is currently busy — too many requests at once. Please wait 30 seconds and try again.");
      else if (msg === "too_large") setErr("Your PDF or text is too long. Try uploading a shorter section, or paste the key paragraphs as text instead.");
      else if (msg === "server_error") setErr("Something went wrong on our end. Please try again in a moment.");
      else setErr("Error: " + msg);
      setStage(STAGES.INPUT);
    }
  };

  const pick = (opt) => {
    if (sel) return;
    setSel(opt);
    const ok = opt === questions[cur].answer;
    if (ok) setScore(s => s + 1);
    setAnswers(a => [...a, { question: questions[cur].question, selected: opt, correct: ok, correctAnswer: questions[cur].answer }]);
  };

  const next = () => {
    window.scrollTo(0, 0);
    if (cur + 1 >= questions.length) {
      if (user) updateStreak(user.id);
      setStage(STAGES.RESULTS);
    } else { setCur(c => c + 1); setSel(null); }
  };

  const restart = () => {
    setStage(STAGES.LANDING); setText(""); setSel(null);
    setQuestions([]); setScore(0); setAnswers([]);
    setPdfFile(null); setPdfB64(null); setErr("");
    setRegenOpen(false); setRegenDifficulty(null);
    setQuizSaved(false); setSelectedTopic(null);
    setRecallQuestions([]); setRecallResults([]); setCaseStudy(null);
  };

  const saveQuiz = async () => {
    if (!user) { setShowAuth(true); return; }
    const title = mode === "pdf" && pdfFile
      ? pdfFile.name.replace(/\.pdf$/i, "")
      : text.trim().split("\n")[0].slice(0, 55).trim() || (questions.length + " Question Quiz");
    const { error: e } = await supabase.from("quizzes").insert({ user_id: user.id, title, difficulty, questions, score, total: questions.length });
    if (!e) setQuizSaved(true);
  };

  const handleRetake = (savedQuestions, savedDifficulty) => {
    setQuestions(savedQuestions);
    setDifficulty(savedDifficulty);
    setCur(0); setSel(null); setScore(0); setAnswers([]);
    setQuizSaved(false); setRegenOpen(false);
    setPage("app"); window.location.hash = "";
    setStage(STAGES.QUIZ);
  };

  const regenerate = async () => {
    const chosenDifficulty = regenDifficulty || difficulty;
    setDifficulty(chosenDifficulty);
    setRegenOpen(false); setRegenDifficulty(null);
    setSel(null); setCur(0); setScore(0); setAnswers([]); setErr("");
    setStage(STAGES.LOADING);
    try {
      const result = await generateQuiz(text, mode === "pdf" ? pdfB64 : null, chosenDifficulty, count, "mcq");
      if (!Array.isArray(result.data) || result.data.length === 0) throw new Error("No questions returned - please try again.");
      setQuestions(result.data); setCur(0); setScore(0); setAnswers([]); setSel(null);
      setStage(STAGES.QUIZ);
    } catch (e) {
      const msg = e.message;
      if (msg === "rate_limit") setErr("The AI is currently busy — please wait 30 seconds and try again.");
      else if (msg === "too_large") setErr("Content too long. Try a shorter section of text.");
      else if (msg === "server_error") setErr("Something went wrong on our end. Please try again.");
      else setErr("Something went wrong. Please try again.");
      setStage(STAGES.RESULTS);
    }
  };

  const shareScore = async (pct, verdict) => {
    const shareText = "I scored " + score + "/" + questions.length + " (" + pct + "%) on MockMate! " + verdict + "\n\nGenerate your own free mock exam at mockmate.co.uk 📝";
    if (navigator.share) {
      try { await navigator.share({ title: "My MockMate Score", text: shareText }); } catch (_) {}
    } else {
      try { await navigator.clipboard.writeText(shareText); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch (_) {}
    }
  };

  const printQuiz = () => {
    const diffLabel = DIFFICULTIES[difficulty] ? DIFFICULTIES[difficulty].label : difficulty;
    const letters = ["A", "B", "C", "D"];
    const questionsHTML = questions.map((q, i) =>
      "<div class=\"question\"><p class=\"qtext\"><span class=\"qnum\">Q" + (i + 1) + ".</span> " + q.question + "</p><ul class=\"options\">" +
      q.options.map((opt, j) => "<li><span class=\"letter\">" + letters[j] + "</span> " + opt + "</li>").join("") +
      "</ul></div>"
    ).join("");
    const answerKey = questions.map((q, i) => "<span class=\"ans-item\">Q" + (i + 1) + ": " + q.answer + "</span>").join("");
    const win = window.open("", "_blank");
    win.document.write("<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"/><title>MockMate Quiz</title><style>* { box-sizing: border-box; margin: 0; padding: 0; } body { font-family: Georgia, serif; color: #1a1a2e; background: #fff; padding: 40px; max-width: 780px; margin: 0 auto; } .header { border-bottom: 2px solid #1a1a2e; padding-bottom: 14px; margin-bottom: 28px; display: flex; justify-content: space-between; align-items: flex-end; } .logo { font-size: 22px; font-weight: 700; letter-spacing: -0.5px; } .meta { font-size: 12px; color: #888; text-align: right; line-height: 1.6; } .question { margin-bottom: 28px; page-break-inside: avoid; } .qnum { color: #aaa; font-size: 13px; margin-right: 4px; } .qtext { font-size: 15px; font-weight: 600; line-height: 1.55; margin-bottom: 10px; } .options { list-style: none; padding-left: 0; } .options li { font-size: 14px; padding: 7px 12px; border: 1px solid #d0cfc8; border-radius: 5px; margin-bottom: 6px; display: flex; align-items: center; gap: 10px; } .letter { width: 22px; height: 22px; border-radius: 50%; background: #f0eeea; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: #888; flex-shrink: 0; } .answer-key { margin-top: 40px; border-top: 2px solid #1a1a2e; padding-top: 18px; page-break-before: always; } .answer-key h2 { font-size: 15px; font-weight: 700; margin-bottom: 14px; letter-spacing: 1px; text-transform: uppercase; } .ans-item { display: inline-block; font-size: 13px; margin-right: 16px; margin-bottom: 8px; color: #166534; font-weight: 600; } .footer-note { margin-top: 32px; font-size: 11px; color: #aaa; text-align: center; } @media print { body { padding: 20px; } }</style></head><body><div class=\"header\"><div class=\"logo\">MockMate</div><div class=\"meta\">Difficulty: " + diffLabel + " &nbsp;|&nbsp; " + questions.length + " questions<br/>Generated by mockmate.co.uk</div></div>" + questionsHTML + "<div class=\"answer-key\"><h2>Answer Key</h2>" + answerKey + "</div><p class=\"footer-note\">Generated by MockMate &mdash; mockmate.co.uk</p></body></html>");
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 400);
  };

  const getOptState = (opt) => {
    if (!sel) return "none";
    if (opt === questions[cur].answer) return "correct";
    if (opt === sel) return "wrong";
    return "faded";
  };
  const getOptStyle = (opt) => {
    const s = getOptState(opt);
    if (s === "correct") return { ...base.opt, ...base.optC };
    if (s === "wrong")   return { ...base.opt, ...base.optW };
    if (s === "faded")   return { ...base.opt, ...base.optF };
    return base.opt;
  };

  const Header = () => {
    const displayName = user && user.user_metadata && user.user_metadata.full_name ? user.user_metadata.full_name.split(" ")[0] : (user ? user.email.split("@")[0] : "");
    const initial = displayName ? displayName[0].toUpperCase() : "";
    return (
      <div style={base.header}>
        <div>
          <div style={{ ...base.logo, cursor: "pointer" }} onClick={() => { restart(); }}>MockMate</div>
          <div style={base.logoSub}>Mock Exam Generator</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={base.tagline}>Your revision. Your rules.</div>
          <button onClick={toggleDark} title={dark ? "Light mode" : "Dark mode"} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "18px", padding: "2px 4px", lineHeight: 1 }} aria-label="Toggle dark mode">
            {dark ? "☀️" : "🌙"}
          </button>
          {user ? (
            <button onClick={() => { window.location.hash = "dashboard"; }} title={"Dashboard (" + user.email + ")"} style={{ width: "30px", height: "30px", borderRadius: "50%", background: dark ? "#e8e6f2" : "#1a1a2e", color: dark ? "#0f0f1a" : "#fff", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "700", fontFamily: "system-ui, sans-serif", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {initial}
            </button>
          ) : (
            <button onClick={() => setShowAuth(true)} style={{ padding: "6px 14px", background: "transparent", border: `1.5px solid ${dark ? "#4a4a7a" : "#1a1a2e"}`, borderRadius: "6px", color: dark ? "#e8e6f2" : "#1a1a2e", fontSize: "12px", fontWeight: "600", cursor: "pointer", fontFamily: font }}>
              Log In
            </button>
          )}
        </div>
      </div>
    );
  };

  if (page.startsWith("shared/")) {
    const shareId = page.slice(7);
    return <SharedQuiz shareId={shareId} onGoHome={() => { window.location.hash = ""; setPage("app"); }} />;
  }
  if (page === "terms") return <Terms />;
  if (page === "privacy") return <Privacy />;
  if (page === "how-it-works") return <HowItWorks />;
  if (page === "faq") return <FAQ />;
  if (page === "examples") return <Examples />;
  if (page === "dashboard") {
    if (!user) { window.location.hash = ""; return null; }
    return <Dashboard user={user} dark={dark} toggleDark={toggleDark} onRetake={handleRetake} onStartNew={() => { restart(); setPage("app"); window.location.hash = ""; }} />;
  }

  if (stage === STAGES.LOADING) return <LoadingScreen count={count} difficulty={difficulty} elapsed={elapsed} dark={dark} />;

  if (stage === STAGES.LANDING) return (
    <LandingScreen
      onTryNow={() => setStage(STAGES.INPUT)}
      onPickTopic={handlePickTopic}
      onLogin={() => setShowAuth(true)}
      user={user}
      onDashboard={() => { window.location.hash = "dashboard"; }}
      dark={dark}
      toggleDark={toggleDark}
    />
  );

  if (stage === STAGES.INPUT) return (
    <div style={base.pageOuter}>
      <div style={base.pageInner}>
        <div style={base.wrap}>
          <Header />
          <div style={base.h2}>Create a Quiz</div>
          <div style={base.sub}>Upload your study material and choose your settings below.</div>
          <label style={base.label}>Source Material</label>
          <div style={base.tabs}>
            <button style={base.tab(mode === "text")} onClick={() => { setMode("text"); setErr(""); }}>Paste Text</button>
            <button style={base.tab(mode === "pdf")}  onClick={() => { setMode("pdf");  setErr(""); }}>Upload PDF</button>
          </div>
          {mode === "text" && (
            <textarea style={base.textarea} placeholder="Paste your lecture notes, textbook excerpt, or any study material here..." value={text} onChange={e => setText(e.target.value)} />
          )}
          {mode === "pdf" && (<>
            <div style={base.dropzone(dragging)} onDragOver={e => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }} onClick={() => fileRef.current.click()}>
              <div style={{ fontSize: "28px", marginBottom: "10px", opacity: 0.5 }}>📄</div>
              <div style={{ color: dark ? "#9ca3b0" : "#888", fontSize: "14px", textAlign: "center", lineHeight: 1.6 }}>
                Drop your PDF here or <span style={{ color: dark ? "#e8e6f2" : "#1a1a2e", textDecoration: "underline" }}>click to browse</span>
              </div>
              <div style={{ color: "#bbb", fontSize: "12px", marginTop: "6px" }}>PDF only · max 10MB</div>
            </div>
            <input ref={fileRef} type="file" accept="application/pdf" style={{ display: "none" }} onChange={e => handleFile(e.target.files[0])} />
            {pdfFile && (
              <div style={base.chip}>
                <span>📎</span>
                <span style={base.chipName}>{pdfFile.name}</span>
                <button style={base.chipX} onClick={() => { setPdfFile(null); setPdfB64(null); }}>✕</button>
              </div>
            )}
          </>)}
          <div style={base.divider} />
          <StudyModeSelector value={studyMode} onChange={setStudyMode} dark={dark} />
          <label style={base.label}>Difficulty Level</label>
          <div style={base.diffRow}>
            {Object.entries(DIFFICULTIES).map(([key, val]) => (
              <button key={key} style={base.diffBtn(difficulty === key)} onClick={() => setDifficulty(key)}>
                <span style={base.diffLabel(difficulty === key, val.color)}>{val.label}</span>
                <span style={base.diffDesc}>{val.desc}</span>
              </button>
            ))}
          </div>
          <label style={base.label}>Number of Questions</label>
          <div style={base.countRow}>
            {[5, 10, 15, 20].map(n => (
              <button key={n} style={base.countBtn(count === n)} onClick={() => setCount(n)}>{n}</button>
            ))}
          </div>
          {count >= 15 && <div style={base.countHint}>⚠ {count} questions may take 15-25 seconds to generate</div>}
          {err && <div style={base.err}>{err}</div>}
          <button style={{ ...base.btn, marginTop: count >= 15 ? "8px" : "24px" }} onClick={generate}>Generate Quiz →</button>
          <button style={base.btnOutline} onClick={() => { setSelectedTopic(null); setStage(STAGES.LANDING); }}>← Back</button>
        </div>
      </div>
      <Footer />
      {showAuth && <Auth onClose={() => setShowAuth(false)} dark={dark} />}
    </div>
  );

  if (stage === STAGES.QUIZ) {
    const q = questions[cur];
    return (
      <div style={base.pageOuter}>
        <div style={base.pageInner}>
          <div style={base.wrap}>
            <Header />
            <div style={base.meta}>
              <span style={base.metaText}>Question {cur + 1} of {questions.length}</span>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={base.diffPill(DIFFICULTIES[difficulty].color)}>{DIFFICULTIES[difficulty].label}</span>
                <button onClick={() => { setRegenOpen(false); setRegenDifficulty(null); setStage(STAGES.RESULTS); setScore(0); setAnswers([]); setSel(null); setCur(0); }} style={{ background: "none", border: "none", fontSize: "11px", color: dark ? "#5a5a7a" : "#bbb", cursor: "pointer", fontFamily: "'system-ui', sans-serif", padding: "0", letterSpacing: "0.3px" }} title="Exit quiz">🔄 Regenerate</button>
              </div>
            </div>
            <div style={base.barWrap}><div style={base.barFill(((cur + 1) / questions.length) * 100)} /></div>
            <div style={base.qnum}>Q{cur + 1}</div>
            <div style={base.qtext}>{q.question}</div>
            {q.options.map((opt, i) => (
              <button key={opt} style={getOptStyle(opt)} onClick={() => pick(opt)}>
                <span style={base.optLetter(getOptState(opt))}>{LETTERS[i]}</span>
                {opt}
              </button>
            ))}
            {!sel && (
              <div style={{ fontSize: "11px", color: dark ? "#3a3a5a" : "#ccc", textAlign: "center", marginTop: "6px", letterSpacing: "0.5px", fontFamily: "'system-ui', sans-serif" }}>
                Press A–D or 1–4 to select · Enter to continue
              </div>
            )}
            {sel && (<>
              {q.explanation && (
                <div style={{ marginTop: "16px", padding: "14px 18px", background: dark ? "#0d1a3a" : "#f0f4ff", border: `1.5px solid ${dark ? "#1e3060" : "#c7d7f9"}`, borderRadius: "8px", display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "16px", flexShrink: 0, marginTop: "1px" }}>💡</span>
                  <div>
                    <div style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: dark ? "#7ba7f0" : "#3b5fc0", fontFamily: "'system-ui', sans-serif", marginBottom: "5px" }}>Explanation</div>
                    <div style={{ fontSize: "13px", color: dark ? "#a8c0f0" : "#1e3a7a", lineHeight: 1.7, fontFamily: "'system-ui', sans-serif" }}>{q.explanation}</div>
                  </div>
                </div>
              )}
              {q.examinerTip && (
                <div style={{ marginTop: "10px", padding: "14px 18px", background: dark ? "#1a130a" : "#fffbf0", border: `1.5px solid ${dark ? "#5a3a0a" : "#f0c060"}`, borderRadius: "8px", display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "16px", flexShrink: 0, marginTop: "1px" }}>🎯</span>
                  <div>
                    <div style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: dark ? "#f0a030" : "#a06000", fontFamily: "'system-ui', sans-serif", marginBottom: "5px" }}>Examiner Tip</div>
                    <div style={{ fontSize: "13px", color: dark ? "#f0c070" : "#7a4a00", lineHeight: 1.7, fontFamily: "'system-ui', sans-serif" }}>{q.examinerTip}</div>
                  </div>
                </div>
              )}
              <button style={{ ...base.btn, marginTop: "16px" }} onClick={next}>{cur + 1 >= questions.length ? "View Results →" : "Next Question →"}</button>
            </>)}
          </div>
        </div>
        <Footer />
        {showAuth && <Auth onClose={() => setShowAuth(false)} dark={dark} />}
      </div>
    );
  }

  if (stage === STAGES.RESULTS) {
    const pct = Math.round((score / questions.length) * 100);
    const verdict = pct >= 80 ? "Excellent performance." : pct >= 60 ? "Good understanding." : pct >= 40 ? "More revision recommended." : "Significant revision needed.";
    return (
      <div style={base.pageOuter}>
        <div style={base.pageInner}>
          <div style={base.wrap}>
            <Header />
            <div style={base.scoreBox}>
              <div><span style={base.scoreNum}>{score}</span><span style={base.scoreDenom}>/ {questions.length}</span></div>
              <div style={base.scoreLabel}>Final Score</div>
              <div style={base.scorePct}>{pct}% correct · {DIFFICULTIES[difficulty].label} difficulty</div>
              <div style={base.verdict}>{verdict}</div>
            </div>
            <div style={base.h2}>Question Review</div>
            <div style={{ marginBottom: "28px", marginTop: "16px" }}>
              {answers.map((a, i) => (
                <div key={i} style={base.revItem(a.correct)}>
                  <div style={base.revQ(a.correct)}>{a.correct ? "✓" : "✗"} {a.question}</div>
                  {!a.correct && <div style={base.revA}>Your answer: {a.selected} · Correct: <strong>{a.correctAnswer}</strong></div>}
                </div>
              ))}
            </div>
            {!quizSaved ? (
              <button onClick={saveQuiz} style={{ width: "100%", padding: "13px", marginBottom: "10px", background: dark ? "#1a1a3e" : "#1a1a2e", border: "none", borderRadius: "6px", color: "#fff", fontSize: "14px", fontWeight: "600", cursor: "pointer", fontFamily: font, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                💾 {user ? "Save to My Dashboard" : "Save to Dashboard (free account)"}
              </button>
            ) : (
              <div style={{ padding: "13px", marginBottom: "10px", background: dark ? "#0f2a1a" : "#f0faf4", border: "1px solid #22c55e", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "14px", color: dark ? "#4ade80" : "#166534", fontFamily: font, fontWeight: "600" }}>✓ Saved to your dashboard</span>
                <button onClick={() => { window.location.hash = "dashboard"; }} style={{ background: "none", border: "none", color: dark ? "#4ade80" : "#166534", fontSize: "12px", cursor: "pointer", fontFamily: "system-ui, sans-serif", textDecoration: "underline" }}>View →</button>
              </div>
            )}
            <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
              <button style={{ flex: 1, padding: "13px", background: "transparent", border: `1.5px solid ${dark ? "#4a4a7a" : "#1a1a2e"}`, borderRadius: "6px", color: dark ? "#e8e6f2" : "#1a1a2e", fontSize: "14px", fontWeight: "600", cursor: "pointer", fontFamily: font }} onClick={() => shareScore(pct, verdict)}>
                {copied ? "✓ Copied!" : "📤 Share Score"}
              </button>
              <button style={{ flex: 1, padding: "13px", background: "transparent", border: `1.5px solid ${dark ? "#4a4a7a" : "#1a1a2e"}`, borderRadius: "6px", color: dark ? "#e8e6f2" : "#1a1a2e", fontSize: "14px", fontWeight: "600", cursor: "pointer", fontFamily: font }} onClick={printQuiz}>
                🖨️ Print / Save PDF
              </button>
            </div>
            {/* Share Quiz Link */}
            <button
              onClick={shareQuizLink}
              disabled={shareLoading}
              style={{ width: "100%", padding: "13px", marginBottom: "10px", background: "#111827", border: "none", borderRadius: "6px", color: "#89CFF0", fontSize: "14px", fontWeight: "600", cursor: shareLoading ? "wait" : "pointer", fontFamily: font, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", opacity: shareLoading ? 0.75 : 1 }}
            >
              {sharedLinkCopied ? "✓ Link copied to clipboard!" : shareLoading ? "Creating link..." : "🔗 Share Quiz Link"}
            </button>
            {shareError && (
              <div style={{ padding: "10px 14px", marginBottom: "10px", background: shareError.startsWith("Link created") ? (dark ? "#0f2a1a" : "#f0faf4") : (dark ? "#2a1515" : "#fdf0ee"), border: "1px solid " + (shareError.startsWith("Link created") ? "#22c55e" : "#f0c0b8"), borderRadius: "6px", fontSize: "13px", color: shareError.startsWith("Link created") ? (dark ? "#4ade80" : "#166534") : (dark ? "#f87171" : "#c0392b"), lineHeight: 1.55, wordBreak: "break-all" }}>
                {shareError}
              </div>
            )}
            {/* Streak badge */}
            {streakCount > 0 && (
              <div style={{ padding: "10px 16px", marginBottom: "10px", background: dark ? "#1a1a2e" : "#fff8f0", border: "1px solid #f97316", borderRadius: "6px", display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "18px" }}>🔥</span>
                <span style={{ fontSize: "13px", color: "#f97316", fontWeight: "600" }}>You're on a {streakCount}-day streak!</span>
                <span style={{ fontSize: "13px", color: dark ? "#9ca3b0" : "#888", marginLeft: "auto" }}>Keep it going tomorrow.</span>
              </div>
            )}
            <button style={base.btn} onClick={restart}>← Start New Quiz</button>
            <button style={base.btnOutline} onClick={() => { setCur(0); setSel(null); setScore(0); setAnswers([]); setStage(STAGES.QUIZ); }}>Retake This Quiz</button>
            <div style={{ marginTop: "10px", border: `1.5px solid ${dark ? "#2a2a45" : "#d0cfc8"}`, borderRadius: "8px", overflow: "hidden" }}>
              <button onClick={() => setRegenOpen(o => !o)} style={{ width: "100%", padding: "13px 16px", background: regenOpen ? (dark ? "#1e1e38" : "#f0eeea") : (dark ? "#1a1a2e" : "#fff"), border: "none", cursor: "pointer", fontFamily: font, fontSize: "14px", fontWeight: "600", color: dark ? "#e8e6f2" : "#1a1a2e", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>🔄 Regenerate Quiz</span>
                <span style={{ fontSize: "12px", color: dark ? "#5a5a7a" : "#aaa", fontWeight: "400", transform: regenOpen ? "rotate(180deg)" : "none", display: "inline-block", transition: "transform 0.2s" }}>▼</span>
              </button>
              {regenOpen && (
                <div style={{ padding: "16px", borderTop: `1px solid ${dark ? "#2a2a45" : "#e0deda"}`, background: dark ? "#111125" : "#fafaf8" }}>
                  <div style={{ fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: dark ? "#9ca3b0" : "#888", fontFamily: "'system-ui', sans-serif", fontWeight: "600", marginBottom: "10px" }}>Choose difficulty</div>
                  <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
                    {Object.entries(DIFFICULTIES).map(([key, val]) => {
                      const active = (regenDifficulty || difficulty) === key;
                      return (
                        <button key={key} onClick={() => setRegenDifficulty(key)} style={{ flex: 1, padding: "10px 6px", borderRadius: "6px", cursor: "pointer", fontFamily: font, border: `1.5px solid ${active ? (dark ? "#e8e6f2" : "#1a1a2e") : (dark ? "#2a2a45" : "#d0cfc8")}`, background: active ? (dark ? "#e8e6f2" : "#1a1a2e") : (dark ? "#1a1a2e" : "#fff"), color: active ? (dark ? "#0f0f1a" : "#fff") : (dark ? "#ccc" : "#444"), fontSize: "13px", fontWeight: active ? "700" : "400", textAlign: "center" }}>
                          <span style={{ display: "block", fontSize: "12px", fontWeight: "700", color: active ? val.color : "inherit", marginBottom: "2px" }}>{val.label}</span>
                          <span style={{ display: "block", fontSize: "10px", opacity: 0.7, lineHeight: 1.3 }}>{val.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                  {regenDifficulty && regenDifficulty !== difficulty && (
                    <div style={{ fontSize: "12px", color: dark ? "#9ca3b0" : "#888", fontFamily: "'system-ui', sans-serif", marginBottom: "10px", fontStyle: "italic" }}>
                      Switching from {DIFFICULTIES[difficulty].label} → {DIFFICULTIES[regenDifficulty].label}
                    </div>
                  )}
                  <button onClick={regenerate} style={{ ...base.btn, fontSize: "14px", padding: "12px" }}>Generate New Quiz →</button>
                </div>
              )}
            </div>
          </div>
        </div>
        <Footer />
        {showAuth && <Auth onClose={() => setShowAuth(false)} dark={dark} />}
      </div>
    );
  }

  if (stage === STAGES.RECALL_QUIZ) return (
    <div style={base.pageOuter}>
      <div style={base.pageInner}>
        <div style={base.wrap}>
          <Header />
          <ActiveRecallQuiz questions={recallQuestions} onComplete={(results) => { setRecallResults(results); if (user) updateStreak(user.id); setStage(STAGES.RECALL_RESULTS); }} dark={dark} />
        </div>
      </div>
      <Footer />
      {showAuth && <Auth onClose={() => setShowAuth(false)} dark={dark} />}
    </div>
  );

  if (stage === STAGES.RECALL_RESULTS) return (
    <div style={base.pageOuter}>
      <div style={base.pageInner}>
        <div style={base.wrap}>
          <Header />
          {streakCount > 0 && (
            <div style={{ padding: "10px 16px", marginBottom: "18px", background: dark ? "#1a1a2e" : "#fff8f0", border: "1px solid #f97316", borderRadius: "6px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "18px" }}>🔥</span>
              <span style={{ fontSize: "13px", color: "#f97316", fontWeight: "600" }}>You're on a {streakCount}-day streak!</span>
              <span style={{ fontSize: "13px", color: dark ? "#9ca3b0" : "#888", marginLeft: "auto" }}>Keep it going tomorrow.</span>
            </div>
          )}
          <ActiveRecallResults results={recallResults} onNewQuiz={restart} onRestart={() => { setRecallResults([]); setStage(STAGES.RECALL_QUIZ); }} dark={dark} />
        </div>
      </div>
      <Footer />
      {showAuth && <Auth onClose={() => setShowAuth(false)} dark={dark} />}
    </div>
  );

  if (stage === STAGES.CASE_STUDY) return (
    <div style={base.pageOuter}>
      <div style={base.pageInner}>
        <div style={base.wrap}>
          <Header />
          <CaseStudyView caseStudy={caseStudy} onNewQuiz={restart} dark={dark} />
        </div>
      </div>
      <Footer />
      {showAuth && <Auth onClose={() => setShowAuth(false)} dark={dark} />}
    </div>
  );
}
