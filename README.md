# To-Do List Application

A modern, responsive to-do list application built with React and Vite, featuring a sleek black and white design and intuitive task management functionality.

## 🚀 Features

- ✅ **Add Tasks**: Create new tasks with a simple input field
- ✏️ **Mark Complete**: Toggle tasks between completed and active states
- 🗑️ **Delete Tasks**: Remove individual tasks with one click
- 🔍 **Filter Tasks**: View all, active, or completed tasks
- 📊 **Task Counters**: Real-time count of tasks in each category
- 🧹 **Clear Completed**: Remove all completed tasks at once
- ⚡ **Keyboard Support**: Press Enter to quickly add tasks
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI**: Clean black and white aesthetic with smooth animations

## 🛠️ Technology Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Standard CSS (no external libraries)
- **State Management**: React Hooks (useState)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/navaneethkrishna547/to-do-list.git
   cd to-do-list
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

## 🏗️ Build for Production

```bash
npm run build
```

This will create a `dist` folder with the optimized production build.

## 📋 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## 🎯 Usage

1. **Adding Tasks**: Type your task in the input field and press Enter or click "Add"
2. **Completing Tasks**: Click the checkbox next to any task to mark it as complete
3. **Filtering Tasks**: Use the filter buttons to view:
   - **All**: Shows all tasks
   - **Active**: Shows only incomplete tasks  
   - **Completed**: Shows only completed tasks
4. **Deleting Tasks**: Click the "×" button to remove individual tasks
5. **Clearing Completed**: Use the "Clear Completed" button to remove all finished tasks

## 🎨 Design Features

- **Minimalist Interface**: Clean black and white color scheme
- **Smooth Animations**: Hover effects and transitions for better UX
- **Visual Feedback**: Clear indicators for task states and user interactions
- **Typography**: Bold, uppercase title with modern styling
- **Responsive Layout**: Adapts to different screen sizes

## 🏛️ Project Structure

```
to-do-list/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── TodoList.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Configuration

This project uses Vite's default configuration with React. The setup includes:

- **Hot Module Replacement (HMR)** for fast development
- **ESLint** for code quality
- **Fast Refresh** for instant component updates

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] **Local Storage**: Persist tasks between browser sessions
- [ ] **Due Dates**: Add deadline functionality to tasks
- [ ] **Categories**: Organize tasks by categories or tags
- [ ] **Priority Levels**: Set task priorities (high, medium, low)
- [ ] **Dark/Light Mode**: Toggle between color themes
- [ ] **Drag & Drop**: Reorder tasks by dragging
- [ ] **Search**: Find tasks quickly with search functionality
- [ ] **Export/Import**: Save and load task lists

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Navaneeth Krishna**
- GitHub: [@navaneethkrishna547](https://github.com/navaneethkrishna547)

## 🙏 Acknowledgments

- Built with React and Vite for optimal development experience
- Inspired by modern task management applications
- Designed with accessibility and user experience in mind

---

⭐ If you found this project helpful, please give it a star on GitHub!
