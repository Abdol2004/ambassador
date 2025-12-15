# Web3 Ambassador Hub - Updated Version

A full-stack web application for managing Web3 ambassador programs with individual program detail pages, beautiful nude/beige color theme, and complete admin panel.

## ✨ NEW FEATURES

- **Individual Program Pages** - Each program now has its own dedicated page with full details
- **View Details Button** - Users click "View Details" on homepage, then see full program info
- **Apply Button on Details Page** - Clear call-to-action to apply after reading details
- **Enhanced Program Information** - Show benefits, what ambassadors do, key info, and tips
- **Share Functionality** - Users can share individual program pages
- **Improved Navigation** - Easy back buttons and breadcrumb navigation

## Features

- ✅ **Individual Program Pages** - Dedicated page for each program with complete details
- ✅ **Full CRUD Operations** - Create, Read, Update, Delete programs
- 🎨 **Beautiful Nude Color Theme** - Professional beige/nude design
- 🔍 **Advanced Search & Filtering** - Search by name, description, earnings; filter by platform
- 📄 **Pagination** - Handle 300+ programs efficiently (12, 24, 48, or 100 per page)
- 🔓 **No Authentication Required** - Simple admin panel access
- 💾 **MongoDB Database** - Persistent data storage
- 📱 **Fully Responsive** - Works on all devices
- ⚡ **Fast & Efficient** - Built with Node.js, Express, and EJS

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Template Engine**: EJS
- **Styling**: Custom CSS with Google Fonts

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas account)
- npm or yarn

## Installation

1. **Extract the ZIP file**
   ```bash
   unzip web3-ambassador-hub.zip
   cd web3-ambassador-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   ```bash
   cp .env.example .env
   ```
   
   - Open `.env` and add your MongoDB connection string:
   ```
   MONGO_URI=your_mongodb_connection_string_here
   PORT=3000
   ```

   **MongoDB URI Examples:**
   - Local: `mongodb://localhost:27017/ambassador-hub`
   - MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/ambassador-hub`

4. **Start the server**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Public Site: http://localhost:3000
   - Admin Panel: http://localhost:3000/admin
   - Program Details: http://localhost:3000/programs/[program-id]

## Usage

### Public Site
- Visit http://localhost:3000 to view all ambassador programs
- Click "View Details" on any program card to see full information
- On the details page, read complete program information
- Click "Apply Now" to visit the official application page
- Use search and filters to find specific programs

### Admin Panel
- Click the ⚙️ settings button (bottom-right) or visit http://localhost:3000/admin
- **Add Programs**: Click "Add New Program" and fill in all details
- **Edit Programs**: Click the edit icon next to any program
- **Delete Programs**: Click the delete icon to remove a program

### Adding a Program
1. Go to Admin Panel
2. Click "Add New Program"
3. Fill in the required fields:
   - Program Name (required)
   - Earnings Range (required) - e.g., "$500-$2000/month"
   - Application Link (required) - Full URL
   - Description (optional but recommended for details page)
   - Platform (select from dropdown)
4. Click "Add Program"

**TIP**: Add detailed descriptions! They will show on the individual program pages and help users understand the opportunity better.

## Project Structure

```
web3-ambassador-hub/
├── models/
│   └── Program.js              # MongoDB schema for programs
├── public/
│   └── css/
│       └── style.css           # All styling (includes details page styles)
├── views/
│   ├── index.ejs              # Public homepage (with "View Details" buttons)
│   ├── program-details.ejs   # NEW: Individual program page
│   ├── admin.ejs              # Admin panel
│   └── edit.ejs               # Edit program page
├── .env.example               # Environment variables template
├── .gitignore                # Git ignore file
├── package.json              # Project dependencies
├── server.js                 # Main server file (includes new route)
└── README.md                 # This file
```

## Routes

### Public Routes
- `GET /` - Homepage with all programs
- `GET /programs/:id` - **NEW:** Individual program details page
- `GET /?search=keyword` - Search programs
- `GET /?platform=Twitter` - Filter by platform
- `GET /?page=2&limit=24` - Pagination

### Admin Routes
- `GET /admin` - Admin panel
- `POST /programs` - Create new program
- `GET /programs/:id/edit` - Edit program page
- `PUT /programs/:id` - Update program
- `DELETE /programs/:id` - Delete program

### API Routes
- `GET /api/programs` - Get all programs (JSON)
- `DELETE /api/programs/:id` - Delete program (JSON)

## Database Schema

```javascript
{
  name: String (required),
  earnings: String (required),
  platform: String (enum: ['Twitter', 'LinkedIn', 'Facebook', 'Medium', 'Manual']),
  link: String (required),
  description: String (recommended - shows on details page),
  createdAt: Date (auto-generated)
}
```

## What's New in This Version

### Homepage Changes
- Changed "Apply Now" button to "View Details" button
- Each program card links to its own dedicated page
- More focus on browsing and discovery

### New Program Details Page
Shows:
- Program title and platform
- Earnings potential (highlighted)
- Full description
- Key information (date added, platform, type)
- What ambassadors typically do (checklist)
- Program benefits (4 benefit cards)
- Application tips
- Large "Apply Now" button that opens official link
- Share functionality
- Quick action sidebar
- Back navigation

### Benefits for Your Friend
1. **Better SEO** - Each program gets its own URL
2. **More Engagement** - Users spend more time on site
3. **Better Conversions** - Users are more informed before applying
4. **Shareable Links** - Can share specific programs on social media
5. **Professional Look** - Shows you're serious about helping people

## Making Money with Individual Pages

### Affiliate Strategy
1. Add your affiliate/referral links to the "Application Link" field
2. Users click "View Details" → Read full info → Click "Apply Now"
3. Your link gets the credit!

### Content Marketing
1. Write detailed descriptions for each program
2. Share individual program URLs on Twitter/LinkedIn
3. Example: "Check out this $2,000/month opportunity: yoursite.com/programs/abc123"

### SEO Benefits
- Each program page can rank for specific keywords
- "Ethereum ambassador program"
- "Polygon advocate earnings"
- Better Google rankings = more organic traffic

## Tips for Your Friend

### Writing Good Descriptions
```
Bad: "Ambassador program for Web3 project"

Good: "Join the Ethereum Foundation Ambassador Program and become 
a voice for the world's leading smart contract platform. As an 
ambassador, you'll create educational content, engage with 
developers, and represent Ethereum at events. Perfect for 
passionate Web3 advocates with strong communication skills."
```

### Sharing Individual Programs
```
Tweet Template:
🔥 NEW OPPORTUNITY

[Program Name] is hiring ambassadors!

💰 Earn: $XXX-$XXX/month
🎯 Remote work
✅ No experience required

Full details: [your-site.com/programs/xxx]

#Web3Jobs #Ambassador
```

## Deployment

### Deploy to Render.com (FREE & EASIEST)
1. Create GitHub account
2. Push code to GitHub
3. Sign up on Render.com
4. Connect GitHub repo
5. Add environment variable: MONGO_URI
6. Deploy (takes 5 minutes)

### Deploy to Railway.app
1. Push code to GitHub
2. Create account on Railway.app
3. Connect repository
4. Add MONGO_URI in Variables
5. Deploy

## Troubleshooting

### MongoDB Connection Error
- Check if MongoDB is running (local setup)
- Verify your MONGO_URI is correct in `.env`
- Whitelist your IP address in MongoDB Atlas
- Check username and password are correct

### Port Already in Use
- Change PORT in `.env` file
- Or kill the process using the port

### Styles Not Loading
- Clear browser cache
- Verify `public/css/style.css` exists
- Check browser console for errors

### 404 on Program Details Page
- Make sure the program ID in the URL is correct
- Check that the program exists in the database
- Verify the route in `server.js` is correct

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support Your Friend

Remember to:
1. Help him write good descriptions for each program
2. Show him how to share individual program URLs
3. Teach him to track which programs get the most clicks
4. Encourage him to post consistently for 6 months
5. Celebrate small wins together!

Good luck! 🚀
