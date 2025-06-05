# India Disease Surveillance Website

## Overview
A comprehensive disease surveillance website for India, similar to EpiWatch, that tracks and visualizes disease outbreaks across the country in real-time.

## Features

### 🗺️ Interactive Map
- **Real-time disease tracking** across major Indian cities and states
- **Color-coded markers** for different diseases:
  - 🔴 Dengue (Red)
  - 🟠 Malaria (Orange) 
  - 🟣 COVID-19 (Purple)
  - 🔵 Cholera (Blue)
  - 🩷 Chikungunya (Pink)
  - 🔴 Japanese Encephalitis (Dark Red)
  - 🌸 Scrub Typhus (Light Red)
  - 🔵 Leptospirosis (Dark Blue)
  - 🟡 Hepatitis A (Yellow)
  - 🟨 Hepatitis E (Light Yellow)

### 📊 Disease Filtering
- **Search functionality** for specific diseases
- **Category-based filtering** (Vector-borne, Water-borne, Respiratory)
- **"ALL DISEASES"** toggle to select/deselect all diseases
- **Time-based filtering** (Last 7 days, Last 30 days, Custom range)

### 📈 Statistics Dashboard
- **Disease trend analysis** with interactive charts
- **State-wise case distribution** 
- **Disease category breakdowns**
- **Severity level indicators**

### 🎯 Interactive Features
- **Clickable markers** with detailed outbreak information:
  - Disease name and category
  - Location (City, State)
  - Number of cases and deaths
  - Date reported
  - Outbreak status (Active/Contained/Under Investigation)
- **Zoom and pan controls** for detailed exploration
- **Responsive design** for mobile and desktop

### 🌐 Multilingual Support
- **English and Hindi** language options
- **Professional government/medical styling**

## Data Sources

Based on authentic Indian government health surveillance systems:

### Primary Sources
1. **Integrated Disease Surveillance Programme (IDSP)** - National Centre for Disease Control
2. **National Vector Borne Disease Control Programme (NVBDCP)** - Ministry of Health & Family Welfare
3. **Integrated Health Information Platform (IHIP)** - Digital surveillance system
4. **State Health Department Reports** - Real-time outbreak data

### Geographic Data
- **Indian state and city coordinates** from official geographic databases
- **Administrative boundaries** for accurate mapping
- **Population centers** for epidemiological context

### Disease Categories Tracked

#### Vector-borne Diseases
- Dengue (70.6% of reported cases in IDSP data)
- Malaria (significant burden in tribal areas)
- Chikungunya 
- Japanese Encephalitis
- Scrub Typhus (20% increase in recent years)

#### Water-borne Diseases  
- Cholera (565 outbreaks recorded 2011-2020)
- Leptospirosis
- Hepatitis A & E

#### Respiratory Diseases
- COVID-19 (real-time surveillance data)

## Key Statistics (2023-2024 Data)

### Disease Burden by State
- **Odisha**: Highest malaria cases (41,971 cases, 18.7% of national total)
- **Kerala**: 253 disease outbreaks reported
- **Karnataka**: 223 outbreaks
- **Maharashtra**: 208 outbreaks
- **Madhya Pradesh**: 140 outbreaks

### Disease Trends
- **1,862 total disease outbreaks** reported in 2023
- **33+ diseases** tracked through IHIP platform
- **90% of cholera outbreaks** affect rural areas
- **Dengue peaks** during monsoon season (October-December)

## Technical Implementation

### Frontend Technologies
- **Leaflet.js** for interactive mapping
- **Chart.js** for data visualization
- **Responsive HTML5/CSS3/JavaScript**
- **Real-time data filtering and search**

### Data Format
- **GeoJSON** for geographic data
- **JSON** for outbreak and disease information
- **CSV exports** available for analysis

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile-responsive design
- Touch-friendly interface

## Government Compliance

This surveillance system aligns with:
- **National Health Policy 2017** guidelines
- **Digital India Mission** objectives  
- **International Health Regulations (IHR) 2005**
- **World Health Organization** surveillance standards

## Data Privacy & Security
- No personal health information stored
- Aggregated case data only
- Compliant with data protection guidelines
- Secure data transmission protocols

## Future Enhancements
- **Real-time API integration** with government databases
- **Predictive modeling** for outbreak forecasting
- **Social media scanning** for early warning
- **Mobile app** development
- **AI-powered risk assessment**

---

*This surveillance platform serves as a demonstration of how modern web technologies can enhance public health monitoring and response capabilities in India.*
