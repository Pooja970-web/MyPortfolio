import project from '../assets/project.png';
import examAllocator from '../assets/exam_allocator.png';
import trading_img from './trading_project.png';
import ai_img from './ai_image_preview.svg';
import shopnest_img from './shopnest_home.png';

const mywork_data = [
  {
    w_img: shopnest_img,
    w_name: "ShopNest 🛒 Full-Stack MERN E-Commerce App",

    w_desc: [
      "Full-stack e-commerce app with product listing, search, shopping cart, user login and profile pages",
      "Built REST APIs using Node.js and Express with product data modeled in MongoDB using Mongoose",
      "Responsive React frontend with a dark UI and reusable components",
      "Deployed with MongoDB Atlas (database), Render (backend) and Netlify (frontend)"
    ],

    tech: "React, Node.js, Express, MongoDB, Mongoose, REST API",
    github: "https://github.com/Pooja970-web/ShopNest",
    demo: "https://superb-pavlova-6f6b5b.netlify.app"
  },
  {
    w_img: project,
    w_name: "NewsMag 🌍 World News Web App",

    w_desc: [
      "Built using React and NewsData.io API",
      "Implemented category-based news filtering",
      "Handled loading and error states",
      "Responsive UI using CSS and Bootstrap"
    ],

    tech: "React, JavaScript (ES6), Bootstrap, NewsData.io API",
    github: "https://github.com/Pooja970-web/NEWSMAG"
  },
  {
    w_img: examAllocator,
    w_name: "Exam Seat & Invigilation Allocator 📝 Constraint-Based Scheduler",

    w_desc: [
      "Auto-generates exam seating plans and invigilator duty rosters as downloadable PDFs",
      "Seating avoids placing same-subject students at adjacent left/front seats, using a greedy heuristic with randomized restarts",
      "Invigilation allocation with no double-booking, max-duties cap and fair load balancing",
      "Reports constraint violations and own-subject invigilation counts"
    ],

    tech: "Node.js, Express, PDFKit, JavaScript (ES6)",
    github: "https://github.com/Pooja970-web/-Exam-seat-invigilation-allocator-",
    demo: "https://exam-seat-allocator.onrender.com"
  },
  {
    w_img: trading_img,
    w_name: "Trading Strategy Backtesting Engine 📈 MERN + CLI",

    w_desc: [
      "Backtests an SMA crossover strategy on 1-minute OHLCV data with no look-ahead bias",
      "Handles position sizing, 0.1% fees, and 2% stop loss / 4% take profit, including price gaps",
      "Reports net P&L, win rate, max drawdown and equity curve",
      "Compares parameter presets, supports CSV upload, and includes unit tests and a CLI mode"
    ],

    tech: "Node.js, Express, React, Vite, Tailwind CSS, MongoDB, Recharts",
    github: "https://github.com/Pooja970-web/trading-backtesting-engine"
  },
  {
    w_img: ai_img,
    w_name: "AI Image Generator 🎨 Text-to-Image App",

    w_desc: [
      "Generates images from text prompts",
      "Responsive interface with loading and error states",
      "Built with React 19 and Vite"
    ],

    tech: "React, Vite, JavaScript (ES6)",
    github: "https://github.com/Pooja970-web/ai-imageGenerator"
  }
];

export default mywork_data;
