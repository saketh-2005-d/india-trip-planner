# India Trip Planner 🇮🇳✈️

Explore India's best destinations and plan your trip within your budget!

## Features

- ✨ **Budget Planner** - Find trips matching your budget (₹10,000+)
- 💝 **Wishlist System** - Save your favorite trips with localStorage persistence
- 🎯 **Advanced Filtering** - Filter by trip type (beach, mountain, cultural, spiritual, adventure)
- 💰 **Budget Breakdown** - See allocation for accommodation, food, activities, and transport
- 🏖️ **12+ Trip Packages** - Curated experiences across India
- 🚀 **Modern UI** - Beautiful design with Google Fonts and smooth animations
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile

## Technology Stack

- **Frontend:** Vanilla JavaScript (ES6+), HTML5, CSS3
- **Icons:** Font Awesome 6.4.0
- **Fonts:** Google Fonts (Playfair Display, Poppins, Inter)
- **Storage:** Browser LocalStorage for wishlist persistence
- **Images:** Unsplash URLs for high-quality trip photos

## Deployment on Vercel

### Method 1: Using GitHub (Recommended)

1. **Create a GitHub Account** (if you don't have one)
   - Go to [github.com](https://github.com) and sign up

2. **Create a GitHub Repository**
   - Click "New" → Name it `india-trip-planner`
   - Initialize with README (optional)
   - Click "Create repository"

3. **Push from Local Machine**
   ```bash
   cd c:\codes\app
   git remote add origin https://github.com/YOUR_USERNAME/india-trip-planner.git
   git branch -M main
   git push -u origin main
   ```
   Replace `YOUR_USERNAME` with your GitHub username

4. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/log in with GitHub account
   - Click "New Project"
   - Select your `india-trip-planner` repository
   - Click "Import"
   - Leave settings as default (Vercel auto-detects this is a static site)
   - Click "Deploy"
   - Your site will be live in ~30 seconds! 🎉

### Method 2: Direct Vercel Upload (Fastest)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd c:\codes\app
   vercel
   ```
   - Follow the prompts
   - Choose "Y" when asked to deploy
   - Your live URL will be displayed!

## Running Locally

```bash
cd c:\codes\app
python -m http.server 8000
# Open browser: http://localhost:8000
```

## Project Structure

```
india-trip-planner/
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS styling
├── script.js           # JavaScript functionality
├── data.js             # Trip and destination data
├── package.json        # Project metadata
├── vercel.json         # Vercel configuration
└── .gitignore         # Git ignore rules
```

## Usage

1. **Enter Your Budget** - Type your trip budget in INR
2. **Select Duration** - Choose number of days (3, 5, 7, 10, 14)
3. **Number of Travelers** - Select group size (1, 2, 4, 6)
4. **(Optional) Advanced Filters** - Click "Advanced" tab to filter by:
   - Trip Type (Beach, Mountain, Cultural, Spiritual, Adventure)
   - Season (Summer, Monsoon, Winter)
   - Difficulty Level (Easy, Moderate, Hard)
5. **Search** - Click "Find Trips" to get recommendations
6. **Save to Wishlist** - Click the heart button to save favorite trips
7. **View Wishlist** - Click the heart icon in navbar to see saved trips

## Tips

- Your wishlist is saved in browser storage - persists across sessions
- All images load from Unsplash for high quality
- Fully responsive - works great on mobile!
- No server needed - purely static site

## Customization

### Change Trip Data
Edit `data.js` and modify:
- `tripsData[]` - Main trip packages
- `quickTripsData[]` - Weekend trips
- `destinationsData[]` - City details
- `featuredDestinations[]` - Homepage featured cities

### Update Colors
In `styles.css`, modify CSS variables:
```css
--primary-color: #6366f1;      /* Indigo */
--secondary-color: #ec4899;    /* Pink */
--success-color: #10b981;      /* Green */
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - Feel free to use and modify!

## Live Demo

After deployment on Vercel, your site will be accessible at:
`https://india-trip-planner.vercel.app` (or your custom domain)

Enjoy planning amazing trips! 🗺️✨
