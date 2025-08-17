# 📚 Study Tracker Website

A modern, responsive web application for tracking study progress across multiple subjects and topics. Built with vanilla HTML, CSS, and JavaScript with a focus on clean design and user experience.

## ✨ Features

### 🏠 Dashboard
- **Summary Cards**: Display total subjects, completed tasks, remaining tasks, and overall progress
- **Progress Visualization**: Beautiful progress bars with animated fills and shimmer effects
- **Recent Subjects**: Quick overview of your most recent study subjects
- **Quick Actions**: Easy access to add new subjects or manage existing ones

### 📖 Subject Management
- **Add Subjects**: Create new study subjects with custom names and chapter counts
- **Track Progress**: Update completed chapters/tasks for each subject
- **Progress Bars**: Visual progress indicators with color-coded completion levels
- **Edit & Delete**: Full CRUD operations for managing your subjects

### 🎨 User Experience
- **Dark/Light Mode**: Toggle between themes for comfortable studying in any environment
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean card-based design with smooth animations and hover effects
- **Local Storage**: All data is saved locally and persists between sessions

### 🔧 Technical Features
- **Vanilla JavaScript**: No external dependencies or frameworks
- **CSS Variables**: Dynamic theming with CSS custom properties
- **Grid & Flexbox**: Modern CSS layout techniques for responsive design
- **Progressive Enhancement**: Works without JavaScript for basic functionality

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser

### Installation
1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Start Tracking** your study progress!

### File Structure
```
study-tracker/
├── index.html          # Dashboard page
├── subjects.html       # Subject management page
├── style.css          # Main stylesheet with themes
├── script.js          # Application logic
└── README.md          # This file
```

## 📱 Usage Guide

### Adding Your First Subject
1. Navigate to the **Subjects** page
2. Fill in the subject name (e.g., "Mathematics")
3. Set the total number of chapters/tasks
4. Optionally set completed chapters if you've already started
5. Click **"Add Subject"**

### Tracking Progress
- **Update Progress**: Click the edit button on any subject card
- **Visual Feedback**: Progress bars automatically update with color coding:
  - 🔵 Blue: 0-49% complete
  - 🟡 Yellow: 50-79% complete
  - 🟢 Green: 80-100% complete

### Managing Subjects
- **Edit**: Modify subject names, total chapters, or completed progress
- **Delete**: Remove subjects you no longer need
- **View Progress**: See individual and overall progress at a glance

### Theme Switching
- Click the **Theme** button in the navigation bar
- Toggle between light and dark modes
- Your preference is automatically saved

## 🎯 Key Features Explained

### Progress Calculation
The app automatically calculates:
- **Individual Progress**: (Completed Chapters / Total Chapters) × 100
- **Overall Progress**: Sum of all completed chapters across all subjects
- **Remaining Tasks**: Total chapters minus completed chapters

### Data Persistence
- All data is stored in your browser's localStorage
- No data is sent to external servers
- Your study progress is private and secure
- Data persists even after closing the browser

### Responsive Design
- **Desktop**: Full layout with side-by-side elements
- **Tablet**: Optimized spacing and touch-friendly buttons
- **Mobile**: Stacked layout with mobile-optimized navigation

## 🛠️ Customization

### Adding New Features
The modular JavaScript architecture makes it easy to extend:
- Add new subject properties in the `addSubject` method
- Create new dashboard widgets by extending the `updateDashboard` method
- Implement additional themes by adding new CSS variable sets

### Styling Changes
- Modify colors by updating CSS variables in `:root` and `[data-theme="dark"]`
- Adjust spacing and layout using the existing CSS classes
- Add new animations by extending the keyframe definitions

## 🌟 Browser Support

- **Chrome**: 60+ ✅
- **Firefox**: 55+ ✅
- **Safari**: 12+ ✅
- **Edge**: 79+ ✅

## 📝 Development Notes

### Code Structure
- **ES6 Classes**: Modern JavaScript with class-based architecture
- **Event Delegation**: Efficient event handling for dynamic content
- **Modular Design**: Separated concerns for easy maintenance

### Performance Features
- **Debounced Updates**: Efficient re-rendering of UI components
- **Local Storage**: Fast data access without network requests
- **CSS Animations**: Hardware-accelerated transitions and effects

## 🤝 Contributing

Feel free to contribute improvements:
1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Font Awesome** for beautiful icons
- **Modern CSS** features for responsive design
- **Local Storage API** for data persistence

---

**Happy Studying! 📚✨**

*Built with ❤️ for students who want to track their progress effectively.* 