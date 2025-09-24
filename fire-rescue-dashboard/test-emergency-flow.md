# 🚨 Emergency Response System Test Flow

## Testing Real-time Communication & Keyword Detection

### Step 1: Start Both Applications
```bash
# Terminal 1 - Admin Dashboard
npm run dev
# Access: http://localhost:3000

# Terminal 2 - User App  
cd user-app
npm run dev
# Access: http://localhost:3001
```

### Step 2: Test Emergency Reporting

1. **Open User App** (http://localhost:3001)
2. **Click "Report Fire Emergency"**
3. **Fill out the form with these test descriptions:**

#### Test Case 1: Fire Emergency
- **Type**: Fire Emergency
- **Location**: "123 Main Street, Downtown"
- **Description**: "There's a fire burning in the kitchen, I can see smoke and flames coming from the window"
- **Expected**: Should detect 🔥 Fire keywords and auto-categorize as FIRE type

#### Test Case 2: Medical Emergency  
- **Type**: Medical Emergency
- **Location**: "456 Oak Avenue"
- **Description**: "Someone is unconscious and bleeding, we need an ambulance immediately"
- **Expected**: Should detect 🏥 Medical keywords and auto-categorize as MEDICAL type

#### Test Case 3: Vehicle Accident
- **Type**: Other
- **Location**: "Highway 101, Mile Marker 45"
- **Description**: "There's been a serious car accident with multiple vehicles involved"
- **Expected**: Should detect 🚗 Vehicle accident keywords and auto-categorize as ACCIDENT type

### Step 3: Verify Admin Dashboard

1. **Open Admin Dashboard** (http://localhost:3000)
2. **Watch for Real-time Alert** - Should see a pulsing red alert notification
3. **Check Active Emergencies** - New emergency should appear immediately
4. **Verify Auto-categorization** - Emergency type should match detected keywords
5. **Test Dispatch** - Click on available teams to dispatch them

### Step 4: Verify User Tracking

1. **Return to User App** - Should show tracking interface
2. **Check Status Updates** - Should show "Emergency reported. Dispatching teams..."
3. **Watch for Team Assignment** - Teams should appear when dispatched from admin
4. **Monitor Real-time Updates** - Status should update automatically

## Expected Behavior

### ✅ Real-time Communication
- Emergency appears in admin dashboard immediately after submission
- Admin gets visual alert notification
- User sees real-time status updates
- Team assignments sync between both apps

### ✅ Keyword Detection
- **Fire keywords**: fire, burning, smoke, flame, blaze → FIRE type
- **Medical keywords**: medical, emergency, ambulance, injury, bleeding → MEDICAL type  
- **Accident keywords**: accident, crash, collision, vehicle → ACCIDENT type
- **Severity detection**: critical, urgent, multiple → CRITICAL severity

### ✅ Auto-categorization
- Emergency type automatically set based on description
- Severity level determined by keywords
- Visual indicators show detected keywords
- Admin sees categorized emergencies

## Debug Information

Check browser console for:
- "🚨 New Emergency Reported:" logs
- Keyword detection results
- Real-time update notifications
- Service communication logs

## Troubleshooting

If emergencies don't appear in admin dashboard:
1. Check browser console for errors
2. Verify both apps are running on correct ports
3. Check shared service initialization
4. Look for network connectivity issues

If keyword detection isn't working:
1. Check description text for keywords
2. Verify keyword arrays in shared service
3. Check console for detection logs
4. Test with different keyword combinations
