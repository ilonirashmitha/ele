# Irrigation Management System

A full-stack web application for managing irrigation activities with real-time monitoring, recommendations, and data visualization.

## Features

- **Dashboard**: Real-time metrics showing total water used, number of irrigations, and average duration
- **Irrigation Logging**: Add, edit, and delete irrigation entries with crop type, water source, date, duration, and volume
- **Smart Recommendations**: Get irrigation recommendations based on crop type, soil condition, and weather data
- **Data Visualization**: Interactive charts showing water usage trends for last 7 days and 4 weeks
- **Responsive Design**: Beautiful, modern UI that works on all devices

## Tech Stack

### Frontend
- HTML5, CSS3, JavaScript (Vanilla)
- Chart.js for data visualization
- Responsive design with CSS Grid and Flexbox

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- RESTful API architecture

### Database Schema
- **Users**: name, role, email, password, contact
- **Fields**: fieldId, userId, fieldName, area, cropType
- **IrrigationLogs**: logId, fieldId, cropType, date, waterVolume, duration, waterSource, remarks
- **Recommendations**: recId, cropType, condition, frequencyPerWeek, volumePerHa

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to backend directory:
```bash
cd irrigation-system/backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env` file with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/irrigation_db
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Start the backend server:
```bash
npm start
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd irrigation-system/frontend
```

2. Open `index.html` in a web browser, or serve it using a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000
```

3. Access the application at `http://localhost:8000`

## API Endpoints

### Irrigation Logs
- `GET /api/irrigation-logs` - Get all irrigation logs
- `GET /api/irrigation-logs/last7days` - Get logs for last 7 days
- `GET /api/irrigation-logs/last4weeks` - Get logs for last 4 weeks
- `GET /api/irrigation-logs/summary` - Get summary statistics
- `POST /api/irrigation-logs` - Create new irrigation log
- `PUT /api/irrigation-logs/:id` - Update irrigation log
- `DELETE /api/irrigation-logs/:id` - Delete irrigation log

### Recommendations
- `GET /api/recommendations?cropType=Rice&condition=dry&rainfall=0` - Get recommendations
- `GET /api/recommendations/rules` - Get all recommendation rules

### Fields
- `GET /api/fields` - Get all fields
- `GET /api/fields/:id` - Get field by ID
- `POST /api/fields` - Create new field
- `PUT /api/fields/:id` - Update field
- `DELETE /api/fields/:id` - Delete field

## Usage

1. **Add Irrigation Entry**: Fill out the form with crop type, water source, date, duration, and volume
2. **View Dashboard**: Monitor total water usage, irrigation count, and average duration
3. **Get Recommendations**: Select crop type and soil condition to receive irrigation advice
4. **Analyze Trends**: View charts showing water usage patterns over time
5. **Manage Logs**: Edit or delete existing irrigation entries from the logs table

## Recommendation Rules

The system includes predefined rules for common crops:

| Crop   | Condition | Frequency/Week | Volume/Ha |
|--------|-----------|----------------|-----------|
| Rice   | Dry       | 4 times        | 20,000 L  |
| Rice   | Moist     | 2 times        | 15,000 L  |
| Maize  | Dry       | 3 times        | 15,000 L  |
| Maize  | Moist     | 2 times        | 10,000 L  |
| Wheat  | Dry       | 3 times        | 12,000 L  |
| Cotton | Dry       | 4 times        | 18,000 L  |

Weather-based adjustments are applied when rainfall exceeds 50mm.

## Project Structure

```
irrigation-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Field.js
│   │   ├── IrrigationLog.js
│   │   └── Recommendation.js
│   ├── routes/
│   │   ├── irrigationLogs.js
│   │   ├── recommendations.js
│   │   └── fields.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── index.html
    ├── styles.css
    └── app.js
```

## Future Enhancements

- User authentication and authorization
- Real-time weather API integration
- Mobile app version
- Export data to CSV/PDF
- Multi-language support
- Advanced analytics and reporting
- IoT sensor integration

## License

MIT License
