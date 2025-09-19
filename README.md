# 🤖 AI-Powered Resell Listing Generator

A modern React application that creates professional resell listings using Google's Gemini AI, with smart pricing calculations, platform optimization, and automated content generation.

![AI Resell Generator](https://img.shields.io/badge/React-18.2.0-blue) ![AI Powered](https://img.shields.io/badge/AI-Gemini--Pro-green) ![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

### 🧠 **AI-Powered Content Generation**
- **Smart Descriptions**: AI creates compelling, platform-optimized descriptions
- **3 Variations**: Choose from Short, Medium, or Detailed versions
- **Platform Optimization**: Tailored content for Facebook, eBay, Mercari, Craigslist
- **Intelligent Tagging**: AI suggests trending hashtags and keywords
- **Key Selling Points**: Automatically identifies what buyers want to hear

### 💰 **Smart Pricing**
- **Automatic Calculations**: Price suggestions based on condition
- **Condition Factors**: New (90%), Like New (80%), Good (60%), Fair (40%)
- **Market Intelligence**: AI considers platform-specific pricing strategies

### 🎨 **Modern Interface**
- **Beautiful UI**: Gradient backgrounds, smooth animations
- **Mobile Responsive**: Perfect on all devices
- **Copy Functionality**: One-click copy for each section
- **Loading States**: Professional animations during AI generation
- **Error Handling**: Graceful fallbacks if AI fails

### 🌐 **Platform Support**
- **Facebook Marketplace**: Casual, friendly tone
- **eBay**: Professional, detailed listings
- **Mercari/Poshmark**: Trendy, fashion-forward
- **Craigslist**: Straightforward, no-nonsense
- **General**: Versatile for any platform

## 🚀 Quick Start

### 1. **Clone & Install**
```bash
git clone https://github.com/yourusername/ai-resell-generator.git
cd ai-resell-generator
npm install
```

### 2. **Get Your FREE Gemini API Key**
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### 3. **Configure Environment**
```bash
# Copy the template
cp .env.template .env

# Edit .env and add your API key
REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
```

### 4. **Start the App**
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📱 How to Use

### Step 1: Fill in Item Details
- **Item Name**: e.g., "iPhone 12 Pro Max"
- **Platform**: Choose your target marketplace
- **Condition**: Select from New, Like New, Good, Fair
- **Category**: Pick the appropriate category
- **Original Price**: Enter what you paid
- **Additional Details**: Help AI generate better content
- **Image**: Optional photo upload

### Step 2: Generate AI Content
- Click "🤖 Generate AI Listing"
- Wait for AI to create 3 variations
- Choose between Short, Medium, or Detailed versions

### Step 3: Copy & Use
- Copy individual sections or the entire listing
- Paste directly into your chosen marketplace
- Enjoy professional-quality listings!

## 🆓 API Usage & Costs

**Gemini AI Free Tier:**
- ✅ **15 requests per minute**
- ✅ **1 million tokens per day**
- ✅ **More than enough for personal use!**
- ✅ **No credit card required**

## 🛠️ Technical Details

### Built With
- **React 18.2.0** - Modern React with hooks
- **Google Gemini AI** - Advanced language model
- **Custom CSS** - No external UI libraries
- **Responsive Design** - Mobile-first approach

### Project Structure
```
ai-resell-generator/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main component
│   ├── index.js        # Entry point
│   └── index.css       # Styles
├── .env                # API keys (don't commit!)
├── .gitignore         # Git ignore rules
├── package.json       # Dependencies
└── README.md          # This file
```

### Key Features Implementation
- **AI Integration**: Direct Gemini API calls with fetch
- **State Management**: React hooks (useState)
- **File Handling**: Image upload and preview
- **Copy Functionality**: Clipboard API with fallbacks
- **Error Handling**: Graceful degradation
- **Responsive Design**: CSS Grid and Flexbox

## 🎯 Demo Mode

The app works immediately without an API key in demo mode:
- Uses intelligent mock responses
- Shows all UI features
- Perfect for testing and development
- Add your API key for real AI power!

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Connect to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variable: `REACT_APP_GEMINI_API_KEY`
5. Deploy!

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `build` folder to [Netlify](https://netlify.com)
3. Add environment variable in Netlify settings

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Setup
1. Fork the repository
2. Create your feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) - For powerful AI capabilities
- [React](https://reactjs.org/) - For the amazing framework
- [Inter Font](https://fonts.google.com/specimen/Inter) - For beautiful typography

## 📞 Support

Having issues? Here are some common solutions:

**Q: AI not working?**
A: Check your API key in the `.env` file and ensure it's valid.

**Q: Images not uploading?**
A: Make sure you're using a modern browser that supports FileReader API.

**Q: Copy not working?**
A: The app includes fallbacks for older browsers that don't support Clipboard API.

**Q: Want to add new platforms?**
A: Edit the `platformOptions` array in `App.js` and add corresponding styles.

---

**Made with ❤️ and AI** | Star ⭐ this repo if you found it helpful!