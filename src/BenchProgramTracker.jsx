import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, RotateCcw, TrendingUp, Calendar, Edit2, Save, X } from 'lucide-react';

const BenchProgramTracker = () => {
  const [completedDays, setCompletedDays] = useState(() => {
    const saved = localStorage.getItem('benchProgramProgress');
    return saved ? JSON.parse(saved) : {};
  });

  const [workoutData, setWorkoutData] = useState(() => {
    const saved = localStorage.getItem('benchProgramWorkoutData');
    return saved ? JSON.parse(saved) : {};
  });

  const [editingExercise, setEditingExercise] = useState(null);
  const [tempWeight, setTempWeight] = useState('');
  const [tempReps, setTempReps] = useState('');
  const [showExerciseModal, setShowExerciseModal] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);

  const [selectedWeek, setSelectedWeek] = useState(1);

  useEffect(() => {
    localStorage.setItem('benchProgramProgress', JSON.stringify(completedDays));
  }, [completedDays]);

  useEffect(() => {
    localStorage.setItem('benchProgramWorkoutData', JSON.stringify(workoutData));
  }, [workoutData]);

  const exerciseInstructions = {
    "Bench Press (Barbell)": {
      name: "Barbell Bench Press",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bench-Press.gif",
      steps: [
        "Lie flat on the bench with your eyes directly under the bar",
        "Grip the bar slightly wider than shoulder-width with a full grip (thumbs around the bar)",
        "Unrack the bar and position it directly over your chest with arms fully extended",
        "Lower the bar in a controlled manner to your mid-chest, keeping elbows at about 45-degree angle",
        "Press the bar back up explosively to the starting position",
        "Maintain tight shoulder blades, arched lower back, and feet flat on the floor throughout"
      ],
      tips: [
        "Keep your shoulder blades retracted and pressed into the bench",
        "Drive through your legs to maintain stability",
        "The bar path should be slightly diagonal, not straight up and down",
        "Touch your chest lightly, don't bounce the bar"
      ]
    },
    "Incline DB Bench Press": {
      name: "Incline Dumbbell Bench Press",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Dumbbell-Press.gif",
      steps: [
        "Set the bench to a 30-45 degree incline",
        "Sit on the bench with a dumbbell in each hand resting on your thighs",
        "Lie back and bring the dumbbells to shoulder level with palms facing forward",
        "Press the dumbbells up until arms are fully extended, bringing them slightly together at the top",
        "Lower the dumbbells in a controlled manner back to shoulder level",
        "Maintain a natural arch in your lower back and keep feet flat on the floor"
      ],
      tips: [
        "Don't incline the bench too steep (over 45°) or it becomes more of a shoulder exercise",
        "Control the negative portion for 2-3 seconds",
        "Keep your shoulder blades retracted throughout the movement",
        "Don't let dumbbells drift too far apart at the bottom"
      ]
    },
    "Paused Bench Press": {
      name: "Paused Bench Press",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bench-Press.gif",
      steps: [
        "Set up exactly like a regular bench press",
        "Lower the bar to your chest in a controlled manner",
        "Pause the bar completely still on your chest for 1-2 seconds",
        "Maintain tension throughout your body during the pause",
        "Press the bar back up explosively after the pause",
        "Complete the rep with full lockout"
      ],
      tips: [
        "Don't relax during the pause - stay tight",
        "Don't bounce the bar off your chest",
        "Use lighter weight than your regular bench press",
        "Focus on explosive power out of the pause"
      ]
    },
    "Machine Shoulder Press": {
      name: "Machine Shoulder Press",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lever-Shoulder-Press.gif",
      steps: [
        "Adjust the seat so the handles are at shoulder height",
        "Sit with your back firmly against the pad",
        "Grip the handles with palms facing forward",
        "Press the handles up until arms are fully extended",
        "Lower back down in a controlled manner to shoulder level",
        "Maintain core tension throughout"
      ],
      tips: [
        "Don't arch your lower back excessively",
        "Keep your head neutral, don't crane your neck",
        "Full range of motion - don't short the reps",
        "Control the weight, don't use momentum"
      ]
    },
    "Machine Lateral Raise": {
      name: "Machine Lateral Raise",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lateral-Raise.gif",
      steps: [
        "Adjust the seat so your shoulders align with the pivot point",
        "Sit with your back against the pad",
        "Place your arms against the pads",
        "Raise your arms out to the sides until they're parallel to the ground",
        "Hold briefly at the top",
        "Lower back down in a controlled manner"
      ],
      tips: [
        "Don't shrug your shoulders up",
        "Lead with your elbows, not your hands",
        "Keep a slight bend in your elbows",
        "Focus on using your side delts, not traps"
      ]
    },
    "Cable Triceps Pushdown": {
      name: "Cable Triceps Pushdown",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/rope-push-down.gif",
      steps: [
        "Stand facing the cable machine with a straight or rope attachment",
        "Grip the attachment with palms facing down (or neutral for rope)",
        "Keep elbows tucked at your sides",
        "Push the attachment down by extending your elbows",
        "Squeeze your triceps at the bottom",
        "Return to starting position with control"
      ],
      tips: [
        "Keep your upper arms stationary",
        "Don't lean forward excessively",
        "Full extension at the bottom is key",
        "Control the weight on the way up"
      ]
    },
    "Overhead Cable Triceps Extension": {
      name: "Overhead Cable Triceps Extension",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Overhead-Cable-Triceps-Extension.gif",
      steps: [
        "Face away from the cable machine with a rope attachment overhead",
        "Step forward to create tension",
        "Hold the rope behind your head with elbows bent",
        "Extend your arms forward and up",
        "Squeeze your triceps at full extension",
        "Return to starting position with control"
      ],
      tips: [
        "Keep your elbows in, don't let them flare out",
        "Maintain an upright torso",
        "Full stretch at the bottom, full contraction at the top",
        "Don't use your shoulders to push"
      ]
    },
    "Cable Fly (Mid)": {
      name: "Cable Fly (Mid-Height)",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/CABLE-CHEST-FLY.gif",
      steps: [
        "Set cables to mid-height (shoulder level)",
        "Stand in the center with one foot forward for stability",
        "Hold handles with arms extended out to sides, slight bend in elbows",
        "Bring handles together in front of your chest in a hugging motion",
        "Squeeze your chest at the peak contraction",
        "Return to starting position with control, feeling the stretch"
      ],
      tips: [
        "Keep the same elbow angle throughout - don't turn it into a press",
        "Focus on squeezing your chest, not pushing with your arms",
        "Don't let your shoulders round forward",
        "Maintain tension throughout the entire range of motion"
      ]
    },
    "Pull-Up": {
      name: "Pull-Up",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Pull-up.gif",
      steps: [
        "Hang from the bar with an overhand grip slightly wider than shoulder-width",
        "Start from a dead hang with arms fully extended",
        "Pull yourself up by driving your elbows down and back",
        "Continue until your chin clears the bar",
        "Lower yourself back down with control to full extension",
        "Repeat without swinging or using momentum"
      ],
      tips: [
        "Engage your lats, not just your arms",
        "Keep your core tight to prevent swinging",
        "Don't kip or use leg drive",
        "Full range of motion on every rep"
      ]
    },
    "Seated Row (Machine)": {
      name: "Seated Machine Row",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Cable-Row.gif",
      steps: [
        "Sit on the machine with your chest against the pad",
        "Grip the handles with arms extended",
        "Pull the handles toward your torso, driving your elbows back",
        "Squeeze your shoulder blades together at the peak contraction",
        "Slowly return to the starting position",
        "Maintain an upright posture throughout"
      ],
      tips: [
        "Lead with your elbows, not your hands",
        "Don't use momentum or lean back",
        "Focus on squeezing your back, not pulling with your arms",
        "Keep your chest on the pad throughout"
      ]
    },
    "Lat Pulldown (Cable)": {
      name: "Lat Pulldown",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lat-Pulldown.gif",
      steps: [
        "Sit at the lat pulldown station and secure your thighs under the pads",
        "Grip the bar slightly wider than shoulder-width with an overhand grip",
        "Pull the bar down toward your upper chest",
        "Drive your elbows down and back",
        "Squeeze your lats at the bottom",
        "Return to starting position with control"
      ],
      tips: [
        "Don't lean back excessively",
        "Think about pulling your elbows down, not the bar",
        "Keep your chest up and shoulders back",
        "Control the weight, don't let it pull you up"
      ]
    },
    "Lat Pullover (Cable/Machine)": {
      name: "Lat Pullover",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Straight-Arm-Cable-Pulldown.gif",
      steps: [
        "Stand facing the cable machine with a straight bar or rope at high position",
        "Grip the attachment with arms extended overhead",
        "Keep a slight bend in your elbows",
        "Pull the attachment down in an arc to your thighs",
        "Squeeze your lats at the bottom",
        "Return to starting position with control"
      ],
      tips: [
        "Keep your core tight and don't arch your back",
        "Maintain the same elbow angle throughout",
        "Focus on pulling with your lats, not your arms",
        "Don't use momentum"
      ]
    },
    "Rear-Delt Machine Fly": {
      name: "Rear Delt Fly (Machine)",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Rear-Delt-Cable-Raise.gif",
      steps: [
        "Adjust the seat so handles are at shoulder height",
        "Sit facing the machine with chest against the pad",
        "Grip the handles with palms facing each other",
        "Pull the handles apart in a reverse fly motion",
        "Squeeze your rear delts and upper back",
        "Return to starting position with control"
      ],
      tips: [
        "Lead with your elbows, not your hands",
        "Keep a slight bend in your elbows",
        "Don't use your traps - isolate rear delts",
        "Focus on the mind-muscle connection"
      ]
    },
    "Hammer Curl (DB)": {
      name: "Hammer Curl",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Hammer-Curl.gif",
      steps: [
        "Stand with a dumbbell in each hand, palms facing your torso",
        "Keep your elbows close to your sides",
        "Curl the dumbbells up while maintaining the neutral grip",
        "Squeeze your biceps and forearms at the top",
        "Lower the weights back down with control",
        "Keep your upper arms stationary"
      ],
      tips: [
        "Don't swing the weights",
        "Keep your wrists straight",
        "Control the eccentric (lowering) portion",
        "Can be done alternating or simultaneously"
      ]
    },
    "DB Preacher Curl": {
      name: "Dumbbell Preacher Curl",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Preacher-Curl.gif",
      steps: [
        "Sit at a preacher bench with your upper arms resting on the pad",
        "Hold a dumbbell with an underhand grip",
        "Curl the dumbbell up toward your shoulder",
        "Squeeze your bicep at the top",
        "Lower the weight back down with control",
        "Don't let your arm fully extend at the bottom to maintain tension"
      ],
      tips: [
        "Keep your upper arm pressed against the pad",
        "Don't lean back or use body English",
        "Control the negative for maximum growth",
        "Can be done one arm at a time or both simultaneously"
      ]
    },
    "Hack Squat / Pendulum": {
      name: "Hack Squat / Pendulum Squat",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Hack-Squat.gif",
      steps: [
        "Position yourself on the machine with back against the pad",
        "Place feet shoulder-width apart on the platform",
        "Release the safety handles",
        "Lower yourself by bending your knees until thighs are parallel to platform",
        "Drive through your heels to return to starting position",
        "Keep your back flat against the pad throughout"
      ],
      tips: [
        "Don't let your knees cave inward",
        "Keep your core tight",
        "Full range of motion is important",
        "Foot placement can be adjusted to target different areas"
      ]
    },
    "Walking Lunge": {
      name: "Walking Lunge",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Walking-Lunge.gif",
      steps: [
        "Stand upright holding dumbbells at your sides (optional)",
        "Step forward with one leg",
        "Lower your body until both knees are at 90-degree angles",
        "Push through the front heel to step forward with the back leg",
        "Continue alternating legs walking forward",
        "Keep your torso upright throughout"
      ],
      tips: [
        "Don't let your front knee go past your toes",
        "Keep your back knee just above the ground",
        "Maintain balance and control",
        "Look straight ahead, not down"
      ]
    },
    "Leg Extension": {
      name: "Leg Extension",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/LEG-EXTENSION.gif",
      steps: [
        "Sit on the machine with your back against the pad",
        "Position your ankles behind the lower pad",
        "Grip the handles at your sides",
        "Extend your legs until fully straight",
        "Squeeze your quads at the top",
        "Lower the weight back down with control"
      ],
      tips: [
        "Don't lock out your knees forcefully",
        "Control the negative portion",
        "Keep your back against the pad",
        "Point your toes up or slightly out"
      ]
    },
    "Seated Leg Curl": {
      name: "Seated Leg Curl",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Straight-Arm-Cable-Pulldown.gif",
      steps: [
        "Sit on the machine with your back against the pad",
        "Position your ankles on top of the lower pad",
        "Adjust the upper pad to rest just above your knees",
        "Curl your legs down by bending your knees",
        "Squeeze your hamstrings at peak contraction",
        "Return to starting position with control"
      ],
      tips: [
        "Keep your back pressed against the pad",
        "Don't use momentum",
        "Full range of motion on every rep",
        "Squeeze hard at the bottom"
      ]
    },
    "Standing Calf Raise": {
      name: "Standing Calf Raise",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Standing-Calf-Raise.gif",
      steps: [
        "Position yourself on the calf raise machine with shoulders under pads",
        "Place the balls of your feet on the platform, heels hanging off",
        "Lower your heels as far as possible to stretch your calves",
        "Rise up on your toes as high as possible",
        "Squeeze your calves at the top",
        "Lower back down with control"
      ],
      tips: [
        "Full range of motion - deep stretch and high rise",
        "Don't bounce at the bottom",
        "Pause briefly at the top",
        "Keep your legs relatively straight"
      ]
    },
    "Cable Crunch": {
      name: "Cable Crunch",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Kneeling-Cable-Crunch.gif",
      steps: [
        "Kneel in front of a cable machine with a rope attachment",
        "Hold the rope ends beside your head",
        "Crunch down by flexing your abs, bringing your elbows toward your knees",
        "Squeeze your abs at the bottom",
        "Return to starting position with control",
        "Keep your hips stationary throughout"
      ],
      tips: [
        "Don't pull with your arms - use your abs",
        "Focus on crunching down, not pulling the weight",
        "Keep tension on your abs throughout",
        "Exhale as you crunch down"
      ]
    },
    "Hanging Leg Raise": {
      name: "Hanging Leg Raise",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Hammer-Curl.gif",
      steps: [
        "Hang from a pull-up bar with an overhand grip",
        "Keep your legs together and relatively straight",
        "Raise your legs up toward your chest by flexing your abs",
        "Continue until your thighs are at least parallel to the ground",
        "Lower your legs back down with control",
        "Avoid swinging"
      ],
      tips: [
        "Don't use momentum",
        "Focus on using your abs, not hip flexors",
        "Can bend knees slightly if needed",
        "Control the descent - that's where the growth happens"
      ]
    },
    "Seated Overhead Press (DB/Machine)": {
      name: "Seated Overhead Press",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Rear-Delt-Cable-Raise.gif",
      steps: [
        "Sit on a bench with back support, holding dumbbells at shoulder level",
        "Press the weights overhead until arms are fully extended",
        "Bring dumbbells slightly together at the top",
        "Lower the weights back to shoulder level with control",
        "Keep your core tight and back against the pad",
        "Don't arch your lower back excessively"
      ],
      tips: [
        "Keep your head neutral",
        "Press in a slight arc, not straight up",
        "Don't let the dumbbells drift too far forward or back",
        "Full range of motion on every rep"
      ]
    },
    "Lateral Raise (Machine/Cable)": {
      name: "Lateral Raise",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lateral-Raise.gif",
      steps: [
        "Stand or sit with dumbbells at your sides",
        "Keep a slight bend in your elbows",
        "Raise your arms out to the sides until parallel to the ground",
        "Lead with your elbows, not your hands",
        "Pause briefly at the top",
        "Lower back down with control"
      ],
      tips: [
        "Don't shrug your shoulders",
        "Think about pouring water from a pitcher",
        "Keep the movement smooth and controlled",
        "Don't use momentum or swing"
      ]
    },
    "Close-Grip Bench Press": {
      name: "Close-Grip Bench Press",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Preacher-Curl.gif",
      steps: [
        "Lie on a bench and grip the bar with hands about shoulder-width apart",
        "Unrack the bar and position it over your chest",
        "Lower the bar to your lower chest, keeping elbows close to your sides",
        "Press the bar back up to full extension",
        "Squeeze your triceps at the top",
        "Maintain tight shoulder blades and arch"
      ],
      tips: [
        "Don't grip too narrow - about shoulder-width is ideal",
        "Keep elbows tucked, not flared",
        "Touch your lower chest or upper abs",
        "Focus on tricep engagement"
      ]
    },
    "Cable Triceps Extension": {
      name: "Cable Triceps Extension",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/rope-push-down.gif",
      steps: [
        "Set up similar to overhead cable extension or pushdown",
        "Focus on full elbow extension",
        "Squeeze triceps at peak contraction",
        "Return with control maintaining tension",
        "Keep upper arms stationary"
      ],
      tips: [
        "Full range of motion is key",
        "Don't use momentum",
        "Keep constant tension on triceps",
        "Control the eccentric"
      ]
    },
    "Split Squat": {
      name: "Split Squat",
      gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Walking-Lunge.gif",
      steps: [
        "Stand in a split stance with one foot forward, one back",
        "Hold dumbbells at your sides or a barbell on your back",
        "Lower your body straight down by bending both knees",
        "Keep your front knee aligned over your ankle",
        "Push through your front heel to return to starting position",
        "Complete all reps on one side before switching"
      ],
      tips: [
        "Keep your torso upright",
        "Don't let your front knee cave inward",
        "Back knee should nearly touch the ground",
        "Focus on the front leg doing most of the work"
      ]
    }
  };

  const getExerciseInfo = (exerciseName) => {
    // Extract the base exercise name (remove sets/reps info)
    const baseName = exerciseName.split(/\d+×/)[0].trim();
    return exerciseInstructions[baseName] || null;
  };

  const openExerciseModal = (exerciseName) => {
    const info = getExerciseInfo(exerciseName);
    if (info) {
      setSelectedExercise(info);
      setShowExerciseModal(true);
    }
  };

  const programData = {
    1: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 4×6 @ 70% (195)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 4×3 @ 80% (220)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    2: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 4×6 @ 72% (200)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 4×3 @ 82% (225)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    3: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 4×5 @ 75% (205)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 4×2 @ 85% (235)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    4: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 4×5 @ 77% (215)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 3×2 @ 87% (240)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    5: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 4×4 @ 78% (215)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 4×2 @ 88% (245)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    6: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 4×4 @ 80% (220)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 3×1 @ 90% (250)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    7: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 4×4 @ 80% (220)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 4×1 @ 92% (255)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    8: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 4×3 @ 82% (225)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 3×1 @ 93% (255–260)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    9: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 4×3 @ 83% (230)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 2×1 @ 95% (260)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    10: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 3×3 @ 85% (235)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 2×1 @ 97% (265)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    11: [
      {
        day: 1,
        name: "Push (Bench Volume)",
        exercises: [
          "Bench Press (Barbell) 3×3 @ 80% (220)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity)",
        exercises: [
          "Bench Press (Barbell) 2×1 @ 92% (255)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    12: [
      {
        day: 1,
        name: "Push (Bench Volume - Deload)",
        exercises: [
          "Bench Press (Barbell) 3×5 @ 60% (165)",
          "Incline DB Bench Press 3×6",
          "Machine Shoulder Press 3×6–10",
          "Machine Lateral Raise 4×10–15",
          "Cable Triceps Pushdown 4×8–12",
          "Overhead Cable Triceps Extension 3×8–12",
          "Cable Fly (Mid) 3×10–15"
        ]
      },
      {
        day: 2,
        name: "Pull",
        exercises: [
          "Pull-Up 4×6–10",
          "Seated Row (Machine) 4×6–10",
          "Lat Pulldown (Cable) 3×8–12",
          "Lat Pullover (Cable/Machine) 3×10–12",
          "Rear-Delt Machine Fly 4×10–15",
          "Hammer Curl (DB) 3×8–12",
          "DB Preacher Curl 3×8–12"
        ]
      },
      {
        day: 3,
        name: "Legs",
        exercises: [
          "Hack Squat / Pendulum 3×6–10",
          "Walking Lunge 3×8–12/leg",
          "Leg Extension 4×10–15",
          "Seated Leg Curl 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 4,
        name: "Chest / Back (Bench Intensity - Deload)",
        exercises: [
          "Bench Press (Barbell) — (Deload)",
          "Paused Bench Press 3×3",
          "Lat Pullover 4×8–12",
          "Seated Row (Machine) 4×6–10",
          "Rear-Delt Fly (Machine) 3×10–15",
          "Hanging Leg Raise 3×AMRAP"
        ]
      },
      {
        day: 5,
        name: "Arms",
        exercises: [
          "Seated Overhead Press (DB/Machine) 3×6–10",
          "Lateral Raise (Machine/Cable) 3×10–15",
          "Close-Grip Bench Press 4×6–8",
          "Cable Triceps Extension 4×8–12",
          "DB Preacher Curl 4×8–12",
          "Hammer Curl 3×8–12",
          "Cable Crunch 3×15–20"
        ]
      },
      {
        day: 6,
        name: "Legs",
        exercises: [
          "Split Squat 3×6–10/leg",
          "Seated Leg Curl 4×10–15",
          "Leg Extension 4×10–15",
          "Standing Calf Raise 4×8–12",
          "Hanging Leg Raise 3×AMRAP"
        ]
      }
    ],
    13: [
      {
        day: 1,
        name: "1RM Test Day",
        exercises: [
          "Bench Warm-Up: Bar → 135 → 185 → 205",
          "Bench Press 1×1 @ 235",
          "Bench Press 1×1 @ 250",
          "Bench Press 1×1 @ 260",
          "Bench Press (PR) 1×1 @ 275–295"
        ]
      }
    ]
  };

  const toggleDay = (week, day) => {
    const key = `w${week}d${day}`;
    setCompletedDays(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const startEditingExercise = (week, day, exerciseIdx, currentData) => {
    setEditingExercise({ week, day, exerciseIdx });
    setTempWeight(currentData?.weight || '');
    setTempReps(currentData?.reps || '');
  };

  const saveExerciseData = () => {
    if (editingExercise) {
      const { week, day, exerciseIdx } = editingExercise;
      const key = `w${week}d${day}e${exerciseIdx}`;
      
      setWorkoutData(prev => ({
        ...prev,
        [key]: {
          weight: tempWeight,
          reps: tempReps
        }
      }));
      
      setEditingExercise(null);
      setTempWeight('');
      setTempReps('');
    }
  };

  const cancelEditing = () => {
    setEditingExercise(null);
    setTempWeight('');
    setTempReps('');
  };

  const resetProgress = () => {
    if (window.confirm('Are you sure you want to reset all progress and workout data? This cannot be undone.')) {
      setCompletedDays({});
      setWorkoutData({});
    }
  };

  const getTotalDays = () => {
    let total = 0;
    Object.keys(programData).forEach(week => {
      total += programData[week].length;
    });
    return total;
  };

  const getCompletedCount = () => {
    return Object.values(completedDays).filter(Boolean).length;
  };

  const getWeekProgress = (week) => {
    const weekDays = programData[week];
    const completed = weekDays.filter((_, idx) => 
      completedDays[`w${week}d${idx + 1}`]
    ).length;
    return { completed, total: weekDays.length };
  };

  const progressPercent = Math.round((getCompletedCount() / getTotalDays()) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 mb-6 border border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                12-Week Bench Program
              </h1>
              <p className="text-slate-400">DUP Bench - Volume Adjusted</p>
            </div>
            <button
              onClick={resetProgress}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors border border-red-500/30"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>

          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-300">Overall Progress</span>
              <span className="text-blue-400 font-semibold">
                {getCompletedCount()} / {getTotalDays()} days ({progressPercent}%)
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Week Selector */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {Object.keys(programData).map(week => {
            const { completed, total } = getWeekProgress(week);
            const isComplete = completed === total;
            return (
              <button
                key={week}
                onClick={() => setSelectedWeek(parseInt(week))}
                className={`flex-shrink-0 px-4 py-3 rounded-lg transition-all ${
                  selectedWeek === parseInt(week)
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-slate-800/50 hover:bg-slate-800 border border-slate-700'
                }`}
              >
                <div className="text-sm font-semibold">Week {week}</div>
                <div className="text-xs mt-1 flex items-center gap-1">
                  {isComplete && <CheckCircle2 className="w-3 h-3" />}
                  {completed}/{total}
                </div>
              </button>
            );
          })}
        </div>

        {/* Workout Days */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {programData[selectedWeek].map((workout, idx) => {
            const dayKey = `w${selectedWeek}d${workout.day}`;
            const isCompleted = completedDays[dayKey];

            return (
              <div
                key={idx}
                className={`bg-slate-800/50 backdrop-blur rounded-xl p-5 border transition-all ${
                  isCompleted
                    ? 'border-green-500/50 bg-green-500/5'
                    : 'border-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-blue-400" />
                      <span className="text-sm text-slate-400">Day {workout.day}</span>
                    </div>
                    <h3 className="font-semibold text-lg">{workout.name}</h3>
                  </div>
                  <button
                    onClick={() => toggleDay(selectedWeek, workout.day)}
                    className="flex-shrink-0 transition-transform hover:scale-110"
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    ) : (
                      <Circle className="w-8 h-8 text-slate-600 hover:text-slate-500" />
                    )}
                  </button>
                </div>

                <div className="space-y-2">
                  {workout.exercises.map((exercise, exerciseIdx) => {
                    const exerciseKey = `w${selectedWeek}d${workout.day}e${exerciseIdx}`;
                    const exerciseData = workoutData[exerciseKey];
                    const isEditing = editingExercise?.week === selectedWeek && 
                                     editingExercise?.day === workout.day && 
                                     editingExercise?.exerciseIdx === exerciseIdx;

                    return (
                      <div
                        key={exerciseIdx}
                        className={`text-sm p-3 rounded ${
                          isCompleted ? 'text-slate-400' : 'text-slate-300'
                        } ${
                          exercise.includes('Bench Press (Barbell)')
                            ? 'bg-blue-500/10 border border-blue-500/20 font-semibold'
                            : 'bg-slate-900/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="mb-2 flex items-center gap-2">
                              <button
                                onClick={() => openExerciseModal(exercise)}
                                className="text-left flex-1 hover:text-blue-400 transition-colors group"
                              >
                                <span>{exercise}</span>
                                <span className="ml-2 text-xs text-slate-500 group-hover:text-blue-400">
                                  ℹ️ How to perform
                                </span>
                              </button>
                            </div>
                            
                            {isEditing ? (
                              <div className="flex items-center gap-2 mt-2">
                                <input
                                  type="text"
                                  placeholder="Weight (lbs)"
                                  value={tempWeight}
                                  onChange={(e) => setTempWeight(e.target.value)}
                                  className="flex-1 bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-blue-500"
                                />
                                <input
                                  type="text"
                                  placeholder="Sets x Reps"
                                  value={tempReps}
                                  onChange={(e) => setTempReps(e.target.value)}
                                  className="flex-1 bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-blue-500"
                                />
                                <button
                                  onClick={saveExerciseData}
                                  className="p-1 bg-green-500/20 hover:bg-green-500/30 rounded border border-green-500/30"
                                >
                                  <Save className="w-4 h-4 text-green-400" />
                                </button>
                                <button
                                  onClick={cancelEditing}
                                  className="p-1 bg-red-500/20 hover:bg-red-500/30 rounded border border-red-500/30"
                                >
                                  <X className="w-4 h-4 text-red-400" />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 mt-2">
                                {exerciseData ? (
                                  <div className="flex-1 text-xs bg-slate-800/50 rounded px-2 py-1 border border-slate-700">
                                    <span className="text-blue-400 font-semibold">{exerciseData.weight} lbs</span>
                                    {exerciseData.reps && (
                                      <>
                                        <span className="text-slate-500 mx-1">•</span>
                                        <span className="text-green-400">{exerciseData.reps}</span>
                                      </>
                                    )}
                                  </div>
                                ) : (
                                  <div className="flex-1 text-xs text-slate-500 italic">
                                    No data logged
                                  </div>
                                )}
                                <button
                                  onClick={() => startEditingExercise(selectedWeek, workout.day, exerciseIdx, exerciseData)}
                                  className="p-1 bg-slate-700/50 hover:bg-slate-700 rounded border border-slate-600"
                                >
                                  <Edit2 className="w-3 h-3 text-slate-400" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Week Stats */}
        {selectedWeek <= 12 && (
          <div className="mt-6 bg-slate-800/50 backdrop-blur rounded-xl p-5 border border-slate-700">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <h3 className="font-semibold">Week {selectedWeek} Progress</h3>
            </div>
            <div className="flex gap-4 text-sm">
              <div>
                <span className="text-slate-400">Completed: </span>
                <span className="text-white font-semibold">{getWeekProgress(selectedWeek).completed}</span>
              </div>
              <div>
                <span className="text-slate-400">Remaining: </span>
                <span className="text-white font-semibold">
                  {getWeekProgress(selectedWeek).total - getWeekProgress(selectedWeek).completed}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Exercise Instructions Modal */}
      {showExerciseModal && selectedExercise && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setShowExerciseModal(false)}
        >
          <div 
            className="bg-slate-800 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-2xl font-bold text-white">{selectedExercise.name}</h2>
              <button
                onClick={() => setShowExerciseModal(false)}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            {/* GIF Demonstration */}
            {selectedExercise.gif && (
              <div className="mb-6 rounded-lg overflow-hidden bg-slate-900/50 border border-slate-700">
                <img 
                  src={selectedExercise.gif} 
                  alt={`${selectedExercise.name} demonstration`}
                  className="w-full h-auto"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            )}

            <div className="space-y-6">
              {/* Steps */}
              <div>
                <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
                  <span className="bg-blue-500/20 px-2 py-1 rounded">📋</span>
                  How to Perform
                </h3>
                <ol className="space-y-3">
                  {selectedExercise.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-3 text-slate-300">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 text-sm font-semibold">
                        {idx + 1}
                      </span>
                      <span className="flex-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Tips */}
              <div>
                <h3 className="text-lg font-semibold text-green-400 mb-3 flex items-center gap-2">
                  <span className="bg-green-500/20 px-2 py-1 rounded">💡</span>
                  Pro Tips
                </h3>
                <ul className="space-y-2">
                  {selectedExercise.tips.map((tip, idx) => (
                    <li key={idx} className="flex gap-3 text-slate-300">
                      <span className="text-green-400 flex-shrink-0">•</span>
                      <span className="flex-1">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => setShowExerciseModal(false)}
              className="mt-6 w-full py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition-colors"
            >
              Got it!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BenchProgramTracker;