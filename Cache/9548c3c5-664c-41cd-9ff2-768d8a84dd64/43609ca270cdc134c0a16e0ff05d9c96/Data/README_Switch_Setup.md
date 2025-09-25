# 🔘 Portal Switch Setup Guide

## 📋 Quick Setup

### 1. Create Switch Object
1. Create an object (e.g., cube, button, or lever)
2. Add **Physics Collider** (without Is Trigger)
3. Add **Interactable** component from Interaction Kit
4. Add **RenderMeshVisual** for visual representation

### 2. Configure PortalSwitch Component
```
Interactable: [assign Interactable component]
Switch Type: choose type (see below)
On Material: material for enabled state (green)
Off Material: material for disabled state (red)  
Mesh Visual: [assign RenderMeshVisual]
Click Sound: [optional AudioComponent]
```

## 🎛️ Switch Types

### 1. **Portal Toggle** (`"portal_toggle"`)
- **Purpose**: Enable/disable specific portal
- **Setup** (two ways):
  - **Method 1**: `Target Portal Object: [SceneObject with PortalZone]`
  - **Method 2**: `Target Portal ID: "portal_A"` (specify portal ID)
- **Behavior**: Click toggles portal on/off

### 2. **Mode Switch** (`"mode_switch"`)
- **Purpose**: Switch PortalManager mode
- **Setup**:
  - `Switch Type: "mode_switch"`
  - `Target Portal: not needed`
- **Behavior**: Random ↔ Cycle

### 3. **Global Toggle** (`"global_toggle"`) ⭐ **RECOMMENDED**
- **Purpose**: Enable/disable ALL portals from PortalManager
- **Setup**:
  - `Switch Type: "global_toggle"`
  - `Target Portal Object: not needed`
  - `Target Portal ID: not needed`
- **Behavior**: 
  - Automatically finds all portals in PortalManager
  - Toggles their state (ON/OFF)
  - Shows detailed statistics in console

## 🎨 Visual Effects

### Automatic Effects:
- ✅ **Material change** (green/red)
- ✅ **Sound effect** on click

### Additional Features:
- **Hover effects** on mouse over
- **Toggle animations**
- **Particles** around active switch

## 🎮 Usage Examples

### Scenario 1: Simple Master Switch ⭐
```
Master_Switch (global_toggle)
→ One switch controls all portals
→ No need to configure specific portals
→ Automatically works with all portals in PortalManager
```

### Scenario 2: Room with Individual Portals
```
Portal_A + Switch_A (portal_toggle for Portal_A)
Portal_B + Switch_B (portal_toggle for Portal_B)
Master_Switch (global_toggle for all)
```

### Scenario 3: Central Control Panel
```
Mode_Switch (random ↔ cycle)
Power_Switch (global_toggle)
Individual_Switches (portal_toggle for each)
```

### Scenario 4: Gameplay Puzzle
```
Player must activate portals in correct order
Using portal_toggle switches
Each portal controlled by separate button
```

## 🔧 Programmatic Control

### PortalSwitch Methods:
```typescript
setState(true/false)  // Programmatic state setting
getState()           // Get current state
```

### PortalZone Methods:
```typescript
setEnabled(true/false)  // Enable/disable portal
getEnabled()           // Check state
```

### PortalManager Methods:
```typescript
setAllPortalsEnabled(true/false)  // Enable all portals
getActivePortalsCount()          // Count active portals
```

## 🎯 Design Tips

1. **Green = Enabled, Red = Disabled**
2. **Place switches logically** (near portals or on central panel)
3. **Add sounds** for better feedback
4. **Use different shapes** (buttons, levers, crystals)
5. **Group switches** by functionality

## 📊 Console Output Example

```
🔄 Toggling 4 portals to ON
  ✅ Portal_A (ID: portal_A) → ON
  ✅ Portal_B (ID: portal_B) → ON  
  ✅ Portal_C (ID: portal_C) → ON
  ✅ Portal_D (ID: portal_D) → ON
🎯 Result: 4/4 portals enabled

📊 Portal Network Status:
Portal Network Info:
- Mode: random
- Total Portals: 4
- Active Portals: 4
- Cooldown: 1s

Portal List:
  1. Portal_A (ID: portal_A) 🟢 ON
  2. Portal_B (ID: portal_B) 🟢 ON
  3. Portal_C (ID: portal_C) 🟢 ON
  4. Portal_D (ID: portal_D) 🟢 ON
```

## 🚀 Benefits

- ✅ **Zero configuration** for global_toggle - works with all portals automatically
- ✅ **Detailed information** about each portal state  
- ✅ **Error protection** - handles missing portals gracefully
- ✅ **Scalable** - works with any number of portals
- ✅ **Multiple control methods** - direct object or portal ID
- ✅ **Rich feedback** - visual, audio, and console logging