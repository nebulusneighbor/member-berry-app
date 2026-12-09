// Structures shown in the 3D brain viewer. The geometry is schematic (built from
// primitives in src/ui/viewer3d.ts) — positions and relations are right, exact
// shapes are simplified. Ids are referenced by decks: `::3d brain highlight=…`.

export interface BrainStructure {
  id: string;
  name: string;
  system: "Cerebral cortex" | "Brainstem & cerebellum" | "Diencephalon" | "Basal ganglia" | "Limbic system" | "Ventricles" | "Visual pathway";
  color: string;
  /** Deep structures are hidden by the cortex unless X-ray is on. */
  deep: boolean;
  blurb: string;
}

export const BRAIN_STRUCTURES: BrainStructure[] = [
  { id: "frontal-lobe", name: "Frontal lobe", system: "Cerebral cortex", color: "#5b8def", deep: false,
    blurb: "In front of the central sulcus. Planning, working memory, decisions and personality (prefrontal cortex); voluntary movement (primary motor cortex, precentral gyrus); speech production (Broca's area, usually left)." },
  { id: "parietal-lobe", name: "Parietal lobe", system: "Cerebral cortex", color: "#e3b341", deep: false,
    blurb: "Behind the central sulcus. Body sensation (primary somatosensory cortex, postcentral gyrus), spatial attention and integrating the senses to guide action." },
  { id: "temporal-lobe", name: "Temporal lobe", system: "Cerebral cortex", color: "#3fbf8f", deep: false,
    blurb: "Below the lateral (Sylvian) fissure. Hearing (primary auditory cortex), language comprehension (Wernicke's area, usually left), object and face recognition; its medial part holds the hippocampus and amygdala." },
  { id: "occipital-lobe", name: "Occipital lobe", system: "Cerebral cortex", color: "#d9667a", deep: false,
    blurb: "At the back of the brain. Vision: primary visual cortex (V1) lines the calcarine sulcus on the medial surface." },
  { id: "cerebellum", name: "Cerebellum", system: "Brainstem & cerebellum", color: "#b07cd8", deep: false,
    blurb: "Below the occipital lobe, behind the brainstem. Coordinates and times movement, balance and motor learning by comparing intended with actual movement. Damage gives ataxia on the same side." },
  { id: "midbrain", name: "Midbrain", system: "Brainstem & cerebellum", color: "#c98b5a", deep: false,
    blurb: "Top of the brainstem. Superior colliculi (visual orienting), inferior colliculi (auditory relay), substantia nigra, and the nuclei of cranial nerves III and IV." },
  { id: "pons", name: "Pons", system: "Brainstem & cerebellum", color: "#d79b67", deep: false,
    blurb: "The bulge between midbrain and medulla. Relays cortex → cerebellum via the middle cerebellar peduncles; nuclei of cranial nerves V–VIII; helps regulate breathing and sleep." },
  { id: "medulla", name: "Medulla oblongata", system: "Brainstem & cerebellum", color: "#e0ac7a", deep: false,
    blurb: "Lowest part of the brainstem, continuous with the spinal cord. Vital centers for breathing, heart rate and blood pressure; the pyramids decussate here; nuclei of cranial nerves IX–XII." },
  { id: "spinal-cord", name: "Spinal cord", system: "Brainstem & cerebellum", color: "#e8c39a", deep: false,
    blurb: "Continues from the medulla at the foramen magnum. Grey matter (butterfly) holds neurons; white matter columns carry ascending and descending tracts." },
  { id: "corpus-callosum", name: "Corpus callosum", system: "Diencephalon", color: "#f2f2f2", deep: true,
    blurb: "The largest commissure: ~200 million axons linking the two hemispheres. Parts: rostrum, genu, body, splenium. Cutting it (split-brain) isolates the hemispheres." },
  { id: "thalamus", name: "Thalamus", system: "Diencephalon", color: "#4fb6c9", deep: true,
    blurb: "Paired egg-shaped relay hub on either side of the third ventricle. Nearly all sensory signals (except smell) pass through specific thalamic nuclei on the way to cortex, e.g. LGN (vision), MGN (hearing), VPL/VPM (body/face touch)." },
  { id: "hypothalamus", name: "Hypothalamus", system: "Diencephalon", color: "#62d0a8", deep: true,
    blurb: "Below the thalamus, forming the floor of the third ventricle. Homeostasis: temperature, hunger, thirst, circadian rhythm (suprachiasmatic nucleus) and control of the pituitary." },
  { id: "pituitary", name: "Pituitary gland", system: "Diencephalon", color: "#f08fb4", deep: false,
    blurb: "Hangs from the hypothalamus by the infundibulum. The posterior lobe releases oxytocin and ADH made in the hypothalamus; the anterior lobe secretes hormones on hypothalamic releasing-factor command." },
  { id: "pineal", name: "Pineal gland", system: "Diencephalon", color: "#f5d76e", deep: true,
    blurb: "Small midline gland behind the third ventricle, above the superior colliculi. Secretes melatonin at night." },
  { id: "mammillary-bodies", name: "Mammillary bodies", system: "Limbic system", color: "#ff9e6d", deep: false,
    blurb: "Paired bumps on the underside of the hypothalamus. Receive the fornix and project to the anterior thalamus (Papez circuit); damaged in Korsakoff syndrome (thiamine deficiency)." },
  { id: "caudate", name: "Caudate nucleus", system: "Basal ganglia", color: "#7c9cff", deep: true,
    blurb: "C-shaped nucleus hugging the lateral ventricle (head, body, tail). With the putamen it forms the striatum, the input stage of the basal ganglia. Degenerates early in Huntington's disease." },
  { id: "putamen", name: "Putamen", system: "Basal ganglia", color: "#9a7cff", deep: true,
    blurb: "Lateral part of the lentiform nucleus. Part of the striatum, receiving motor cortex input; loses its dopamine supply from the substantia nigra in Parkinson's disease." },
  { id: "globus-pallidus", name: "Globus pallidus", system: "Basal ganglia", color: "#c39cff", deep: true,
    blurb: "Medial part of the lentiform nucleus. Main output nucleus of the basal ganglia: tonically inhibits the thalamus; the direct pathway releases that brake to permit movement." },
  { id: "substantia-nigra", name: "Substantia nigra", system: "Basal ganglia", color: "#333a4a", deep: true,
    blurb: "Dark band in the midbrain. Pars compacta dopamine neurons project to the striatum (nigrostriatal pathway); their loss causes Parkinson's disease." },
  { id: "hippocampus", name: "Hippocampus", system: "Limbic system", color: "#ffb347", deep: true,
    blurb: "Curved ridge in the floor of the lateral ventricle's inferior horn, in the medial temporal lobe. Forms new declarative (episodic) memories and spatial maps; bilateral loss (patient H.M.) prevents new long-term memories." },
  { id: "amygdala", name: "Amygdala", system: "Limbic system", color: "#ff6f61", deep: true,
    blurb: "Almond-shaped nuclei just in front of the hippocampus in the temporal lobe. Detects threat and emotional significance; fear conditioning; modulates memory for emotional events." },
  { id: "fornix", name: "Fornix", system: "Limbic system", color: "#ffd8a8", deep: true,
    blurb: "Arching fiber bundle carrying hippocampal output under the corpus callosum to the mammillary bodies and septal area." },
  { id: "lateral-ventricles", name: "Lateral ventricles", system: "Ventricles", color: "#4aa3ff", deep: true,
    blurb: "C-shaped CSF cavities, one per hemisphere: anterior (frontal) horn, body, posterior (occipital) horn and inferior (temporal) horn. Connect to the third ventricle through the interventricular foramina (of Monro)." },
  { id: "third-ventricle", name: "Third ventricle", system: "Ventricles", color: "#2f8cff", deep: true,
    blurb: "Thin midline slit between the two thalami. Drains through the cerebral aqueduct (in the midbrain) to the fourth ventricle." },
  { id: "fourth-ventricle", name: "Fourth ventricle", system: "Ventricles", color: "#1f6fe0", deep: true,
    blurb: "Tent-shaped cavity between the pons/medulla and cerebellum. CSF exits to the subarachnoid space through the median (Magendie) and lateral (Luschka) apertures." },
  { id: "optic-chiasm", name: "Optic nerves & chiasm", system: "Visual pathway", color: "#7be0e0", deep: false,
    blurb: "Optic nerves meet at the chiasm, where fibers from the nasal half of each retina cross. Each optic tract therefore carries the opposite visual field to the LGN of the thalamus." },
];

/** Named camera directions: [x, y, z] (x = right, y = up, z = anterior). */
export const BRAIN_VIEWS: Record<string, [number, number, number]> = {
  lateral: [-1, 0.15, 0.05],
  right: [1, 0.15, 0.05],
  anterior: [0, 0.1, 1],
  posterior: [0, 0.2, -1],
  superior: [0, 1, 0.001],
  inferior: [0, -1, 0.001],
  medial: [1, 0.1, 0.05],
  oblique: [-0.8, 0.5, 0.7],
};

export const brainStructure = (id: string) => BRAIN_STRUCTURES.find((s) => s.id === id);
