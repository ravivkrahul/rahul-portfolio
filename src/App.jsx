import { useState, useEffect } from "react";
import { Mail, Linkedin, Github, ExternalLink, X, GraduationCap, Award, Play, Youtube, FileText, MapPin, ArrowUpRight } from "lucide-react";
import profileImg from "./assets/profile.jpg";

/* Discord logo (lucide has no official Discord icon) */
function DiscordIcon({ size = 19 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.445.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.056c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.331c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.956-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.946 2.419-2.157 2.419z" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   HOOKS & SMALL COMPONENTS
═══════════════════════════════════════════════════════════ */

function useTyped(texts, speed = 55) {
  const [display, setDisplay] = useState("");
  const [ti, setTi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = texts[ti];
    const id = setTimeout(() => {
      if (!del) {
        if (ci < cur.length) { setDisplay(cur.slice(0, ci + 1)); setCi(c => c + 1); }
        else setTimeout(() => setDel(true), 2200);
      } else {
        if (ci > 0) { setDisplay(cur.slice(0, ci - 1)); setCi(c => c - 1); }
        else { setDel(false); setTi(t => (t + 1) % texts.length); }
      }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(id);
  }, [ci, del, ti, texts, speed]);
  return display;
}

function VideoModal({ videoSrc, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span>Demo playback</span>
          <button onClick={onClose} aria-label="Close"><X size={16} /></button>
        </div>
        <div className="modal-video">
          <iframe src={videoSrc} allowFullScreen title="Project demo" />
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════ */

const BASE = import.meta.env.BASE_URL;

const PROJECTS = [
  {
    title: "Surgical Tool Identification, Counting & Measurement",
    blurb: "A vision pipeline that reads a surgical tray for a UR5 sorting cell at Children's National. It classifies 12 instrument types, counts them, and measures each tool's physical length to separate instruments that look identical but differ only in size. I ran a head to head test that showed a DINOv2 transformer holding up under lighting and background changes where a ResNet-50 fell apart.",
    stack: ["DINOv2 ViT-L", "ResNet-50", "YOLOv11", "PyTorch", "RealSense", "ArUco"],
    category: "Perception & Vision",
    featured: true,
    metric: "94.5% in-domain",
    github: "https://github.com/ravivkrahul/Surgical-Tool-Sorting-counting-and-identification",
    details: {
      scope: "Research internship at Children's National Hospital. The task was to read a surgical instrument tray with an Intel RealSense D455 and feed a UR5 sorting cell: name each tool, count how many are present, and do it reliably enough to act on. Everything ran on Ubuntu 22.04 with an RTX A6000.",
      sections: [
        { h: "The core problem", b: "Twelve instrument classes sit on the tray. Four of them are Needle Driver variants that differ only in physical length. Shape and texture are the same, so an appearance classifier gives you a confident wrong answer every time it sees one. That is why I stopped treating this as a pure classification problem and added a direct length measurement as a second, independent check on the class." },
        { h: "Architecture", b: "Two separate capabilities share one RealSense capture layer. Identification runs two classifier tracks, a CNN and a transformer, scored against each other, plus an ArUco based length measurement. Counting runs a single class YOLOv11 detector. I captured data across 9 deliberately hard scene types (overlapping, occluded, cluttered, glare, edge cutoff) because the easy single tool shots hide exactly the failures that matter on a real tray." },
        { h: "CNN vs transformer, and what broke", b: "The ResNet-50 hit 83.6% on data that matched its training conditions, then dropped to near zero the moment lighting, background, or camera angle changed. It stopped discriminating and just predicted one class regardless of input. The DINOv2 ViT-L held 94.5% in domain and 47 to 65% across changed conditions (64.9% on the hard 12 class set). That gap is why the transformer became the primary classifier and the CNN stayed only as a logged baseline." },
        { h: "Transformer pipeline", b: "DINOv2 ViT-L at 518px, tried as a frozen probe, partial unfreeze, and full fine tune. I used ISNet segmentation to cut tools out and composite them onto plain backgrounds to widen the training set, and pre resized the roughly 12MP source images once so I was not decoding huge JPEGs every epoch. One trap cost real time: multi GPU DataParallel mis scaled the learning rate and the run diverged. It only trains cleanly pinned to a single GPU." },
        { h: "Length measurement", b: "I tried depth first and dropped it. The D455 has a minimum range around 0.4 to 0.6 m, so at tool scale close up the depth was too noisy to measure a few millimeters. Instead I put four ArUco markers in the scene. Their centers define the work region and set the pixel to millimeter scale, which also stops a marker from being read as a tool. Tool length comes from the PCA principal axis of the ISNet-segmented mask, converted through that scale. I used PCA over a min-area rotated box because the ring handles tilt the box and skew the length. Classes outside ±5 mm of the measured length are dropped and the remaining confidences renormalized, which overrides confident-wrong picks. Live ID then captures 5 IMU-guided views at least 10° apart and votes. Markers and tool have to sit in the same plane for the scale to hold." },
        { h: "Counting", b: "A single class YOLOv11 detector answers how many tools are on the tray. V1, trained on a Roboflow set, is reliable when tools are spread out and struggles on crowded overlapping trays because most of its training data is single tool shots. V2, aimed at occluded and stacked tools, is trained on manually captured data and not yet validated. The live counter runs on color only, with a mode filter over recent frames so the displayed number does not flicker frame to frame." },
      ],
      stack: "DINOv2 ViT-L (timm) · ResNet-50 · YOLOv11 (Ultralytics) · PyTorch · Intel RealSense D455 · ISNet/rembg · ArUco · Grad-CAM · Ubuntu 22.04 · RTX A6000",
    },
  },
  {
    title: "Autonomous Block Retrieval Robot",
    blurb: "A ground robot I built to clear a 10x10 ft arena, pick colored blocks in a set order, and drop them at a goal with no human input after the start signal. Raspberry Pi 4 for vision and planning, Arduino Nano for the low level motor and sensor loop. It scored 9 of 9 blocks in 7 minutes 21 seconds in the Grand Challenge run.",
    stack: ["Raspberry Pi 4", "C++", "PID Control", "Sensor Fusion", "OpenCV"],
    category: "Autonomous Systems",
    featured: true,
    metric: "9/9 blocks · 7:21",
    github: "https://github.com/ravivkrahul/Autonomous_Pick_and_Place_Robot",
    youtube: "https://youtube.com/playlist?list=PLdM7LpLw5C1EBv95E1sSbJ2eZQ9Ftlzfo&si=hW21UI1M3-VP9cq7",
  },
  {
    title: "TurtleBot4 Real-Time Perception Pipeline",
    blurb: "A ROS 2 vision layer running four perception jobs at once on the robot: scanline path following, SIFT and FLANN logo matching, optical flow collision stops, and Hough horizon tracking. I kept all of it in classical CV on purpose. A trained network pushed inference latency past what the control loop could absorb, so the robot reacted late. Classical CV stayed inside the loop budget.",
    stack: ["ROS 2", "TurtleBot4", "SIFT Matching", "Optical Flow", "OpenCV"],
    category: "Perception & Vision",
    featured: true,
    metric: "4 tasks · on-robot",
    github: "https://github.com/ravivkrahul/turtlebot4-perception-pipeline",
    videoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7466973004321779713/",
  },
  // Industrial AI course, final project (team)
  {
    title: "Plasma Etcher Health Assessment: PCA Residual Monitoring",
    blurb: "Flags faulty wafer runs on three LAM 9600 metal etchers while training only on healthy runs. Each etcher is normalised against its own healthy baseline, one shared PCA model is fit on all 75 baseline runs, and the reconstruction error (Q statistic) is the health index. My pipeline, the team's Method 4, classified all 48 test wafers correctly, 21 faulty and 27 healthy, with no false alarms.",
    stack: ["PCA", "Q Statistic / SPE", "Fault Detection", "Python", "Semiconductor"],
    category: "Industrial AI",
    featured: true,
    metric: "48/48 test wafers",
    github: "https://github.com/ravivkrahul/Semiconductor-Etching-Tool-Health-Assessment-Using-Machine-Learning",
    details: {
      scope: "Team final project for the Industrial AI course (with You Jung Jun, Arinze, and Merrick). Decide whether each wafer run on three LAM 9600 TCP metal etchers is healthy or faulty, training only on healthy runs. Data: the Texas Instruments etch dataset (Wise et al. 1999), 75 healthy baseline runs (25 per etcher) and 48 test wafers (27 healthy, 21 with induced faults in TCP or RF power, pressure, Cl2 or BCl3 flow, or He chuck pressure).",
      sections: [
        { h: "Why it is hard", b: "The three etchers run at different operating levels, the baseline drifts from run to run, there are only 25 healthy runs per etcher against many correlated sensor features, and the smallest induced faults look like normal variation." },
        { h: "My part", b: "I reviewed the diffusion-map kNN paper, wrote the semiconductor background, and ran the exploratory data analysis and feature extraction. I then built the final pipeline (the report's Method 4), the code package and repo, the final presentation, and wrote the Method 4 sections of the report." },
        { h: "Features", b: "Two near-zero sensors were dropped (19 to 17). Mean, standard deviation, max, range, and slope over etch steps 4 and 5 give 170 features; 6 are constant in the baseline, leaving 164. Each etcher is z-scored with its own healthy baseline, with z = 0 wherever the baseline standard deviation is zero." },
        { h: "Model and threshold", b: "One common PCA on all 75 baseline runs keeps 90% of the variance in 41 components. The health index is the squared reconstruction error (Q statistic, Jackson & Mudholkar 1979). The alarm threshold is the maximum leave-one-out baseline index, 168.8. Test labels were used only for scoring." },
        { h: "Results", b: "48/48 correct: precision, recall, and F1 all 1.000. The highest healthy wafer scored 162.6 and the lowest faulty wafer 173.9. Earlier versions with a standard-deviation floor and mean-based thresholds reached 0.979 accuracy and 0.977 F1." },
        { h: "The fix that mattered", b: "With a standard-deviation floor, the floor became the divisor whenever a sensor was constant in the baseline. One healthy run read 1 W above a constant 136 W reference, giving z of about -23 and a health index of 521. Dropping the floor brought it to 113, cleared every baseline outlier, and allowed the baseline maximum to serve as the threshold. Removing the redundant minimum statistic had already cleared 3 of the 4 outliers." },
        { h: "Limitations", b: "The margin is thin, about 7%, and the threshold rests on a single baseline run. The design was finalised after seeing earlier test results, so 48/48 is optimistic. The model detects faults but does not diagnose them, and being static it would need retraining as the baseline drifts." },
      ],
      stack: "Python · NumPy · SciPy · pandas · Matplotlib · PCA / Q statistic · LaTeX · Git",
    },
  },

  // Industrial AI course, Homework 3
  {
    title: "Rotor Shaft Health Assessment: Self-Supervised LeJEPA + SVM",
    blurb: "Classifies rotor-shaft vibration records as Healthy, Unbalance L1, or Unbalance L2. A 1D-CNN encoder pre-trained with LeJEPA on unlabeled 1 s windows feeds an SVM that labels all 30 test files correctly across 3 seeds. A notch test showed why: remove only the 1X shaft component and accuracy falls to chance. Without labels, the encoder rediscovered the physical signature of unbalance; the same network with random weights reaches only 71 to 74%.",
    stack: ["PyTorch", "LeJEPA", "1D-CNN", "SVM", "Vibration Analysis"],
    category: "Industrial AI",
    featured: true,
    metric: "30/30 test · 1X notch → 33%",
    github: "https://github.com/ravivkrahul/Rotor-Shaft-Health-Assessment-Self-Supervised-LeJEPA-and-SVM",
    details: {
      scope: "Industrial AI course, Homework 3. Classify rotor-shaft health from a single 2560 Hz acceleration channel: 60 training records (20 per class) and 30 test records (10 per class), 15 s each. The test data were never used for pre-training, scaling, PCA, or SVM fitting.",
      sections: [
        { h: "Self-supervised pre-training", b: "Each record is cut into 1 s windows with 50% overlap, giving 1,740 unlabeled training windows. Each window yields 2 global (0.75 s) and 4 local (0.25 s) crops with added noise. The loss is 0.95 JEPA prediction (every view pulled toward the mean global embedding) plus 0.05 SIGReg, an Epps-Pulley test pushing embeddings toward an isotropic Gaussian. Encoder: 4 Conv1d-BatchNorm-GELU blocks (32/64/128/128 channels) to a 128-d embedding. AdamW with a one-cycle schedule, 100 epochs, 3 seeds, about 6 minutes per seed on a laptop CPU." },
        { h: "Classifier", b: "The frozen encoder's window embeddings are averaged per record, reduced to 6-D with PCA, and fed to a one-against-one SVM (C = 100) with RBF, linear, polynomial, and sigmoid kernels, using the settings from Wang et al. 2009. The final label is a majority vote over the 3 seeds." },
        { h: "Results", b: "LeJEPA features reach 100% with RBF, linear, and sigmoid kernels and 98.9% polynomial. Hand-crafted top-6 features reach 93.3 to 96.7%, a hybrid of both 96.7 to 98.9%, and the random-weight encoder 71.1 to 74.4%. A window-level SVM gets 100% of files and 99.2 to 99.5% of individual windows. Even an SVM on PC1 and PC2 alone separates all three classes." },
        { h: "What the encoder learned", b: "11.3 of 32 first-layer filters peak below 100 Hz, against 2.3 for the random encoder. The encoder is most sensitive to tones at 20 to 24 Hz, centred on 1X (21.07 Hz); the random encoder peaks at 400 to 800 Hz. PC1 explains 47% of the variance and tracks 1X amplitude (r = 0.92)." },
        { h: "Causal notch test", b: "Removing 1X from the test signals drops accuracy to 33.3%, chance, for both RBF and linear. Removing 2X gives 96.7 to 97.8%, and removing 3X or the largest spectral peak (484 Hz) changes nothing. The decision depends on 1X, the physical sign of unbalance." },
        { h: "Limitations", b: "90 records from one rig and one session, one fault type at two severities, and a 30-file test set where one error is 3.3 points. Only 3 seeds, SVM settings taken from the literature rather than tuned, and no test on other speeds, loads, or machines. Because the model leans on 1X, a simple 1X feature comes close." },
      ],
      stack: "Python · PyTorch · LeJEPA / SIGReg · 1D-CNN · PCA · scikit-learn (LIBSVM) · NumPy · SciPy · Streamlit",
    },
  },

  // NASA N-CMAPSS RUL
  {
    title: "Turbofan Remaining Useful Life Prediction on NASA N-CMAPSS",
    blurb: "Predicts how many flights a turbofan engine has left from its flight conditions and sensor readings. I reproduced the random forest and XGBoost models from Cohen, Huan and Ni (2023), matching their published test RMSE (10.02 vs 9.97 flights for XGBoost), then tested them against a sensor-free rule based only on engine age. That test showed both models lean mostly on flight number rather than sensor evidence of wear, which pointed to condition-corrected residual features as the next step.",
    stack: ["XGBoost", "Random Forest", "Prognostics", "scikit-learn", "N-CMAPSS"],
    category: "Industrial AI",
    metric: "RMSE 10.02 vs 9.97 published",
    // github: "https://github.com/ravivkrahul/NASA-NCMAPSS-Turbofan-RUL-prediction",  // repo not public yet; uncomment once pushed
    details: {
      scope: "Predict remaining useful life (RUL, in flights) for turbofan engines in NASA's N-CMAPSS simulated run-to-failure dataset (about 29 GB). Flight conditions mask wear: in one engine, turbine temperature T48 swung 480 °R within a flight while wear added only about 40 °R. NASA's own split was used: 54 training engines (4,089 flights) and 36 test engines (2,736 flights), across 8 subsets.",
      sections: [
        { h: "Method", b: "Each flight becomes 129 inputs: seven statistics (mean, standard deviation, min, max, three quartiles) for each of 4 flight conditions and 14 sensors, plus duration, flight number, and flight class. Random forest and XGBoost (100 trees each) predict RUL, health state, and five component-failure flags together. Results are averaged over four seeds, with 95% intervals from 5,000 resamples of the test engines." },
        { h: "Reproduction", b: "Test RMSE over four seeds: random forest 10.29 ± 0.11 against 10.30 ± 0.07 published, and XGBoost 10.02 ± 0.13 against 9.97 ± 0.05." },
        { h: "Against an age-only rule", b: "A rule with no sensors at all (mean life of training engines in the same flight class minus flights flown) scores RMSE 11.17. The models reach 10.17 and 9.88, but the 95% intervals for that gain both include zero, and both models do worse than the rule on healthy flights. Removing flight number pushes RMSE to about 14.4 to 14.9, while flight number and class alone give 11.0." },
        { h: "Where the wear signal is", b: "Raw flight statistics mostly reflect flight conditions. A per-sensor gradient-boosted model of healthy readings, trained on 400,000 samples, gives a residual (measured minus expected) that tracks wear far better: within-engine rank correlation with RUL rises from 0.36 to 0.83 for T48, 0.40 to 0.85 for T50, and 0.08 to 0.63 for fuel flow. Feeding these residuals to the models is the proposed next step, not yet tested." },
        { h: "Limitations", b: "Neither model is clearly better than the age-only rule, and the gap between them is not statistically clear. The main comparison uses one seed. The data is simulated with no visible sensor noise, almost every test flight profile also appears in training, and both models over-estimate RUL on average, the costlier direction." },
      ],
      stack: "Python · NumPy · pandas · SciPy · scikit-learn · XGBoost · h5py · Matplotlib · LaTeX",
    },
  },

  // Industrial AI course, milling chatter
  {
    title: "Milling Chatter Prediction: Sample Partitioning vs Physics-Informed KNN",
    blurb: "Predicts which spindle speeds and cut depths make a milling cut chatter. The standard stability formula ignores process damping and wrongly rejects many stable cuts. I compared two published fixes by Schmitz, sample partitioning and a physics-informed KNN, each given only 15 simulated test cuts, on 226 cuts from the Digital Machining Database. Partitioning raised G-mean from 58.8% to 67.3% by re-tuning the formula's inputs; the KNN corrected the map itself and won at low speed, where partitioning could not help.",
    stack: ["Chatter Stability", "Sample Partitioning", "KNN", "Python", "Machining"],
    category: "Industrial AI",
    metric: "G-mean 67.3% vs 58.8% formula",
    github: "https://github.com/ravivkrahul/Milling-Chatter-Identification-in-Digital-Machining-using-ML",
    details: {
      scope: "Industrial AI course project. Chatter is self-excited vibration that spoils surface finish and can damage the tool, part, or spindle. Data: Tony Schmitz's Digital Machining Database (155 datasets, 41,941 simulated cuts, about 168 GB). The exploratory analysis covered the full database; the models were scored on Dataset 25 (226 cuts: 41 chatter, 185 stable).",
      sections: [
        { h: "Baseline and labels", b: "The baseline is the zero-order Altintas-Budak stability formula. A cut is labelled chatter when more than 1% of its spectral energy falls away from the tooth-passing harmonics. Across the database, 45.5% of labelled cuts chatter and 26.3% sit within -20/+25% of the stability boundary." },
        { h: "Sample partitioning", b: "10,000 samples of the five model inputs (natural frequency, stiffness, damping ratio, and two cutting coefficients), drawn uniformly over 0.9 to 1.3 times nominal. Each test cut removes the samples whose stability maps disagree with it. Based on Schmitz, ASPE 2024." },
        { h: "Physics-informed KNN", b: "A k = 5 classifier starts from a 50 rpm by 0.25 mm grid labelled by the formula. Test cuts follow a stair-step search from 2,000 rpm and 1 mm (1 mm deeper if stable, 500 rpm lower if chatter), and each result relabels the grid before retraining. Based on Schmitz, Journal of Manufacturing Processes 2024; the depth step was changed from 0.5 to 1 mm to suit this dataset." },
        { h: "Results", b: "On 226 cuts, G-mean was 71.3% for the KNN, 67.3% for partitioning, and 58.8% for the formula. All three catch nearly every chatter cut (97.6 to 100% chatter recall), but stable recall is only 34.6% for the formula, 46.5% for partitioning, and 50.8% for the KNN. Below 2,000 rpm the KNN scores 63.9% against 11.5% for the other two; above 2,000 rpm partitioning leads with 72.1%." },
        { h: "Why they differ", b: "Partitioning can only re-tune the formula's inputs, so it explained the extra stability with a stiffness 28% too high and a cutting coefficient 9% too low. That helped at high speed but not at low speed, where process damping dominates. The KNN corrects the map directly, so it fixed the low-speed region it probed and left the rest unchanged." },
        { h: "Limitations", b: "Simulated cuts only, from a single machine setup. The KNN's 15 test points are also among the scored cuts, so its score is optimistic. Both models still reject about half the stable cuts and score below an always-stable guess on accuracy. Partitioning ran once, with no uncertainty estimate." },
      ],
      stack: "Python · NumPy · SciPy · pandas · scikit-learn · Matplotlib · LaTeX",
    },
  },

  // ML for Physical Sensing & Perception course, final project (team)
  {
    title: "Road User Classification from Motion Under Low Light",
    blurb: "Tests whether classifying road users from 3D motion holds up better than pixels as light drops. On 897 Argoverse 2 test tracks with simulated darkness down to 1/2048 of daylight, a motion expert and a camera expert are fused on log-probabilities. Fusion beats both at all six light levels: 87.4% at the darkest level against 80.9% for the camera model and 80.6% for motion alone. Motion vetoes the camera's dark-scene mistakes, cutting cars labelled 'animal' from 20 to 2.",
    stack: ["Argoverse 2", "Sensor Fusion", "ResNet-18", "Gradient Boosting", "Low-Light Simulation"],
    category: "Perception & Vision",
    featured: true,
    metric: "87.4% vs 80.9% at 1/2048 light",
    details: {
      scope: "Team final project for the Machine Learning for Physical Sensing & Perception course, with Raymond Chen. Autonomous vehicles classify road users mainly from appearance, which degrades at night through motion blur and sensor noise. Question: does classifying from 3D motion degrade more gracefully, and does fusing the two beat both? Data: 362 Argoverse 2 sensor scenes (about 120 GB), 7,550 moving tracks and 27,328 camera crops across six road-user groups.",
      sections: [
        { h: "My part", b: "I built the main pipeline: scene selection and download, the low-light camera model, the motion and appearance experts, and the fusion. I presented the first half of the talk, wrote the report apart from the camera-only 3D section, and packaged the code. Raymond built the camera-only 3D pipeline (YOLO11m, ByteTrack, and a 3D box head) and wrote that section." },
        { h: "Low-light camera model", b: "Six light levels from daylight to 11 stops darker. Auto-exposure and gain are capped at 16x each, applied in linear light, with Poisson shot noise, Gaussian read noise, and motion blur that grows with exposure time. Based on Foi et al. 2008, Brooks et al. 2019, and Chen et al. 2018." },
        { h: "Motion expert", b: "Ego motion is removed by moving each 3D box into the world frame. Every 3 s window yields 21 features: speed, longitudinal and lateral acceleration, jerk, turn rate, curvature, heading versus travel direction, gait-band energy, and time stopped. Box size is deliberately excluded. A class-balanced gradient-boosting model scores each window and the scores are averaged per track." },
        { h: "Appearance expert and fusion", b: "3D boxes are projected into the best front camera and cropped, dropping crops under 32 px or more than 40% hidden. A frozen ResNet-18 plus a small MLP classifies each crop, trained either on daylight only or on all six light levels. Fusion weights the camera log-probability at 0.7 and motion at 0.3, chosen by grid search on a held-out tune split." },
        { h: "Results", b: "Accuracy from daylight to the darkest level: fusion 94.0% to 87.4%; camera trained on all levels 93.1% to 80.9%; camera trained on daylight only 95.0% to 52.8%; motion alone a flat 80.6%. Macro-F1 at the darkest level rises from 0.46 to 0.62 with fusion, and two-wheeler F1 from 0.33 to 0.54. Fusion fixed 67 camera errors and broke 9. With simulated tracker noise, motion alone drops to 75.6%." },
        { h: "Camera-only tracks fail first", b: "Raymond's camera-only pipeline showed why the tracks should come from LiDAR: in the dark, detection and track continuity collapse before classification does. Only 5.5% of objects were tracked for 3 s at the darkest level, against 48.4% in daylight." },
        { h: "Limitations", b: "Darkness is simulated by uniform dimming, with no headlights, street lights, or glare, and is not validated on real night images. The main results use the dataset's annotated tracks rather than a trained LiDAR tracker. Rare classes have tiny test sets (6 animals, 3 pedestrians with devices), and the CPU-only setup kept the ResNet frozen." },
      ],
      stack: "Python · scikit-learn (HistGradientBoosting) · ResNet-18 · Argoverse 2 / av2 API · Ultralytics YOLO · ByteTrack · LaTeX",
    },
  },

  // ML for Physical Sensing, HW1
  {
    title: "HexBot Tracking & Trajectory Prediction",
    blurb: "Tracks a vibratory micro-robot in a 1x1 ft arena from 30 fps video and predicts where it will be one second later. A homography rectifies the floor to centimetres, HSV segmentation finds the body, and its longest extent gives heading, with position error under 0.5 cm on held-out clips. An LSTM predicted 1 s ahead at 6.22 cm mean error against 10.81 cm for constant velocity. For two robots, colour failed on the dark shell, so tracking switched to dense optical flow with a Kalman filter and Hungarian assignment.",
    stack: ["OpenCV", "Homography", "PyTorch LSTM", "Optical Flow", "Kalman Filter"],
    category: "Perception & Vision",
    metric: "<0.5 cm position error",
    // github: "",   // add if Bug_direction_predictor has a public remote
  },

  // ML for Physical Sensing, paper presentation
  {
    title: "Paper Review: TransFusion (CVPR 2022)",
    blurb: "Critical review and team presentation of Bai et al.'s LiDAR-camera fusion detector. It fuses on object queries after LiDAR proposals instead of hard point-to-pixel association. Where it falls short: recall stays LiDAR-bound, the robustness tests are synthetic, and fusion runs about 2.3x slower than the LiDAR-only model (265.9 vs 114.9 ms). A toy PyTorch head (query init, spatially modulated cross-attention, Hungarian matching) was used to explain the mechanism.",
    stack: ["Sensor Fusion", "Transformers", "3D Detection", "nuScenes", "PyTorch"],
    category: "Perception & Vision",
    metric: "Paper review",
  },

  {
    title: "Optimal Control: Nonholonomic Robot",
    blurb: "I rebuilt the method from an IEEE Access paper from scratch to check it held up. A genetic algorithm finds the kinematic gains offline across 72 start postures, a gradient descent adaptive PID handles the dynamics, and I worked through the Lyapunov proof to confirm the adaptive law stays stable under mass variations and unmodeled disturbances. Target arrival times landed at 12 to 16 s, consistent with the paper. Reproducing it without the paper's exact GA weights showed how sensitive the result is to the fitness function.",
    stack: ["MATLAB", "Genetic Algorithm", "Adaptive PID", "Lyapunov Stability"],
    category: "Classical & Industrial Controls",
    featured: true,
    metric: "IEEE reproduction",
    github: "https://github.com/ravivkrahul/Optimal-Controller-Design-for-a-Mobile-Robot-Using-Genetic-Algorithm-and-Adaptive-PID-Controller",
    pdf: "Optimal_Control_Report.pdf",
  },
  {
    title: "6-DOF Camera Crane: SolidWorks to URDF",
    blurb: "Modeled a 6 DOF crane in SolidWorks with a mix of prismatic and revolute joints, exported it to URDF, and checked the joint frames and forward kinematics in ROS 2 RViz. Most of the work was getting the URDF export clean so the joint axes and link origins matched the CAD instead of drifting.",
    stack: ["SolidWorks", "URDF", "ROS 2", "RViz", "6-DOF"],
    category: "Autonomous Systems",
    github: "https://github.com/ravivkrahul/Camera_Crane-SOLIDWORKS-MODEL-and-URDF",
    videoSrc: "https://drive.google.com/file/d/15ch_nCc1SRkQLc9Vk0bVXVV0IPXA_89C/preview",
  },
  {
    title: "UR5 Browser-to-Robot Drawing System",
    blurb: "A browser canvas sends strokes to a Python WebSocket server, which solves inverse kinematics with IKPy and drives a simulated UR5 in Gazebo to draw them. I used a raw WebSocket instead of rosbridge to keep the round trip latency down, and pre computed the full joint trajectory per stroke so the arm did not stall mid line.",
    stack: ["ROS 2", "UR5", "Inverse Kinematics", "WebSockets", "Gazebo"],
    category: "Autonomous Systems",
    github: "https://github.com/ravivkrahul/UR5-ros2-drawing-robot",
    videoSrc: "https://drive.google.com/file/d/1DiG7gqiEOJPpZ6RzulsZfuZ8Wa0lbqSt/preview",
  },
  {
    title: "Multi-Robot Planning: Anytime RRT* + ORCA",
    blurb: "Two TurtleBot3 Burgers planning in Webots with Anytime RRT* for the global path and ORCA for local avoidance, no central coordinator. Across 10 paired runs it averaged 17.9 m paths at 100% success with zero robot to robot collisions, against 21.4 m and 4 collisions for plain RRT and 18.7 m and 2 collisions for RRT*.",
    stack: ["Webots", "Anytime RRT*", "ORCA", "Multi-Robot"],
    category: "Autonomous Systems",
    github: "https://github.com/ravivkrahul/Multi-Robot-Planning-and-Obstacle-Avoidance",
  },
  {
    title: "A* Path Planning + Pure Pursuit (Sim2Real)",
    blurb: "Grid A* with a string-pulling smoother feeding a pure pursuit follower, built from scratch and taken from a TurtleBot3 in Gazebo onto a physical TurtleBot4. The sim tuning did not carry over: on hardware I cut max linear speed from 0.45 to 0.25 m/s, raised the heading derivative gain from 0.22 to 0.28, and shortened the lookahead from 0.30 to 0.20 m.",
    stack: ["A* Search", "Pure Pursuit", "Sim-to-Real", "TurtleBot"],
    category: "Autonomous Systems",
    github: "https://github.com/ravivkrahul/astar-pure-pursuit-sim2real-tb3-tb4",
    videoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7466973004321779713/",
  },
  {
    title: "LQG Control: Underactuated Double Pendulum Cart",
    blurb: "An underactuated cart with two pendulums of different lengths. I derived the equations of motion with Euler-Lagrange, and the math only works out controllable when the two pendulum lengths differ. LQR settles the states under 20 seconds, a Luenberger observer reconstructs everything from cart position alone in under 3 seconds, and adding integral action holds zero steady state error against a 50 N push.",
    stack: ["MATLAB", "LQG", "State-Space Observers", "Euler-Lagrange"],
    category: "Classical & Industrial Controls",
    github: "https://github.com/ravivkrahul/Control_of_underactuated_cart",
    pdf: "LQG_Control_Report.pdf",
  },
  {
    title: "Truck Twin-Trailer Simulation & Digital Twin",
    blurb: "A truck with two hinged trailers, taken from SolidWorks CAD to URDF/Xacro and run under ROS 2 Control in Gazebo. A proportional controller handles point to point steering with keyboard teleop for manual driving. To get it into the Falcon digital twin I had to convert the URDF to FBX through Blender, since Falcon would not read the URDF directly.",
    stack: ["ROS 2 Control", "Gazebo", "Xacro", "Digital Twin"],
    category: "Autonomous Systems",
    github: "https://github.com/ravivkrahul/Truck-trailer-ros2",
  },
  {
    title: "ROS 2 MicroMouse Navigation System",
    blurb: "A maze solver that explores with depth first search and re plans as it finds new walls, built on native ROS 2 C++ with actions for the long running solve, services for mapping queries, and topics for velocity commands. The point was to wire a real ROS 2 graph end to end rather than run everything in one node.",
    stack: ["ROS 2", "C++17", "DFS Search", "Maze Navigation"],
    category: "Autonomous Systems",
    github: "https://github.com/ravivkrahul/ROS2-MicroMouse-Robot-Navigation",
    videoSrc: "https://drive.google.com/file/d/1msblbBuDRnCMMHjjYTiJ9KUk_LyJcBGa/preview",
  },
  {
    title: "Franka Panda Pick-and-Place",
    blurb: "A pick and place pipeline for a 7 DOF Franka Panda in ROS 2 Humble. MoveIt 2 plans collision aware paths and a custom C++ node steps through named poses and drives the gripper as part of the action sequence. Validated in simulation with RViz2.",
    stack: ["ROS 2 Humble", "MoveIt 2", "7-DOF Arm", "C++"],
    category: "Autonomous Systems",
    github: "https://github.com/ravivkrahul/MoveIt-Franka-Panda-Pick-and-Place-Simulation",
    youtube: "https://www.youtube.com/playlist?list=PLfEoLXDpE4Es",
  },
  {
    title: "A* Path Planning: Wheelchair Robot",
    blurb: "A differential drive wheelchair robot with a URDF I wrote from scratch (0.30 m wheel radius, 0.65 m separation) to replace the stock TurtleBot3. It plans with 8 connected A* on a scaled 8x16 m map with inflated obstacles, then runs the path through cmd_vel with live odometry, in Gazebo and a FalconSim twin.",
    stack: ["ROS 2 Humble", "Custom URDF", "A* Search", "FalconSim"],
    category: "Autonomous Systems",
    github: "https://github.com/ninad-iam/ENPM661_Project3",
  },
  {
    title: "ResNet18 Arrow Direction Regression",
    blurb: "Arrow direction sensing for the Baron robot, moved from HSV thresholding and PCA to a ResNet18 fine tuned to regress a continuous steering angle. Trained with SmoothL1 loss and Adam at 1e-4 for 20 epochs, it reached a best validation loss of 0.0002, scored 100% on the held-out test set, and ran live inference on the Raspberry Pi 4 feeding the onboard PID loop.",
    stack: ["PyTorch", "Transfer Learning", "ResNet18", "Raspberry Pi"],
    category: "Perception & Vision",
    github: "https://github.com/ravivkrahul/ResNet18-Arrow-Direction-Regression",
  },
  {
    title: "Self-Regulatory IoT Plant Cultivation System",
    blurb: "An Arduino Mega station that reads soil moisture, temperature and humidity from a DHT11, and light from an LDR, then opens solenoid valves on threshold logic. An ESP8266 pushes readings to ThingSpeak every 5 seconds, which I used to check the actuation against the actual daily sensor trends.",
    stack: ["Arduino", "ESP8266", "IoT", "ThingSpeak"],
    category: "Classical & Industrial Controls",
  },

  /* ── KRIBHCO INDUSTRIAL (2018–2025) ── */
  {
    title: "Air Dryer Unit: Control Panel Redesign & Commissioning",
    blurb: "The air dryer panel ran on a worn bistable relay and a mechanical timer that had started drifting and throwing false mode changes. I rebuilt the panel in house, moved the relay and timer logic into a PLC, and kept the exact switching behavior operators already knew. The swap happened in one shift inside the 8 hour maintenance window with no lost production.",
    stack: ["Siemens PLC", "TIA Portal", "Ladder Logic", "Panel Design", "Commissioning"],
    category: "Industrial Automation",
    metric: "Single-day cutover",
    details: {
      scope: "Rebuild the air dryer regeneration control panel to get rid of two mechanical parts that were failing, without changing how the unit behaved for operators.",
      sections: [
        { h: "What was breaking", b: "Two parts were worn out. A bistable relay selected the mode between Dryer A regeneration, Dryer B regeneration, and bypass; its cam had worn to the point of poor contact, high resistance, and random false mode changes. A mechanical timer ran the 5 hour heating and 3 hour cooling cycles, and its worn gears had started drifting the timing. The whole panel had degraded far enough that even opening it up for maintenance was a risk, so it needed a full replacement." },
        { h: "Approach", b: "I built a new panel in house that kept the same relay based control behavior operators were used to, and moved the bistable relay and timer functions into a PLC so there were no worn mechanical parts left in the mode and cycle logic. Everything ended up on one platform I could actually maintain." },
        { h: "Execution", b: "I sat with operators and maintenance to write down the exact relay switching sequence and timer cycle, then redrew the full electrical set in Microsoft Visio. I laid out the panel, supervised the in house build, and wired in the temperature and flow sensors, control valves, and solenoid valves on labeled terminal blocks. Before touching production I confirmed the new logic behaved identically to the old panel, and coordinated the cutover with mechanical, electrical, production, and civil." },
        { h: "Cutover", b: "The swap ran in a single shift: shut the compressor down, de energized and disconnected the old panel with everything documented, rewired to the new panel, powered up, tested, and handed it back to production, all inside the 8 hour maintenance window." },
        { h: "Result", b: "The unit moved off worn mechanical control onto PLC logic with no lost production, the false mode changes and timer drift stopped, and operators got a panel that could actually be maintained going forward." },
      ],
      stack: "Siemens PLC · TIA Portal (ladder logic) · Microsoft Visio · Temperature/flow sensors · Control & solenoid valves",
    },
  },
  // KRIBHCO — was missing
  {
    title: "Cooling Tower Control Panel Modernization",
    blurb: "A 30 year old cooling tower panel ran on relay logic with degraded contacts and mostly broken terminal blocks, on a safety critical system with hard to source spares. I measured the existing panel, pre-built and tested a full replacement board in the workshop with modern relays, MCBs, and terminal blocks, and kept the control logic identical. Isolation (including the 110V vibration switch supply), wire tagging, the board swap, and recommissioning all fit inside the 8 hour window with zero downtime.",
    stack: ["Relay Logic", "MCBs", "Panel Retrofit", "110V Isolation"],
    category: "Industrial Automation",
    metric: "Zero downtime",
  },
  {
    title: "Pump Torque-Converter Speed Control Modernization",
    blurb: "A 30 year old pump ran a two stage cascade where the DCS level controller fed a setpoint to a local speed controller in the pump's own panel. Both the local controller and its speed sensor were obsolete with no spares, so a failure meant an unplanned stop with no fix. I pulled both cascade loops into the Honeywell C300 DCS, fitted a new Pepperl+Fuchs speed sensor on a bracket we fabricated, and re tuned both PID loops online during shutdown at close to normal operating conditions.",
    stack: ["Honeywell DCS", "Cascade PID", "Pepperl+Fuchs", "Online Tuning"],
    category: "Industrial Automation",
    metric: "Dual-loop consolidation",
    details: {
      scope: "Move an aging pump's two stage cascade control into the DCS and replace its obsolete speed sensor, so a single failed part could no longer stop the pump.",
      sections: [
        { h: "What was breaking", b: "The control was a two stage cascade: a level controller in the DCS handed a setpoint to a local speed controller sitting in the pump's original panel. Neither the local controller nor its worn speed sensor had any available spare or equivalent, so if either one failed the pump stopped and there was no repair path." },
        { h: "Approach", b: "I moved both cascade stages into the DCS so nothing depended on the obsolete local panel anymore, put in a modern Pepperl+Fuchs speed sensor, redesigned the sensor mount with the fabrication team, and retraced and reworked the wiring for the new layout." },
        { h: "Execution", b: "I picked the Pepperl+Fuchs sensor and built a custom bracket to fit it to the existing pump structure. I wrote the secondary speed controller inside the Honeywell C300 DCS, set up the level primary to speed secondary cascade PID modules, and kept all the original safety interlocks and pre start conditions intact. I ran new multicore cable from the DCS to the old panel and reworked the terminal routing." },
        { h: "Commissioning and tuning", b: "I brought it up with production during annual shutdown, held the process close to normal running conditions, and re tuned both the level and speed PID loops online against real dynamics rather than a bench approximation, checking stability across the operating range." },
        { h: "Result", b: "There is no longer a single obsolete part that can stop the pump, the solution runs on current vendor hardware, and the loops were tuned at the conditions the pump actually runs at, with no permanent downtime taken." },
      ],
      stack: "Honeywell Experion PKS C300 DCS · Pepperl+Fuchs speed sensor · Cascade PID loops · Fabrication support",
    },
  },
  {
    title: "DCS & Safety System Management: 4000+ Loops",
    blurb: "I ran the day to day of a Honeywell Experion PKS C300 DCS and its Safety Manager ESD covering more than 4000 control loops. That meant RAID5 storage and drive replacement, backups and recovery checks, periodic ESD interlock testing, keeping spare stations ready for one to one swap, and being the person who worked out the root cause when the plant tripped. Availability stayed above 99.5%.",
    stack: ["Honeywell C300", "Safety Manager ESD", "RAID5", "Trip Analysis"],
    category: "Industrial Automation",
    metric: "99.5%+ availability",
    details: {
      scope: "Own the health and uptime of a Honeywell Experion PKS C300 DCS and its Safety Manager ESD carrying more than 4000 control loops across the plant.",
      sections: [
        { h: "The system", b: "A primary C300 server on RAID5 storage drove 4000 plus loops across the fertilizer units, air handling, compressor control, pump speed, and temperature, pressure, and level systems. Operator and engineering stations sat on the plant network, spare stations and server configs were kept ready for one to one replacement, and a Safety Manager ESD handled the safety critical interlocks." },
        { h: "DCS and RAID5 upkeep", b: "I watched server load and availability, managed station access, ran the scheduled backups to RAID5, checked data integrity and recovery, and kept an eye on the disk array, swapping drives when needed so the redundancy never sat degraded." },
        { h: "Safety Manager (ESD)", b: "I verified the emergency shutdown function and interlock operation, watched the safety diagnostics for faults or slow degradation, checked that safety critical loops held their response times, and ran the periodic ESD tests." },
        { h: "Trip analysis", b: "When the plant tripped, I traced the interlocks and separated whether it was the safety system doing its job, a process upset, or an instrument fault, and handed operators a clear root cause so recovery did not stall on guesswork. I also cleared the day to day DCS server, station connectivity, and loop performance issues with minimal impact on running." },
        { h: "Result", b: "Availability held above 99.5% across the 4000 plus loops, the ESD stayed functional, backups and RAID5 kept the data safe, and the plant ran without a critical control system outage on my watch." },
      ],
      stack: "Honeywell Experion PKS C300 DCS · Safety Manager ESD · RAID5 storage · Distributed client-server architecture · 4000+ loops",
    },
  },
  {
    title: "Cracker Unit: 72-Channel Temperature System Upgrade",
    blurb: "The cracker unit's 72 channel temperature scanner had aged out and gone unreliable, and temperature there drives both operation and product quality. I replaced the scanner, put in 72 new K type thermocouples in Inconel thermowells with a signal conditioning junction box, rewired all 72 channels with proper shielding, and simulated and alarm tested every one of them before handing it back.",
    stack: ["Thermocouples", "Inconel Thermowells", "Signal Conditioning", "Alarm Testing"],
    category: "Industrial Automation",
    metric: "72 channels verified",
    details: {
      scope: "Replace the aged 72 channel temperature scanner on the cracker unit and bring the whole measurement chain up to current instrumentation.",
      sections: [
        { h: "What was breaking", b: "The 72 channel scanner had aged and gone unreliable, and several K type thermocouple elements were failing. Temperature here matters for both running the unit and product quality, and the signal conditioning and junction box also needed upgrading, so all 72 channels had to be reconfigured and alarm tested." },
        { h: "Mechanical side", b: "I worked with the mechanical team to fabricate thermowells on the pipeline sized to the new element dimensions, and checked each for proper thermal contact and sensor protection." },
        { h: "Scanner and elements", b: "I procured a modern 72 channel scanner, 72 high temperature K type thermocouples, Inconel thermowells for durability, and a junction box with signal conditioning and reference junction compensation, then installed all of it and landed each element on its channel." },
        { h: "Wiring and configuration", b: "I rewired all 72 channels with proper shielding and grounding, and set each channel's sensor type, range, alarm setpoints, and logging, with clear labeling and documentation so the next person could follow it." },
        { h: "Simulation and alarm testing", b: "I simulated temperature on every one of the 72 channels, checked the scanner response across the range, tested each high and low alarm to confirm it fired at the design temperature, and verified logging, documenting the result per channel." },
        { h: "Result", b: "The cracker unit got back accurate temperature measurement with working alarms and full visibility of the temperature profile, with all 72 channels checked out." },
      ],
      stack: "72-channel scanner · K-type thermocouples · Inconel thermowells · Signal-conditioning junction box · Shielded wiring · Simulation & alarm testing",
    },
  },
  {
    title: "Compressor Panel: Isolator Replacement & Loop Verification",
    blurb: "The isolators in a compressor control panel had aged out and were no longer available as spares, across AI, AO, DI, and DO types feeding 60 loops the compressor depends on. During annual shutdown I documented every isolator, matched each to a Pepperl+Fuchs equivalent, swapped them in place, and then checked all 60 loops end to end from the field transmitter through the panel to the final element.",
    stack: ["Pepperl+Fuchs Isolators", "Loop Verification", "24VDC", "Shutdown Execution"],
    category: "Industrial Automation",
    metric: "60 loops verified",
    details: {
      scope: "Replace the aged isolators in a compressor control panel and confirm all 60 loops that run through them still work end to end.",
      sections: [
        { h: "What was breaking", b: "The panel's isolators had aged past reliable and were no longer stocked as spares. They spanned AI, AO, DI, and DO types feeding 60 loops the compressor depends on, and the swap had to fit inside annual shutdown to avoid taking extra production down." },
        { h: "Documentation and procurement", b: "I went through every installed isolator, captured its electrical spec and function, and built a matched replacement list from the Pepperl+Fuchs catalog, including the single input double output types, chosen to drop straight into the existing positions." },
        { h: "Replacement", b: "During shutdown I pulled the old isolators and fitted the new Pepperl+Fuchs units in the same positions so the circuit layout did not change, checking each one for proper seating and contact." },
        { h: "Wiring and loop checks", b: "I landed everything on printed ferrules and terminal lugs, then walked all 60 loops: continuity from the field transmitter through the panel to the control valve, correct transmission and response on each loop, and no signal degradation." },
        { h: "Result", b: "All 60 loops came back verified end to end, the isolator failure risk is gone, and the panel is good for continued service, done inside the shutdown window with no extra production lost." },
      ],
      stack: "Pepperl+Fuchs isolators (AI/AO/DI/DO) · 24VDC supply · Printed ferrules & terminal lugs · Loop verification procedures",
    },
  },
];

const TIMELINE = [
  {
    year: "Fall 2026",
    now: true,
    role: "Graduate Assistant (Grader), ENPM667 Control of Robotic Systems",
    org: "University of Maryland, College Park",
    desc: "Grading for the graduate controls course I completed in Fall 2025.",
  },
  {
    year: "May 2026 – Aug 2026",
    role: "Research Intern, Robotics & Machine Vision",
    org: "Telehealth & Robotics Lab, Children's National Medical Center · Washington, D.C.",
    desc: "Built a vision and geometry pipeline for surgical tray sorting across 12 tool classes on an Intel RealSense D455. Trained a DINOv2 ViT-L transformer to 94.5% in-domain accuracy, 35 points more robust than a ResNet-50 CNN once background and lighting changed, and paired it with a depth-free ArUco + PCA length gate (±5 mm) and 5-shot multi-angle voting to separate tools that look alike.",
  },
  {
    year: "Sep 2025 – May 2027",
    now: true,
    role: "M.Eng. in Robotics",
    org: "University of Maryland, College Park",
    desc: "Control, robot modeling, perception, planning, stochastic control, ML for physical sensing, and industrial AI. GPA 3.9 / 4.0.",
  },
  {
    year: "May 2023 – Jul 2025",
    role: "Assistant Manager, Instrumentation & Controls",
    org: "KRIBHCO Fertilizers Ltd · Gujarat, India",
    desc: "Held 99.5%+ availability of a Honeywell Safety Manager (ESD) and Experion PKS C300 DCS across 4000+ control loops, owning RAID5 storage, one to one spare station redundancy, periodic ESD interlock testing, and plant trip root cause analysis. Led the air dryer control panel redesign, moving worn bistable relay and timer logic into a Siemens PLC with a single-day cutover inside an 8 hour window.",
  },
  {
    year: "Oct 2019 – Apr 2023",
    role: "Senior Engineer, Instrumentation & Controls",
    org: "KRIBHCO Fertilizers Ltd · Gujarat, India",
    desc: "Moved a 30 year old pump's dual cascade speed control into the Honeywell C300 DCS and retuned both loops online. Upgraded a 72-channel cracker unit temperature system (scanner, K-type thermocouples, Inconel thermowells) and alarm tested every channel. Ran online PID retuning across plant loops, including a 5 hour session on a safety-critical flow loop without stopping production.",
  },
  {
    year: "Oct 2018 – Oct 2019",
    role: "Graduate Engineer Trainee, Instrumentation & Controls",
    org: "KRIBHCO Fertilizers Ltd · Gujarat, India",
    desc: "Held ±0.075% FS measurement accuracy across 4-20 mA and HART loops, pre calibrating and validating 20+ instrument types (Coriolis, guided wave radar, RTD Pt100, Type K/J thermocouples, control valves) against baselines and tracing drift and failure root causes on live process lines.",
  },
  {
    year: "May 2017 – Jun 2017",
    role: "Summer Intern",
    org: "Indian Oil Corporation Ltd · Vadodara, India",
    desc: "Observed operations across a large-scale refinery, with exposure to the instrumentation and controls infrastructure behind continuous hydrocarbon processing.",
  },
  {
    year: "Aug 2014 – May 2018",
    role: "B.Eng., Instrumentation & Control",
    org: "L.D. College of Engineering · Gujarat, India",
    desc: "Foundation in control theory and process instrumentation. Final-year project: a self-regulating IoT plant cultivation system (Arduino, ESP8266, ThingSpeak). GPA 3.3 / 4.0.",
  },
];

const AFFILIATIONS = [
  { org: "International Society of Automation (ISA)", detail: "Member · Baltimore-Washington, D.C. Section" },
];

const CERTIFICATIONS = [
  "Control Valve Sizing (PDH), ISA",
  "Experion PKS C300 Fundamentals & Troubleshooting, Honeywell",
  "M580 PLC Hardware & EcoStruxure Control Expert, Schneider Electric",
  "Process Instrumentation, SCADA & PLC Logic, Siemens",
  "Simscape, Simulink & MATLAB Onramp, MathWorks",
  "Aveva Edge HMI / SCADA Architecture",
  "Docker & Git / GitHub, LinkedIn Learning",
];

const COURSEWORK = [
  { term: "Fall 2026", items: ["Stochastic Control", "ML for Physical Sensing & Perception", "Industrial AI"] },
  { term: "Spring 2026", items: ["Autonomous Robots", "Perception for Autonomous Robots", "Planning for Autonomous Robots"] },
  { term: "Fall 2025", items: ["Control of Robotic Systems", "Robot Modeling", "Robot Programming"] },
];

const T = { tint: "var(--accent-text)", soft: "var(--accent-soft)" };
const CAT = {
  "Autonomous Systems": { label: "Autonomous", ...T },
  "Perception & Vision": { label: "Computer Vision / ML", ...T },
  "Classical & Industrial Controls": { label: "Controls", ...T },
  "Industrial Automation": { label: "Industrial", ...T },
  "Industrial AI": { label: "Industrial AI", ...T },
};

const NAV = [["work", "Work"], ["path", "Experience"], ["credentials", "Credentials"]];

/* ═══════════════════════════════════════════════════════════
   PROJECT CARD
═══════════════════════════════════════════════════════════ */

function DetailModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  const d = project.details;
  const meta = CAT[project.category] || {};
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="detail-box" onMouseDown={(e) => e.stopPropagation()} style={{ "--tint": meta.tint, "--soft": meta.soft }}>
        <div className="detail-head">
          <div>
            <span className="detail-cat">{meta.label}</span>
            <h3>{project.title}</h3>
          </div>
          <button onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="detail-body">
          {d.scope && <p className="detail-scope"><span>Scope</span>{d.scope}</p>}
          {d.sections.map((s, i) => (
            <div key={i} className="detail-sec">
              <h4>{s.h}</h4>
              <p>{s.b}</p>
            </div>
          ))}
          {d.stack && <div className="detail-stack"><span>Stack</span>{d.stack}</div>}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ p, onPlay, onDetails }) {
  const meta = CAT[p.category] || {};
  return (
    <article className={`card ${p.featured ? "card-feat" : ""}`} style={{ "--tint": meta.tint, "--soft": meta.soft }}>
      <div className="card-top">
        <span className="card-cat">{meta.label}</span>
        {p.metric && <span className="card-metric">{p.metric}</span>}
      </div>
      <h3 className="card-title">{p.title}</h3>
      <p className="card-blurb">{p.blurb}</p>
      <div className="card-stack">
        {p.stack.map((t) => <span key={t} className="tag">{t}</span>)}
      </div>
      <div className="card-links">
        {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="clink"><Github size={14} /> Code</a>}
        {p.videoSrc && <button onClick={() => onPlay(p.videoSrc)} className="clink accent"><Play size={12} fill="currentColor" /> Demo</button>}
        {p.videoUrl && <a href={p.videoUrl} target="_blank" rel="noopener noreferrer" className="clink accent"><Play size={12} fill="currentColor" /> Demo</a>}
        {p.youtube && <a href={p.youtube} target="_blank" rel="noopener noreferrer" className="clink yt"><Youtube size={14} fill="currentColor" /> YouTube</a>}
        {p.pdf && <a href={`${BASE}${p.pdf}`} target="_blank" rel="noopener noreferrer" className="clink"><FileText size={14} /> Report</a>}
        {p.details && <button onClick={() => onDetails(p)} className="clink accent"><FileText size={14} /> View details</button>}
      </div>
    </article>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP
═══════════════════════════════════════════════════════════ */

export default function App() {
  const typed = useTyped(["Robotics & Controls Engineer", "Industrial Automation Specialist", "ROS 2 · C++ · Python · MATLAB", "M.Eng. Robotics @ UMD"]);
  const [filter, setFilter] = useState("All");
  const [modalVideo, setModalVideo] = useState(null);
  const [detailProject, setDetailProject] = useState(null);
  const [active, setActive] = useState("work");
  const [copied, setCopied] = useState("");
  const [photoOpen, setPhotoOpen] = useState(false);

  const copyText = (text, label) => {
    navigator.clipboard?.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 1800);
  };

  useEffect(() => {
    const main = document.querySelector(".right-pane");
    const fn = () => {
      const secs = ["work", "path", "credentials"];
      const y = (main?.scrollTop || window.scrollY) + 120;
      for (let i = secs.length - 1; i >= 0; i--) {
        const el = document.getElementById(secs[i]);
        if (el && el.offsetTop <= y) { setActive(secs[i]); break; }
      }
    };
    main?.addEventListener("scroll", fn);
    window.addEventListener("scroll", fn);
    return () => { main?.removeEventListener("scroll", fn); window.removeEventListener("scroll", fn); };
  }, []);

  const counts = {
    All: PROJECTS.length,
    "Autonomous Systems": PROJECTS.filter(p => p.category === "Autonomous Systems").length,
    "Perception & Vision": PROJECTS.filter(p => p.category === "Perception & Vision").length,
    "Industrial AI": PROJECTS.filter(p => p.category === "Industrial AI").length,
    "Industrial Automation": PROJECTS.filter(p => p.category === "Industrial Automation").length,
    "Classical & Industrial Controls": PROJECTS.filter(p => p.category === "Classical & Industrial Controls").length,
  };
  const shown = PROJECTS.filter(p => filter === "All" || p.category === filter);

  return (
    <div className="app">
      <style>{CSS}</style>

      {/* ── LEFT RAIL ── */}
      <aside className="left-pane">
        <div className="rail-top">
          <button className="avatar-wrap" onClick={() => setPhotoOpen(true)} aria-label="View larger photo">
            <img src={profileImg} alt="Rahul Ravi VK" className="avatar" />
          </button>
          <div className="badge">Open to full-time roles starting June 2027</div>
          <h1 className="name">Rahul Ravi <span>VK</span></h1>
          <div className="typed">{typed}<span className="cursor" /></div>
          <p className="tagline">
            Six years tuning safety-critical industrial control systems, now widening my
            expertise into robotics, computer vision, and industrial AI/ML through an M.Eng.
            at the University of Maryland, College Park.
          </p>

          <div className="rail-loc"><MapPin size={13} /> College Park, MD · DMV Area</div>

          <div className="socials">
            <button onClick={() => copyText("ravivk.rahul@gmail.com", "Email copied: ravivk.rahul@gmail.com")} className="soc" aria-label="Copy email"><Mail size={19} /></button>
            <a href="https://www.linkedin.com/in/rahulravivk/" target="_blank" rel="noopener noreferrer" className="soc" aria-label="LinkedIn"><Linkedin size={19} /></a>
            <a href="https://github.com/ravivkrahul" target="_blank" rel="noopener noreferrer" className="soc" aria-label="GitHub"><Github size={19} /></a>
            <button onClick={() => copyText("abhyutthanam", "Discord copied: abhyutthanam")} className="soc" aria-label="Copy Discord username"><DiscordIcon /></button>
          </div>
          {copied && <div className="copied-toast">{copied}</div>}

          <nav className="rail-nav">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>
                <span className="rail-nav-dot" />{label}
              </a>
            ))}
          </nav>
        </div>

        <div className="rail-foot">
          <span>© 2026 Rahul Ravi VK</span>
        </div>
      </aside>

      {/* ── RIGHT CONTENT ── */}
      <main className="right-pane">

        {/* WORK */}
        <section className="block" id="work">
          <header className="block-head">
            <span className="eyebrow">01 · Selected work</span>
            <h2>Projects</h2>
          </header>

          <div className="filters">
            {["All", "Autonomous Systems", "Perception & Vision", "Industrial AI", "Industrial Automation", "Classical & Industrial Controls"].map(f => (
              <button key={f} className={`fbtn ${filter === f ? "on" : ""}`} onClick={() => setFilter(f)}>
                {f === "All" ? "All" : CAT[f].label}
                <span className="fcount">{counts[f]}</span>
              </button>
            ))}
          </div>

          <div className="grid">
            {shown.map((p, i) => <ProjectCard key={i} p={p} onPlay={setModalVideo} onDetails={setDetailProject} />)}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="block alt" id="path">
          <header className="block-head">
            <span className="eyebrow">02 · Experience & education</span>
            <h2>From the control room to the robotics lab.</h2>
          </header>

          <div className="timeline">
            {TIMELINE.map((t, i) => (
              <div key={i} className={`tl ${t.now ? "tl-now" : ""}`}>
                <div className="tl-rail"><span className="tl-dot" /></div>
                <div className="tl-body">
                  <span className="tl-year">{t.year}</span>
                  <h4 className="tl-role">{t.role}</h4>
                  <span className="tl-org">{t.org}</span>
                  <p className="tl-desc">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CREDENTIALS */}
        <section className="block" id="credentials">
          <header className="block-head">
            <span className="eyebrow">03 · Credentials</span>
            <h2>Coursework & certifications.</h2>
          </header>

          <div className="cred-grid">
            <div className="cred-col">
              <div className="cred-label"><GraduationCap size={16} /> Graduate coursework · UMD</div>
              <div className="courses">
                {COURSEWORK.map((c) => (
                  <div key={c.term} className="course-row">
                    <span className="course-term">{c.term}</span>
                    <span className="course-items">{c.items.join(" · ")}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="cred-col">
              <div className="cred-label"><Award size={16} /> Professional certifications</div>
              <ul className="cert-list">
                {CERTIFICATIONS.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          </div>

          <div className="affil">
            <div className="cred-label"><Award size={16} /> Professional affiliations</div>
            {AFFILIATIONS.map((a, i) => (
              <div key={i} className="affil-row">
                <span className="affil-org">{a.org}</span>
                <span className="affil-detail">{a.detail}</span>
              </div>
            ))}
          </div>

          <div className="closer">
            <h3>Let's build something.</h3>
            <p>Open to robotics engineering roles, research collaborations, and hard automation problems.</p>
            <div className="closer-links">
              <button onClick={() => copyText("ravivk.rahul@gmail.com", "Email copied: ravivk.rahul@gmail.com")} className="btn-fill">ravivk.rahul@gmail.com</button>
              <a href="https://www.linkedin.com/in/rahulravivk/" target="_blank" rel="noopener noreferrer" className="btn-line">LinkedIn <ArrowUpRight size={14} /></a>
              <a href="https://github.com/ravivkrahul" target="_blank" rel="noopener noreferrer" className="btn-line">GitHub <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </section>
      </main>

      {modalVideo && <VideoModal videoSrc={modalVideo} onClose={() => setModalVideo(null)} />}
      {detailProject && <DetailModal project={detailProject} onClose={() => setDetailProject(null)} />}

      {photoOpen && (
        <div className="photo-backdrop" onClick={() => setPhotoOpen(false)}>
          <img src={profileImg} alt="Rahul Ravi VK" className="photo-large" onClick={(e) => e.stopPropagation()} />
          <button className="photo-close" onClick={() => setPhotoOpen(false)} aria-label="Close"><X size={22} /></button>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STYLES
═══════════════════════════════════════════════════════════ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Roboto+Serif:opsz,wght@8..144,400;8..144,500;8..144,600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root{
  --paper:#01010d;
  --paper2:#0a0a1a;
  --card:#111122;
  --ink:#eef0f8;
  --ink2:#a7abc2;
  --ink3:#6d7190;
  --line:#22223c;
  --line2:#323253;
  /* 3-colour system — Onyx Black #01010D · Electric Indigo #6331FB · Tropical Mint #88F9C0
     indigo  = fills (buttons, active filter, dots)
     indigo-text = every piece of indigo text/icon (readable tint of the same hue)
     mint    = highlights only (metrics, current-role marker, toast) */
  --accent:#6331fb;
  --accent-text:#9b82ff;
  --accent-soft:#1b1444;
  --mint:#88f9c0;
  --mint-soft:#0f2a20;
  --serif:'Roboto Serif',Georgia,serif;
  --sans:'Inter',system-ui,sans-serif;
  --mono:'JetBrains Mono',monospace;
}
*{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{font-family:var(--sans);background:var(--paper);color:var(--ink);line-height:1.6;-webkit-font-smoothing:antialiased;}
a{text-decoration:none;color:inherit;}
button{font-family:inherit;cursor:pointer;border:none;background:none;}
::selection{background:var(--accent-soft);}

.app{display:flex;min-height:100vh;}

/* ── LEFT RAIL ── */
.left-pane{width:38%;max-width:520px;position:fixed;top:0;left:0;height:100vh;padding:44px 52px 28px;
  background:var(--paper2);border-right:1px solid var(--line);display:flex;flex-direction:column;
  justify-content:space-between;overflow:hidden;}
.left-pane::before{content:'';position:absolute;top:0;left:0;right:0;height:220px;
  background:linear-gradient(180deg,rgba(99,49,251,0.16),transparent);pointer-events:none;}
.rail-top{position:relative;}
.avatar-wrap{width:132px;height:132px;border-radius:50%;padding:4px;background:var(--card);
  border:1px solid var(--line2);margin-bottom:26px;box-shadow:0 8px 26px rgba(0,0,0,0.45);
  cursor:pointer;transition:transform .2s,box-shadow .2s;display:block;}
.avatar-wrap:hover{transform:scale(1.03);box-shadow:0 12px 32px rgba(99,49,251,0.3);}
.avatar{width:100%;height:100%;border-radius:50%;object-fit:cover;filter:grayscale(6%);display:block;}
.badge{display:inline-block;font-size:11px;font-weight:600;letter-spacing:0.02em;color:var(--accent-text);
  background:var(--accent-soft);padding:6px 13px;border-radius:100px;margin-bottom:20px;}
.name{font-family:var(--serif);font-size:2.7rem;font-weight:500;line-height:1.05;letter-spacing:-0.02em;margin-bottom:14px;}
.name span{color:var(--accent-text);font-style:italic;}
.typed{font-family:var(--mono);font-size:0.9rem;color:var(--accent-text);min-height:24px;margin-bottom:22px;}
.cursor{display:inline-block;width:2px;height:1em;background:var(--accent);margin-left:2px;
  animation:blink 1s infinite;vertical-align:middle;}
.tagline{font-size:1rem;line-height:1.65;color:var(--ink2);margin-bottom:20px;max-width:38ch;}
.rail-loc{display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:12px;
  color:var(--ink3);margin-bottom:26px;}
.socials{display:flex;gap:12px;margin-bottom:26px;}
.soc{width:42px;height:42px;display:flex;align-items:center;justify-content:center;border-radius:50%;
  border:1px solid var(--line2);color:var(--ink2);transition:all .2s;}
.soc:hover{color:var(--accent-text);border-color:var(--accent);transform:translateY(-2px);}
.rail-cta{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:36px;}
.copied-toast{font-family:var(--mono);font-size:11.5px;color:var(--mint);background:var(--mint-soft);
  padding:8px 13px;border-radius:8px;margin-bottom:20px;display:inline-block;animation:fade .2s ease;}

.btn-fill{display:inline-flex;align-items:center;gap:7px;background:var(--accent);color:#fff;
  font-size:13.5px;font-weight:500;padding:11px 20px;border-radius:100px;transition:all .2s;}
.btn-fill:hover{background:#7651ff;transform:translateY(-1px);}
.btn-line{display:inline-flex;align-items:center;gap:6px;color:var(--ink);font-size:13.5px;font-weight:500;
  padding:11px 20px;border-radius:100px;border:1px solid var(--line2);transition:all .2s;}
.btn-line:hover{border-color:var(--accent);color:var(--accent-text);}

.rail-nav{display:flex;flex-direction:column;gap:2px;border-top:1px solid var(--line);padding-top:24px;}
.rail-nav a{display:flex;align-items:center;gap:11px;font-size:14px;color:var(--ink3);
  padding:8px 0;transition:color .2s;letter-spacing:0.01em;}
.rail-nav a:hover{color:var(--ink);}
.rail-nav a.on{color:var(--accent-text);font-weight:500;}
.rail-nav-dot{width:6px;height:6px;border-radius:50%;background:currentColor;opacity:0.45;transition:opacity .2s;}
.rail-nav a.on .rail-nav-dot{opacity:1;}
.rail-foot{font-family:var(--mono);font-size:11px;color:var(--ink3);padding-top:24px;}

/* ── RIGHT ── */
.right-pane{width:62%;margin-left:38%;min-height:100vh;}
@media(min-width:1600px){.left-pane{max-width:560px;} .right-pane{margin-left:520px;width:auto;flex:1;}}

.block{max-width:920px;padding:88px 72px;}
.block.alt{background:var(--paper2);border-top:1px solid var(--line);border-bottom:1px solid var(--line);
  max-width:none;}
.block.alt > *{max-width:920px;}
.block-head{margin-bottom:44px;max-width:60ch;}
.eyebrow{display:inline-block;font-family:var(--mono);font-size:12px;letter-spacing:0.12em;text-transform:uppercase;
  color:var(--accent-text);margin-bottom:18px;}
.block-head h2{font-family:var(--serif);font-size:clamp(1.7rem,3vw,2.5rem);font-weight:500;
  letter-spacing:-0.02em;line-height:1.12;margin-bottom:16px;}
.block-head p{font-size:1.05rem;line-height:1.65;color:var(--ink2);}
.block-head strong{color:var(--ink);font-weight:600;}

/* filters */
.filters{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:32px;}
.fbtn{display:inline-flex;align-items:center;gap:9px;font-size:13.5px;font-weight:500;color:var(--ink2);
  padding:9px 16px;border-radius:100px;border:1px solid var(--line2);transition:all .2s;}
.fbtn:hover{border-color:var(--ink3);}
.fbtn.on{background:var(--accent);color:#fff;border-color:var(--accent);}
.fcount{font-family:var(--mono);font-size:11px;opacity:0.7;}
.fbtn.on .fcount{opacity:0.9;}

/* grid */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:26px;
  display:flex;flex-direction:column;position:relative;overflow:hidden;
  transition:transform .2s,box-shadow .2s,border-color .2s;}
.card::before{content:'';position:absolute;top:0;left:0;width:100%;height:3px;background:var(--accent);
  opacity:0;transition:opacity .2s;}
.card:hover{transform:translateY(-4px);box-shadow:0 16px 32px -14px rgba(0,0,0,0.6);border-color:var(--line2);}
.card:hover::before{opacity:1;}
.card-feat{border-color:var(--line2);box-shadow:0 4px 18px -12px rgba(0,0,0,0.5);}
.card-feat::before{opacity:0.5;}
.card-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:15px;}
.card-cat{font-family:var(--mono);font-size:10px;letter-spacing:0.06em;text-transform:uppercase;font-weight:600;
  color:var(--tint);background:var(--soft);padding:4px 10px;border-radius:100px;}
.card-metric{font-family:var(--mono);font-size:10.5px;color:var(--mint);letter-spacing:0.02em;}
.card-title{font-family:var(--serif);font-size:1.28rem;font-weight:500;letter-spacing:-0.01em;
  line-height:1.25;margin-bottom:12px;}
.card-blurb{font-size:14px;line-height:1.65;color:var(--ink2);margin-bottom:20px;flex:1;}
.card-stack{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:22px;}
.tag{font-family:var(--mono);font-size:10.5px;color:var(--ink2);background:var(--paper2);
  border:1px solid var(--line);padding:4px 10px;border-radius:100px;}
.card-links{display:flex;gap:16px;flex-wrap:wrap;padding-top:16px;border-top:1px solid var(--line);margin-top:auto;}
.clink{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:var(--ink2);transition:color .2s;}
.clink:hover{color:var(--accent-text);}
.clink.accent{color:var(--accent-text);}
.clink.yt:hover{color:var(--accent-text);}

/* timeline */
.timeline{position:relative;}
.tl{display:grid;grid-template-columns:24px 1fr;gap:20px;}
.tl-rail{display:flex;flex-direction:column;align-items:center;}
.tl-rail::after{content:'';flex:1;width:2px;background:var(--line2);}
.tl:last-child .tl-rail::after{display:none;}
.tl-dot{width:13px;height:13px;border-radius:50%;background:var(--paper2);border:2px solid var(--line2);
  margin-top:4px;flex-shrink:0;}
.tl-now .tl-dot{background:var(--mint);border-color:var(--mint);box-shadow:0 0 0 4px var(--mint-soft);}
.tl-body{padding-bottom:34px;}
.tl:last-child .tl-body{padding-bottom:0;}
.tl-year{font-family:var(--mono);font-size:12px;color:var(--accent-text);letter-spacing:0.02em;}
.tl-role{font-size:1.1rem;font-weight:600;letter-spacing:-0.01em;margin:4px 0 2px;}
.tl-org{font-size:13.5px;color:var(--ink3);}
.tl-desc{font-size:14px;line-height:1.6;color:var(--ink2);margin-top:8px;max-width:62ch;}

/* credentials */
.cred-grid{display:grid;grid-template-columns:1fr 1fr;gap:44px;margin-bottom:72px;}
.cred-label{display:flex;align-items:center;gap:9px;font-family:var(--mono);font-size:12px;font-weight:500;
  letter-spacing:0.04em;text-transform:uppercase;color:var(--accent-text);margin-bottom:22px;
  padding-bottom:14px;border-bottom:1px solid var(--line2);}
.courses{display:flex;flex-direction:column;gap:18px;}
.course-row{display:flex;flex-direction:column;gap:5px;}
.course-term{font-family:var(--mono);font-size:11.5px;color:var(--ink3);}
.course-items{font-size:14.5px;color:var(--ink);line-height:1.5;}
.cert-list{list-style:none;display:flex;flex-direction:column;gap:13px;}
.cert-list li{font-size:14px;color:var(--ink2);line-height:1.5;padding-left:20px;position:relative;}
.cert-list li::before{content:'';position:absolute;left:0;top:8px;width:6px;height:6px;border-radius:50%;
  background:var(--accent);opacity:0.5;}

/* closer */
.affil{margin-bottom:72px;}
.affil-row{display:flex;flex-direction:column;gap:4px;padding:16px 20px;background:var(--card);
  border:1px solid var(--line);border-radius:12px;max-width:60ch;}
.affil-org{font-size:15px;font-weight:600;color:var(--ink);letter-spacing:-0.01em;}
.affil-detail{font-family:var(--mono);font-size:12px;color:var(--ink3);letter-spacing:0.02em;}
.closer{border-top:1px solid var(--line);padding-top:56px;text-align:center;}
.closer h3{font-family:var(--serif);font-size:clamp(1.8rem,3.5vw,2.6rem);font-weight:500;
  letter-spacing:-0.02em;margin-bottom:14px;}
.closer p{font-size:1.05rem;color:var(--ink2);margin-bottom:32px;max-width:50ch;margin-left:auto;margin-right:auto;}
.closer-links{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;}

/* modal */
.modal-backdrop{position:fixed;inset:0;z-index:500;background:rgba(1,1,13,0.7);backdrop-filter:blur(5px);
  display:flex;align-items:center;justify-content:center;padding:24px;animation:fade .2s ease;}
.modal-box{width:100%;max-width:860px;background:var(--card);border-radius:14px;overflow:hidden;
  box-shadow:0 30px 70px rgba(0,0,0,0.3);}
.modal-header{display:flex;justify-content:space-between;align-items:center;padding:15px 20px;
  border-bottom:1px solid var(--line);font-family:var(--mono);font-size:12.5px;color:var(--ink2);}
.modal-header button{color:var(--ink3);display:flex;}
.modal-header button:hover{color:var(--ink);}
.modal-video{aspect-ratio:16/9;background:#000;}
.modal-video iframe{width:100%;height:100%;border:none;}

/* detail modal */
.detail-box{width:100%;max-width:720px;max-height:88vh;background:var(--card);border-radius:16px;
  overflow:hidden;display:flex;flex-direction:column;box-shadow:0 30px 70px rgba(0,0,0,0.3);animation:fade .2s ease;}
.detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;padding:26px 30px;
  border-bottom:1px solid var(--line);background:var(--soft);}
.detail-cat{display:inline-block;font-family:var(--mono);font-size:10.5px;letter-spacing:0.06em;text-transform:uppercase;
  font-weight:600;color:var(--tint);margin-bottom:10px;}
.detail-head h3{font-family:var(--serif);font-size:1.4rem;font-weight:500;letter-spacing:-0.01em;line-height:1.25;}
.detail-head button{color:var(--ink3);display:flex;flex-shrink:0;margin-top:2px;}
.detail-head button:hover{color:var(--ink);}
.detail-body{padding:26px 30px 32px;overflow-y:auto;}
.detail-scope{font-size:14.5px;line-height:1.6;color:var(--ink);margin-bottom:26px;padding:16px 18px;
  background:var(--paper2);border-radius:10px;border-left:3px solid var(--tint);}
.detail-scope span{display:block;font-family:var(--mono);font-size:10.5px;letter-spacing:0.08em;text-transform:uppercase;
  color:var(--tint);margin-bottom:7px;font-weight:600;}
.detail-sec{margin-bottom:22px;}
.detail-sec h4{font-size:14px;font-weight:600;color:var(--ink);margin-bottom:7px;letter-spacing:-0.01em;}
.detail-sec p{font-size:14px;line-height:1.7;color:var(--ink2);}
.detail-stack{margin-top:6px;padding-top:20px;border-top:1px solid var(--line);font-size:13px;line-height:1.6;color:var(--ink2);}
.detail-stack span{display:block;font-family:var(--mono);font-size:10.5px;letter-spacing:0.08em;text-transform:uppercase;
  color:var(--tint);margin-bottom:7px;font-weight:600;}

/* photo lightbox */
.photo-backdrop{position:fixed;inset:0;z-index:600;background:rgba(1,1,13,0.82);backdrop-filter:blur(6px);
  display:flex;align-items:center;justify-content:center;padding:32px;animation:fade .2s ease;cursor:zoom-out;}
.photo-large{max-width:min(480px,90vw);max-height:88vh;width:auto;border-radius:16px;
  box-shadow:0 30px 80px rgba(0,0,0,0.4);cursor:default;}
.photo-close{position:absolute;top:24px;right:24px;width:44px;height:44px;border-radius:50%;
  background:rgba(255,255,255,0.12);color:#fff;display:flex;align-items:center;justify-content:center;transition:background .2s;}
.photo-close:hover{background:rgba(255,255,255,0.22);}

@keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
@keyframes fade{from{opacity:0;}to{opacity:1;}}

/* ── RESPONSIVE ── */
@media(max-width:1080px){
  .app{flex-direction:column;}
  .left-pane{width:100%;max-width:none;position:relative;height:auto;
    border-right:none;border-bottom:1px solid var(--line);padding:44px 32px 32px;}
  .right-pane{width:100%;margin-left:0;}
  .rail-nav{display:none;}
  .block{padding:64px 32px;max-width:none;}
  .cred-grid{grid-template-columns:1fr;gap:44px;}
}
@media(max-width:560px){
  .left-pane{padding:36px 22px 24px;}
  .name{font-size:2.2rem;}
  .block{padding:52px 22px;}
  .grid{grid-template-columns:1fr;}
  .tl-desc{max-width:none;}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important;}}
`;