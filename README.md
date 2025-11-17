# Irrigation Management System

A comprehensive web application for managing irrigation activities, tracking water usage, and generating recommendations based on crop types and soil conditions.

## Features

- **Dashboard**: View total water used, number of irrigations, and average duration
- **Irrigation Form**: Add new irrigation entries with dropdowns for crop and water source
- **Logs Table**: View, edit, and delete irrigation sessions
- **Charts**: Visualize water usage trends for last 7 days or 4 weeks
- **Recommendations**: Generate irrigation recommendations based on crop type, soil condition, and weather data

## Tech Stack

### Frontend
- React
- Tailwind CSS
- Chart.js & react-chartjs-2
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS

## Database Design

### Collections

1. **Users**: username, name, role (farmer/admin), email, password, contact
2. **Fields**: fieldId, userId, fieldName, area (ha or acres), cropType
3. **IrrigationLogs**: logId, fieldId, cropType, date, waterVolume (liters), duration (minutes), waterSource, remarks
4. **Recommendations**: recId, cropType, condition (dry/moist), frequencyPerWeek, volumePerHa, userId, totalWaterUsed, avgDuration, generatedAt

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies (already done):
```bash
npm install
```

3. Configure MongoDB:
   - Update `.env` file with your MongoDB URI if needed
   - Default: `mongodb://localhost:27017/irrigation_db`

4. Start the backend server:
```bash
node server.js
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd irrigation-app
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /api/health` - Check server status

### Users
- `POST /api/users` - Create new user
- `GET /api/users` - Get all users

### Fields
- `POST /api/fields` - Create new field
- `GET /api/fields` - Get all fields

### Irrigation Logs
- `POST /api/irrigation-logs` - Create new irrigation log
- `GET /api/irrigation-logs` - Get all irrigation logs
- `PUT /api/irrigation-logs/:id` - Update irrigation log
- `DELETE /api/irrigation-logs/:id` - Delete irrigation log

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/chart-data?period=week|month` - Get chart data

### Recommendations
- `POST /api/recommendations` - Create recommendation
- `GET /api/recommendations` - Get all recommendations
- `GET /api/recommendations/generate?cropType=Rice&condition=dry&rainfall=25` - Generate recommendation

## Usage

1. **Add Irrigation Entry**: Navigate to "Add Irrigation" tab and fill in the form with crop type, water source, date, volume, and duration
2. **View Dashboard**: See summary statistics including total water used, number of irrigations, and average duration
3. **View Logs**: Check all irrigation sessions with options to edit or delete
4. **Analyze Trends**: View charts showing water usage patterns over 7 days or 4 weeks
5. **Get Recommendations**: Generate irrigation recommendations based on crop type, soil condition, and rainfall data

## Predefined Irrigation Rules

| Crop   | Condition | Frequency/Week | Volume/Ha  |
|--------|-----------|----------------|------------|
| Rice   | Dry       | 4 times/week   | 20,000 L   |
| Rice   | Moist     | 2 times/week   | 15,000 L   |
| Maize  | Dry       | 2 times/week   | 15,000 L   |
| Maize  | Moist     | 1 time/week    | 10,000 L   |
| Wheat  | Dry       | 3 times/week   | 18,000 L   |
| Cotton | Dry       | 3 times/week   | 17,000 L   |

## Weather Integration

The system includes weather-based recommendations:
- If recent rainfall > 50mm, suggests skipping irrigation to conserve water
- Provides estimated next irrigation date based on crop requirements

## Summary Logic

The application automatically calculates:
- **totalVolume**: Sum of all waterVolume entries
- **avgDuration**: Sum of all durations divided by count
- **Charts**: Aggregated data by date for visualization

## Development Notes

- MongoDB must be running before starting the backend
- CORS is enabled for frontend-backend communication
- All dates are stored in ISO format
- Water volume is measured in liters
- Duration is measured in minutes

## Future Enhancements

- User authentication and authorization
- Real weather API integration
- Mobile app version
- Export reports to PDF
- Email notifications for irrigation schedules
- Multi-language support

## License

MIT License
