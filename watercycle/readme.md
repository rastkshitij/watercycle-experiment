# 🌍 Water Cycle Simulation

An interactive web-based simulation designed to visually demonstrate the complete **Water Cycle** through animations, SVG graphics, user controls, and real-time observations.

This project helps students understand how water continuously moves through Earth's atmosphere, land, and water bodies by exploring the three major stages of the water cycle:

💧 **Evaporation**  
☁️ **Condensation**  
🌧️ **Precipitation**

---

# 📖 About The Project

The Water Cycle Simulation is an educational virtual laboratory experiment developed to make learning interactive and engaging. Instead of simply reading theory, students can perform the experiment themselves and observe how different environmental conditions affect the movement of water in nature.

The simulation visually demonstrates:

- Water evaporation due to solar heat
- Cloud formation through condensation
- Rainfall through precipitation
- Continuous circulation of water

This project is ideal for:

- School students
- Science laboratories
- Virtual learning environments
- Educational demonstrations

---

# ✨ Features

✅ Interactive SVG-based simulation  
✅ Beautiful animated environment  
✅ Real-time cloud formation  
✅ Rainfall animation  
✅ Dynamic observation panel  
✅ Step-by-step experiment flow  
✅ Responsive design  
✅ Interactive buttons  
✅ Reset functionality  
✅ Educational explanations  

---

# 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript
- SVG Graphics

---

# 📂 Project Structure

```bash
Water-Cycle-Simulation/
│
├── index.html
├── style.css
├── script.js
├── assets/
└── README.md
```

---

# ⚙ Core Functions

## 1. `startExperiment()`

### Purpose

Initializes the experiment.

### What this function does:

- Starts the simulation
- Resets old states
- Shows instructions
- Enables controls
- Prepares environment

### Example

```javascript
startExperiment();
```

---

## 2. `evaporationProcess()`

### Purpose

Simulates evaporation.

### What this function does:

- Generates vapor particles
- Animates water rising upward
- Shows evaporation labels
- Updates observation text
- Unlocks condensation stage

### Example

```javascript
evaporationProcess();
```

### Scientific Explanation

Water absorbs heat energy from the sun and changes from liquid state into water vapor.

---

## 3. `condensationProcess()`

### Purpose

Simulates cloud formation.

### What this function does:

- Creates cloud animations
- Converts vapor into droplets
- Increases cloud density
- Updates observation panel
- Unlocks precipitation stage

### Example

```javascript
condensationProcess();
```

### Scientific Explanation

Warm moist air rises, cools, and condenses into tiny droplets that form clouds.

---

## 4. `precipitationProcess()`

### Purpose

Simulates rainfall.

### What this function does:

- Creates raindrop particles
- Starts rainfall animation
- Updates experiment observations
- Completes the water cycle

### Example

```javascript
precipitationProcess();
```

### Scientific Explanation

When clouds become saturated and heavy, water falls back to Earth as rain.

---

## 5. `updateObservation(title, description)`

### Purpose

Updates instructional content.

### What this function does:

- Updates heading text
- Updates explanation text
- Guides users throughout experiment

### Example

```javascript
updateObservation(title, description);
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| title | String | Process title |
| description | String | Detailed explanation |

---

## 6. `disableButtons()`

### Purpose

Prevents invalid interactions.

### What this function does:

- Disables completed buttons
- Prevents incorrect sequence

### Example

```javascript
disableButtons();
```

---

## 7. `enableButtons()`

### Purpose

Enables next stage.

### What this function does:

- Unlocks next step
- Guides proper workflow

### Example

```javascript
enableButtons();
```

---

## 8. `resetExperiment()`

### Purpose

Resets simulation.

### What this function does:

- Clears animations
- Resets variables
- Restores initial UI
- Reloads simulation

### Example

```javascript
resetExperiment();
```

---

# 🧪 Experiment Workflow

## Step 1

Start the simulation.

## Step 2

Observe the water body.

## Step 3

Click **Evaporation**.

### Observation

Water begins converting into vapor and rises upward.

---

## Step 4

Click **Condensation**.

### Observation

Vapor cools and forms clouds.

---

## Step 5

Click **Precipitation**.

### Observation

Clouds release water as rain.

---

## Step 6

Click **Reset**.

### Observation

The simulation restarts.

---

# 🎓 Learning Outcomes

After completing this experiment, students will understand:

- Evaporation
- Condensation
- Precipitation
- Cloud formation
- Water circulation
- Atmospheric processes

---

# 🔬 Scientific Concepts Covered

## Evaporation

The process in which liquid water changes into water vapor due to heat.

## Condensation

The process in which water vapor cools and changes into liquid droplets.

## Precipitation

The process in which condensed water falls back to Earth as rain.

## Water Cycle

A continuous natural process where water moves between Earth and atmosphere.

---

<!-- # 🚀 Future Enhancements

Planned improvements:

- Snowfall simulation
- Groundwater movement
- River flow animation
- Temperature effects
- Humidity effects
- Sound effects
- Quiz mode
- Mobile optimization -->

---

# 👨‍💻 Developed By

**Kshitij Rastogi**  


---

# 📜 License

This project is created for educational and research purposes.

---

# ⭐ Support

If you found this project useful, please consider starring this repository.